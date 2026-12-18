import React, { useState } from 'react';
import { ZoomThrough, type ZoomPhoto } from '@/components/ui/zoom-through';
import { HeroSection } from './HeroSection';

const ZOOM_ITEMS: ZoomPhoto[] = [
  // First photo is the zoom target (our dark mountain ridge background)
  {
    src: '/images/hero-mountain-bg.jpg',
    alt: 'Dark mineral mountain ridge silhouette',
  },
  // 12 surrounding mining & geology photos at varying depths
  { src: '/images/mine-01.jpg', alt: 'Open-pit mining haul trucks and excavator' },
  { src: '/images/mine-02.jpg', alt: 'Underground hard-rock mining tunnel' },
  { src: '/images/mine-03.jpg', alt: 'Diamond core exploration drilling rig' },
  { src: '/images/mine-04.jpg', alt: 'Mineral crushing and ore processing plant' },
  { src: '/images/geo-01.jpg', alt: 'Stepped open-pit mine benches' },
  { src: '/images/geo-03.jpg', alt: 'Exploration drill core samples' },
  { src: '/images/geo-04.jpg', alt: 'UAV drone topographic quarry survey' },
  { src: '/images/geo-05.jpg', alt: '3D geological wireframe terrain model' },
  { src: '/images/geo-02.jpg', alt: 'Field geologist inspecting rock strata' },
  { src: '/images/geo-06.jpg', alt: 'Folded slate and granite strata' },
  { src: '/images/geo-07.jpg', alt: 'Groundwater monitoring at quarry lake' },
  { src: '/images/geo-08.jpg', alt: 'Copper and gold-bearing iron ore specimens' },
];

export const ZoomHeroSection: React.FC = () => {
  const [arrived, setArrived] = useState(false);

  return (
    <div className="bg-[#0B0C0F] text-[#F5F4F6]">
      <ZoomThrough
        items={ZOOM_ITEMS}
        headline="Transforming Resources for a Sustainable Future"
        accentFrom={2}
        length={1.6}
        onArrivedChange={setArrived}
      >
        <div className="h-full w-full bg-[linear-gradient(to_bottom,rgba(8,8,10,0.35)_0%,rgba(8,8,10,0.12)_48%,rgba(8,8,10,0.55)_100%)]">
          <HeroSection active={arrived} />
        </div>
      </ZoomThrough>
    </div>
  );
};

