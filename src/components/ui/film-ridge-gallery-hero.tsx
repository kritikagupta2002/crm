"use client"

import { useEffect, useLayoutEffect, useRef, useState, type CSSProperties } from "react"
import {
  PITCH,
  REF_H,
  REF_W,
  cardSize,
  easeInOutQuint,
  easeOutQuint,
  hill,
  scheduleAt,
  wrap,
} from "./film-ridge-math"

export type RidgePhoto = { src: string; w: number; h: number; alt: string }

export type FilmRidgeGalleryHeroProps = {
  /** The plain sans line of the headline. */
  line1?: string
  /** The italic serif line of the headline. */
  line2?: string
  body?: string
  ctaLabel?: string
  onExplore?: () => void
  subnote?: string
  /** Three faint labels across the top: left, centre, right. The right one is followed by the frame counter. */
  labels?: [string, string, string]
  photos?: RidgePhoto[]
  /** Play the strip's own clock of glides. */
  autoplay?: boolean
  /** Gate the entrance animation until visible/active (e.g. after zoom-through lands). */
  active?: boolean
  height?: string | number
  className?: string
}

const CSS =
  ".frg-root{position:relative;box-sizing:border-box;width:100%;overflow:hidden;container-type:size;background:#151314;color:#f3f1f2;font-family:var(--font,ui-sans-serif,system-ui,sans-serif);isolation:isolate;display:flex;flex-direction:column;-webkit-font-smoothing:antialiased}" +
  ".frg-root *{box-sizing:border-box}" +
  ".frg-root img{max-width:none;display:block}" +
  ".frg-top{flex:none;display:grid;grid-template-columns:1fr auto 1fr;align-items:center;padding:calc(var(--frg-u) * 25px) calc(var(--frg-gut) * 1px) 0;font-size:max(11px,calc(var(--frg-u) * 7.5px));line-height:1.2;color:rgba(243,241,242,.34);letter-spacing:.01em;white-space:nowrap}" +
  ".frg-top>span:first-child{justify-self:start}" +
  ".frg-top>span:last-child{justify-self:end;font-variant-numeric:tabular-nums}" +
  ".frg-copy{flex:1 1 auto;min-height:0;display:flex;flex-direction:column;align-items:center;justify-content:center;text-align:center;padding:calc(var(--frg-u) * 18px) calc(var(--frg-gut) * 1px) calc(var(--frg-u) * 15px)}" +
  ".frg-h{margin:0;font-weight:400;font-size:calc(var(--frg-hu) * 52px);line-height:.8;letter-spacing:-.012em}" +
  ".frg-l{display:block;overflow:hidden;padding:.06em .08em .16em;margin:-.06em -.08em -.16em}" +
  ".frg-l>span{display:block;transform:translateY(130%);transition:transform 1.1s cubic-bezier(.16,1,.3,1);transition-delay:var(--d,0s)}" +
  ".frg-l2{font-family:'Playfair Display',Georgia,'Times New Roman',serif;font-style:italic;letter-spacing:-.018em;margin-top:.03em}" +
  ".frg-b{margin:calc(var(--frg-u) * 15px) 0 0;max-width:max(300px,calc(var(--frg-u) * 232px));font-size:max(12px,calc(var(--frg-u) * 7.6px));line-height:1.3;color:#9a9899;opacity:0;transform:translateY(10px);transition:opacity .9s ease,transform 1s cubic-bezier(.16,1,.3,1);transition-delay:var(--d,0s)}" +
  ".frg-fade{opacity:0;transition:opacity 1.2s ease;transition-delay:var(--d,0s)}" +
  ".frg-root.is-in .frg-l>span{transform:none}" +
  ".frg-root.is-in .frg-b{opacity:1;transform:none}" +
  ".frg-root.is-in .frg-fade{opacity:1}" +
  ".frg-stage{position:relative;flex:none;height:calc(var(--frg-t) * 214px);cursor:grab;touch-action:pan-y;user-select:none;-webkit-user-select:none;outline:none}" +
  ".frg-stage.is-drag{cursor:grabbing}" +
  ".frg-stage:focus-visible .frg-cta{box-shadow:0 0 0 2px #151314,0 0 0 4px rgba(243,241,242,.7)}" +
  ".frg-card{position:absolute;left:0;top:0;transform-origin:50% 0;will-change:transform}" +
  ".frg-face{position:absolute;inset:0;overflow:hidden;background:#232022;box-shadow:0 calc(var(--frg-t) * 10px) calc(var(--frg-t) * 22px) calc(var(--frg-t) * -12px) rgba(0,0,0,.75);transition:transform .5s cubic-bezier(.2,.7,.2,1),filter .5s ease}" +
  ".frg-face img{width:100%;height:100%;object-fit:cover;pointer-events:none;-webkit-user-drag:none}" +
  ".frg-card:hover .frg-face{transform:translateY(calc(var(--frg-t) * -5px));filter:brightness(1.08)}" +
  ".frg-stage.is-drag .frg-card:hover .frg-face{transform:none;filter:none}" +
  ".frg-cta{position:absolute;left:50%;top:calc(var(--frg-t) * 74.5px);z-index:500;display:flex;align-items:center;justify-content:center;width:calc(var(--frg-t) * 175px);height:calc(var(--frg-t) * 33px);border-radius:calc(var(--frg-t) * 10px);color:#f6f4f5;text-decoration:none;font-size:max(13px,calc(var(--frg-u) * 14px));line-height:1;white-space:nowrap;background:rgba(30,28,29,.16);border:1px solid rgba(243,241,242,.42);-webkit-backdrop-filter:blur(3px);backdrop-filter:blur(3px);text-shadow:0 1px 10px rgba(0,0,0,.45);opacity:0;translate:-50% 10px;transition:opacity 1s ease,translate 1.1s cubic-bezier(.16,1,.3,1),background .35s ease,border-color .35s ease;transition-delay:var(--d,0s)}" +
  ".frg-root.is-in .frg-cta{opacity:1;translate:-50% 0}" +
  ".frg-cta:hover{background:rgba(243,241,242,.14);border-color:rgba(243,241,242,.75);transition-delay:0s}" +
  ".frg-cta:focus-visible{outline:2px solid #f3f1f2;outline-offset:3px}" +
  "@container (max-width:760px){.frg-top{grid-template-columns:1fr}.frg-top>span:not(:last-child){display:none}}" +
  "@container (max-aspect-ratio:4/5){.frg-copy{flex:none;margin-top:auto}.frg-stage{margin-bottom:auto}}" +
  "@media (prefers-reduced-motion:reduce){.frg-l>span,.frg-b,.frg-fade,.frg-cta,.frg-face{transition:none}}"

type Layout = { W: number; H: number; u: number; hu: number; t: number; gut: number }

type Sim = {
  n: number
  born: number
  clock: number
  base: number
  pos: number
  vel: number
  glide: null | { from: number; to: number; t0: number; dur: number }
  drag: null | { x0: number; p0: number; lastX: number; lastT: number; moved: boolean; id: number }
  idleUntil: number
  visible: boolean
  raf: number
  last: number
  shown: number
  written: string[]
}

function measure(W: number, H: number): Layout {
  const f = Math.min(1.85, Math.max(1, 1 + (900 - W) / 500))
  const t = Math.max(0.5, Math.min(H / REF_H, (W / REF_W) * f, 2.6))
  const u = Math.min(t, 2.3)
  const gut = Math.max(20, Math.round(W * 0.139))
  const hu = Math.min(u, (W - 2 * Math.max(20, W * 0.06)) / (52 * 7.4))
  return { W, H, u, hu, t, gut: W < 760 ? Math.max(20, Math.round(W * 0.06)) : gut }
}

export default function FilmRidgeGalleryHero({
  line1 = "Transforming Resources",
  line2 = "for a Sustainable Future",
  body = "",
  ctaLabel = "Explore Services",
  onExplore,
  subnote,
  labels = ["Bansal Geo Solutions", "Geology, Mining & Environment", "Frame"],
  photos = [],
  autoplay = true,
  active = true,
  height = "min(100svh, 900px)",
  className,
}: FilmRidgeGalleryHeroProps) {
  const rootRef = useRef(null as HTMLDivElement | null)
  const stageRef = useRef(null as HTMLDivElement | null)
  const cardRefs = useRef([] as (HTMLDivElement | null)[])
  const counterRef = useRef(null as HTMLSpanElement | null)
  const sim = useRef(null as Sim | null)
  const [lay, setLay] = useState(null as Layout | null)
  const [fontsReady, setFontsReady] = useState(false)
  const inView = active && fontsReady
  const n = photos.length

  useLayoutEffect(() => {
    const el = rootRef.current
    if (!el) return
    const apply = () => {
      const r = el.getBoundingClientRect()
      if (r.width <= 0 || r.height <= 0) return
      const next = measure(r.width, r.height)
      setLay((prev) => (prev && prev.W === next.W && prev.H === next.H ? prev : next))
    }
    apply()
    const ro = new ResizeObserver(apply)
    ro.observe(el)
    return () => ro.disconnect()
  }, [])

  useEffect(() => {
    let gone = false
    const go = () => {
      if (!gone) setFontsReady(true)
    }
    const fonts = (document as Document & { fonts?: FontFaceSet }).fonts
    const wait = fonts
      ? Promise.all([fonts.load("400 46px 'IBM Plex Sans'"), fonts.load("italic 400 46px 'Playfair Display'")])
      : Promise.resolve()
    Promise.race([wait, new Promise((r) => setTimeout(r, 1400))]).then(go, go)
    return () => {
      gone = true
    }
  }, [])

  useEffect(() => {
    const root = rootRef.current
    const stage = stageRef.current
    if (!root || !stage || !lay || !inView || n === 0) return
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches
    const T = lay.t
    const sizes = photos.map((p) => cardSize(p.w, p.h))
    const maxW = Math.max(...sizes.map((s) => s.w)) * T
    const half = lay.W / 2
    cardRefs.current.forEach((c, i) => {
      if (!c) return
      c.style.width = sizes[i].w * T + "px"
      c.style.height = sizes[i].h * T + "px"
    })

    if (!sim.current || sim.current.n !== n) {
      const mid = Math.floor(n / 2)
      sim.current = {
        n,
        born: performance.now(),
        clock: 0,
        base: mid,
        pos: mid,
        vel: 0,
        glide: null,
        drag: null,
        idleUntil: 0,
        visible: true,
        raf: 0,
        last: 0,
        shown: -1,
        written: [],
      }
    }
    const st = sim.current
    st.last = performance.now()
    st.shown = -1
    st.written = []
    st.drag = null

    const intro = (x: number, now: number) => {
      if (reduced) return 1
      const rank = Math.abs(x) / (PITCH * T)
      const t = (now - st.born - 250 - rank * 70) / 1150
      return easeOutQuint(Math.min(1, Math.max(0, t)))
    }

    const paint = (now: number) => {
      let crown = 0
      let best = Infinity
      for (let i = 0; i < n; i++) {
        const c = cardRefs.current[i]
        if (!c) continue
        const d = wrap(i - st.pos, n)
        const x = d * PITCH * T
        if (Math.abs(x) < best) {
          best = Math.abs(x)
          crown = i
        }
        const { drop, scale } = hill(x / T)
        const w = sizes[i].w * T
        const k = intro(x, now)
        const y = drop * T + (1 - k) * (lay.H * 0.62)
        const tx = half + x - w / 2
        const off = Math.abs(x) > half + maxW
        const tf = "translate3d(" + tx.toFixed(2) + "px," + y.toFixed(2) + "px,0) scale(" + scale.toFixed(4) + ")"
        const z = String(400 - Math.round(Math.abs(d) * 10))
        const key = tf + z + (off ? "h" : "")
        if (st.written[i] !== key) {
          st.written[i] = key
          c.style.transform = tf
          c.style.zIndex = z
          c.style.opacity = off ? "0" : "1"
        }
      }
      if (crown !== st.shown && counterRef.current) {
        st.shown = crown
        counterRef.current.textContent = String(crown + 1).padStart(2, "0") + " / " + String(n).padStart(2, "0")
      }
    }

    const tick = () => {
      const now = performance.now()
      const dt = Math.min(0.05, Math.max(0, (now - st.last) / 1000))
      st.last = now
      const introDone = now - st.born > 1500
      if (st.drag) {
        // pos is written by the pointer
      } else if (st.glide) {
        const g = st.glide
        const p = Math.min(1, Math.max(0, (now - g.t0) / (g.dur * 1000)))
        st.pos = g.from + (g.to - g.from) * easeInOutQuint(p)
        if (p >= 1) {
          st.glide = null
          st.idleUntil = now + 2600
        }
      } else if (Math.abs(st.vel) > 0.04) {
        st.pos += st.vel * dt
        st.vel *= Math.exp(-dt / 0.42)
        if (Math.abs(st.vel) <= 0.04) {
          const to = Math.round(st.pos)
          st.glide = { from: st.pos, to, t0: now, dur: 0.55 + Math.min(0.5, Math.abs(to - st.pos)) }
          st.vel = 0
        }
      } else if (autoplay && !reduced && introDone && now > st.idleUntil && st.visible) {
        if (st.clock === 0 && st.base !== st.pos) st.base = st.pos
        st.clock += dt
        st.pos = st.base + scheduleAt(st.clock)
      }
      paint(now)
      st.raf = requestAnimationFrame(tick)
    }

    const handBack = (now: number) => {
      st.clock = 0
      st.base = st.pos
      st.idleUntil = now + 2600
    }

    const cardAt = (target: EventTarget | null) => {
      const el = (target as HTMLElement | null)?.closest?.("[data-frg-i]") as HTMLElement | null
      return el ? Number(el.dataset.frgI) : -1
    }

    const onDown = (e: PointerEvent) => {
      if ((e.target as HTMLElement).closest(".frg-cta")) return
      if (e.button !== 0) return
      st.glide = null
      st.vel = 0
      st.drag = { x0: e.clientX, p0: st.pos, lastX: e.clientX, lastT: performance.now(), moved: false, id: e.pointerId }
    }
    const onMove = (e: PointerEvent) => {
      const d = st.drag
      if (!d || e.pointerId !== d.id) return
      const dx = e.clientX - d.x0
      if (!d.moved && Math.abs(dx) > 5) {
        d.moved = true
        stage.classList.add("is-drag")
        try {
          stage.setPointerCapture(e.pointerId)
        } catch {
          /* synthetic pointers have nothing to capture */
        }
      }
      if (!d.moved) return
      const now = performance.now()
      const step = (e.clientX - d.lastX) / (PITCH * T)
      const ddt = Math.max(0.008, (now - d.lastT) / 1000)
      st.vel = st.vel * 0.6 + (-step / ddt) * 0.4
      d.lastX = e.clientX
      d.lastT = now
      st.pos = d.p0 - dx / (PITCH * T)
    }
    const onUp = (e: PointerEvent) => {
      const d = st.drag
      if (!d || e.pointerId !== d.id) return
      st.drag = null
      stage.classList.remove("is-drag")
      const now = performance.now()
      if (d.moved) {
        if (reduced || now - d.lastT > 90) st.vel = 0
        st.vel = Math.max(-14, Math.min(14, st.vel))
        if (Math.abs(st.vel) <= 0.04) {
          const to = Math.round(st.pos)
          st.glide = { from: st.pos, to, t0: now, dur: reduced ? 0.001 : 0.6 }
        }
      } else {
        const i = cardAt(e.target)
        if (i >= 0) {
          const to = st.pos + wrap(i - st.pos, n)
          st.glide = { from: st.pos, to, t0: now, dur: reduced ? 0.001 : 0.9 + Math.min(0.6, Math.abs(to - st.pos) * 0.12) }
        }
      }
      handBack(now)
    }
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== "ArrowLeft" && e.key !== "ArrowRight") return
      e.preventDefault()
      const now = performance.now()
      const from = st.glide ? st.glide.to : st.pos
      const to = Math.round(from) + (e.key === "ArrowRight" ? 1 : -1)
      st.vel = 0
      st.glide = { from: st.pos, to, t0: now, dur: reduced ? 0.001 : 0.7 }
      handBack(now)
    }
    const onWheel = (e: WheelEvent) => {
      if (Math.abs(e.deltaX) <= Math.abs(e.deltaY)) return
      e.preventDefault()
      st.glide = null
      st.pos += e.deltaX / (PITCH * T)
      st.vel = 0
      const now = performance.now()
      st.glide = { from: st.pos, to: Math.round(st.pos), t0: now + 140, dur: 0.6 }
      handBack(now)
    }

    stage.addEventListener("pointerdown", onDown)
    stage.addEventListener("pointermove", onMove)
    stage.addEventListener("pointerup", onUp)
    stage.addEventListener("pointercancel", onUp)
    stage.addEventListener("keydown", onKey)
    stage.addEventListener("wheel", onWheel, { passive: false })
    const io = new IntersectionObserver(([en]) => {
      st.visible = en.isIntersecting
    })
    io.observe(root)
    const onVis = () => {
      st.last = performance.now()
    }
    document.addEventListener("visibilitychange", onVis)
    st.raf = requestAnimationFrame(tick)
    return () => {
      cancelAnimationFrame(st.raf)
      io.disconnect()
      document.removeEventListener("visibilitychange", onVis)
      stage.removeEventListener("pointerdown", onDown)
      stage.removeEventListener("pointermove", onMove)
      stage.removeEventListener("pointerup", onUp)
      stage.removeEventListener("pointercancel", onUp)
      stage.removeEventListener("keydown", onKey)
      stage.removeEventListener("wheel", onWheel)
    }
  }, [lay, inView, n, photos, autoplay])

  const vars = lay
    ? ({ "--frg-u": lay.u, "--frg-hu": lay.hu, "--frg-t": lay.t, "--frg-gut": lay.gut } as CSSProperties)
    : ({ "--frg-u": 1, "--frg-hu": 1, "--frg-t": 1, "--frg-gut": 100, visibility: "hidden" } as CSSProperties)

  return (
    <section
      ref={rootRef}
      className={"frg-root" + (inView ? " is-in" : "") + (className ? " " + className : "")}
      style={{ height, ...vars }}
      aria-label={line1 + " " + line2}
    >
      <style>{CSS}</style>
      <div className="frg-top" aria-hidden="true">
        <span className="frg-fade" style={{ "--d": "0.1s" } as CSSProperties}>{labels[0]}</span>
        <span className="frg-fade" style={{ "--d": "0.2s" } as CSSProperties}>{labels[1]}</span>
        <span className="frg-fade" style={{ "--d": "0.3s" } as CSSProperties}>
          {labels[2]} <span ref={counterRef}>{"01 / " + String(n).padStart(2, "0")}</span>
        </span>
      </div>
      <div className="frg-copy">
        <h1 className="frg-h">
          <span className="frg-l">
            <span style={{ "--d": "0.15s" } as CSSProperties}>{line1}</span>
          </span>
          <span className="frg-l frg-l2">
            <span style={{ "--d": "0.32s" } as CSSProperties}>{line2}</span>
          </span>
        </h1>
        {body && (
          <p className="frg-b" style={{ "--d": "0.55s" } as CSSProperties}>
            {body}
          </p>
        )}
      </div>
      <div
        ref={stageRef}
        className="frg-stage"
        tabIndex={0}
        role="group"
        aria-roledescription="carousel"
        aria-label="Photo strip. Drag, or use the left and right arrow keys, to move it."
      >
        {photos.map((p, i) => (
          <div
            key={p.src + i}
            ref={(el) => {
              cardRefs.current[i] = el
            }}
            className="frg-card"
            data-frg-i={i}
            style={{ transform: "translate3d(-9999px,0,0)" }}
          >
            <div className="frg-face">
              <img src={p.src} alt={p.alt} width={p.w} height={p.h} loading="eager" decoding="async" draggable={false} />
            </div>
          </div>
        ))}
        <button type="button" className="frg-cta" onClick={onExplore} style={{ "--d": "0.85s" } as CSSProperties}>
          {ctaLabel}
        </button>
        {subnote && (
          <p className="frg-subnote" style={{ "--d": "0.98s" } as CSSProperties}>
            {subnote}
          </p>
        )}
      </div>
    </section>
  )
}
