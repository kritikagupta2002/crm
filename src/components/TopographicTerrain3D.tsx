import React, { useEffect, useRef } from 'react';
import * as THREE from 'three';

export type TerrainMode = 'lidar' | 'pit' | 'strata';

interface TopographicTerrain3DProps {
  mode: TerrainMode;
  onPointerMetrics?: (metrics: { elevation: string; dip: string; strike: string }) => void;
}

export const TopographicTerrain3D: React.FC<TopographicTerrain3DProps> = ({
  mode,
  onPointerMetrics,
}) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const modeRef = useRef<TerrainMode>(mode);
  const targetMouse = useRef({ x: 0, y: 0 });
  const currentMouse = useRef({ x: 0, y: 0 });

  useEffect(() => {
    modeRef.current = mode;
  }, [mode]);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const width = container.clientWidth || window.innerWidth;
    const height = container.clientHeight || window.innerHeight;

    const scene = new THREE.Scene();

    const camera = new THREE.PerspectiveCamera(42, width / height, 0.1, 100);
    camera.position.set(0, 7.2, 11.5);
    camera.lookAt(0, -0.4, 0);

    const renderer = new THREE.WebGLRenderer({
      antialias: true,
      alpha: true,
      powerPreference: 'high-performance',
    });
    renderer.setSize(width, height);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.setClearColor(0x000000, 0);
    container.appendChild(renderer.domElement);

    // Terrain Plane Geometry
    const segs = 56;
    const geometry = new THREE.PlaneGeometry(16, 14, segs, segs);
    geometry.rotateX(-Math.PI / 2);

    const posAttr = geometry.attributes.position;
    const count = posAttr.count;
    const baseXZ = new Float32Array(count * 2);
    for (let i = 0; i < count; i++) {
      baseXZ[i * 2] = posAttr.getX(i);
      baseXZ[i * 2 + 1] = posAttr.getZ(i);
    }

    // Wireframe Material (Graphite Slate)
    const wireframeMaterial = new THREE.MeshBasicMaterial({
      color: 0x64748b,
      wireframe: true,
      transparent: true,
      opacity: 0.28,
    });
    const terrainMesh = new THREE.Mesh(geometry, wireframeMaterial);
    scene.add(terrainMesh);

    // Point Cloud Material (Pyrite Gold Orebody / LiDAR Points)
    const pointsGeometry = geometry.clone();
    const colors = new Float32Array(count * 3);
    pointsGeometry.setAttribute('color', new THREE.BufferAttribute(colors, 3));

    const pointsMaterial = new THREE.PointsMaterial({
      size: 0.085,
      vertexColors: true,
      transparent: true,
      opacity: 0.85,
    });
    const pointsMesh = new THREE.Points(pointsGeometry, pointsMaterial);
    scene.add(pointsMesh);

    // Outer subtle base ring
    const ringGeo = new THREE.RingGeometry(6.8, 6.85, 96);
    ringGeo.rotateX(-Math.PI / 2);
    const ringMat = new THREE.MeshBasicMaterial({
      color: 0x94a3b8,
      transparent: true,
      opacity: 0.25,
      side: THREE.DoubleSide,
    });
    const baseRing = new THREE.Mesh(ringGeo, ringMat);
    baseRing.position.y = -1.6;
    scene.add(baseRing);

    const group = new THREE.Group();
    group.add(terrainMesh);
    group.add(pointsMesh);
    group.add(baseRing);
    group.position.set(1.4, -0.35, 0);
    scene.add(group);

    const goldColor = new THREE.Color(0xb58924);
    const slateColor = new THREE.Color(0x475569);
    const tealColor = new THREE.Color(0x0f766e);

    const computeHeight = (x: number, z: number, t: number, activeMode: TerrainMode) => {
      const dist = Math.sqrt(x * x + z * z);

      if (activeMode === 'pit') {
        // Open-pit stepped bench optimization geometry
        const rawPit = -2.2 * Math.exp(-(dist * dist) / 14) + 0.65 * Math.sin(x * 0.45) * Math.cos(z * 0.45);
        const benches = Math.round(rawPit * 3.5) / 3.5;
        return benches + 0.08 * Math.sin(dist * 1.4 - t * 1.2);
      }

      if (activeMode === 'strata') {
        // Folded geological strata & fault ridge
        const fold = Math.sin(x * 0.55 + z * 0.25 + t * 0.35) * 1.05;
        const micro = Math.cos(x * 1.2 - z * 0.9) * 0.25;
        return fold + micro;
      }

      // Default 'lidar': Topographic mountain ridge + LiDAR wave
      const ridge =
        Math.sin(x * 0.42 + t * 0.25) * Math.cos(z * 0.38 - t * 0.2) * 1.25 +
        Math.sin(dist * 0.75 - t * 0.6) * 0.35;
      return ridge;
    };

    const handlePointerMove = (e: MouseEvent) => {
      const rect = container.getBoundingClientRect();
      const nx = ((e.clientX - rect.left) / rect.width) * 2 - 1;
      const ny = -(((e.clientY - rect.top) / rect.height) * 2 - 1);
      targetMouse.current = { x: nx, y: ny };

      if (onPointerMetrics) {
        const elev = (420 + nx * 38 + ny * 24).toFixed(1);
        const dip = Math.round(28 + Math.abs(ny) * 18);
        const strikeDeg = Math.round(45 + nx * 22);
        onPointerMetrics({
          elevation: `+${elev}m`,
          dip: `${dip}°`,
          strike: `N${strikeDeg}°E`,
        });
      }
    };

    window.addEventListener('mousemove', handlePointerMove, { passive: true });

    const handleResize = () => {
      if (!container) return;
      const w = container.clientWidth;
      const h = container.clientHeight;
      if (w === 0 || h === 0) return;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };

    const resizeObserver = new ResizeObserver(handleResize);
    resizeObserver.observe(container);

    let animId: number;
    const clock = new THREE.Clock();

    const animate = () => {
      animId = requestAnimationFrame(animate);
      const t = clock.getElapsedTime();
      const activeMode = modeRef.current;

      // Smooth mouse interpolation
      currentMouse.current.x += (targetMouse.current.x - currentMouse.current.x) * 0.045;
      currentMouse.current.y += (targetMouse.current.y - currentMouse.current.y) * 0.045;

      // LiDAR scan sweep position (-8 to +8)
      const scanZ = ((t * 2.4) % 16) - 8;

      const meshPos = geometry.attributes.position;
      const ptsPos = pointsGeometry.attributes.position;
      const ptsCol = pointsGeometry.attributes.color;

      for (let i = 0; i < count; i++) {
        const x = baseXZ[i * 2];
        const z = baseXZ[i * 2 + 1];
        const y = computeHeight(x, z, t, activeMode);

        meshPos.setY(i, y);
        ptsPos.setY(i, y + 0.03);

        // Color vertices: highlight LiDAR scan line & high elevation / orebody pit
        const distToScan = Math.abs(z - scanZ);
        const scanIntensity = Math.max(0, 1 - distToScan / 1.4);

        const baseCol = activeMode === 'strata' ? tealColor : slateColor;
        const mixed = baseCol.clone().lerp(goldColor, Math.min(1, scanIntensity * 0.95 + (y > 0.65 ? 0.55 : 0.1)));

        ptsCol.setXYZ(i, mixed.r, mixed.g, mixed.b);
      }

      meshPos.needsUpdate = true;
      ptsPos.needsUpdate = true;
      ptsCol.needsUpdate = true;

      // Gentle auto-orbit + mouse parallax
      group.rotation.y = Math.sin(t * 0.12) * 0.18 + currentMouse.current.x * 0.22;
      group.rotation.x = 0.08 + currentMouse.current.y * 0.09;

      renderer.render(scene, camera);
    };

    animate();

    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener('mousemove', handlePointerMove);
      resizeObserver.disconnect();
      geometry.dispose();
      wireframeMaterial.dispose();
      pointsGeometry.dispose();
      pointsMaterial.dispose();
      ringGeo.dispose();
      ringMat.dispose();
      renderer.dispose();
      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, [onPointerMetrics]);

  return (
    <div
      ref={containerRef}
      className="pointer-events-none absolute inset-0 h-full w-full overflow-hidden"
      aria-hidden="true"
    />
  );
};
