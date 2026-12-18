import { useEffect, useRef } from 'react';
import './AboutSection.css';

const accent = "font-['Playfair_Display',Georgia,serif] font-normal italic text-[#956b19]";

function GeologicalSketch({ strata = false }: { strata?: boolean }) {
  return (
    <svg aria-hidden="true" viewBox="0 0 92 64" className="w-16 shrink-0 sm:w-20" stroke="#a77a2e" strokeWidth="1.25" strokeLinejoin="round" fill="none">
      {strata ? (
        <>
          <path fill="#fbf6e9" d="M6 20 43 5 86 18 49 34Z" />
          <path d="M6 20v25l43 14 37-16V18M49 34v25M18 24l38-15M32 29 69 13" />
          <path d="M6 28c17-4 27 15 43 12l37-15M6 33c17-4 27 16 43 13l37-16M6 40c17-4 27 15 43 12l37-16" />
        </>
      ) : (
        <>
          <circle cx="63" cy="18" r="10" fill="#fbf6e9" />
          <path d="M3 51 21 32l6 4L45 10l13 21 6-5 25 25Z" />
          <path d="m27 36-11 15M45 10l-4 18 6 5-8 18M58 31l12 20M64 26l-1 10M33 28l7-3 6 3 6-6M14 57h64" />
          <path strokeWidth=".8" d="m26 51 13-17m-6 17 10-14m9 14 6-9m-1 9 4-6" />
        </>
      )}
    </svg>
  );
}

export function AboutSection() {
  const section = useRef<HTMLElement>(null);

  useEffect(() => {
    const root = section.current;
    const motion = window.matchMedia('(prefers-reduced-motion: reduce)');
    if (!root || motion.matches || !('IntersectionObserver' in window)) return;

    const animations = new Set<Animation>();
    let next = 0;
    const observer = new IntersectionObserver(entries => {
      for (const entry of entries) {
        if (!entry.isIntersecting) continue;
        const block = entry.target as HTMLElement;
        observer.unobserve(block);
        if (motion.matches) continue;
        if (block instanceof HTMLImageElement) {
          const zoom = block.animate([{ transform: 'scale(1.075)' }, { transform: 'scale(1)' }],
            { duration: 1250, easing: 'cubic-bezier(.2,.7,.2,1)' });
          animations.add(zoom);
          zoom.onfinish = () => animations.delete(zoom);
          continue;
        }

        // Reveal the original text through a moving clip, preserving wrapping and selection.
        const computed = getComputedStyle(block);
        const parsedLineHeight = parseFloat(computed.lineHeight);
        const lineHeight = Number.isFinite(parsedLineHeight)
          ? parsedLineHeight
          : (parseFloat(computed.fontSize) || 16) * 1.4;
        const lines = Math.max(1, Math.round(block.offsetHeight / lineHeight));
        const now = performance.now();
        const delay = Math.min(350, Math.max(0, next - now));
        const frames: Keyframe[] = [];
        for (let i = 0; i <= lines; i++) {
          frames.push({
            clipPath: `inset(-5px -6px ${i === lines ? '-5px' : (lines - i) * lineHeight + 'px'} -6px)`,
            easing: 'cubic-bezier(.22,.7,.25,1)',
          });
        }
        const duration = lines * 175;
        const animation = block.animate(frames, { delay, duration, fill: 'backwards' });
        animations.add(animation);
        animation.onfinish = () => animations.delete(animation);
        next = now + delay + Math.min(duration, 200);
      }
    }, { rootMargin: '0px 0px -4% 0px' });

    root.querySelectorAll('p, h2, h3, img').forEach(block => observer.observe(block));
    const finish = () => {
      observer.disconnect();
      animations.forEach(animation => animation.cancel());
    };
    motion.addEventListener('change', finish);
    return () => {
      finish();
      motion.removeEventListener('change', finish);
    };
  }, []);

  return (
    <section ref={section} id="about" aria-labelledby="about-title" className="scroll-mt-20 overflow-hidden bg-white px-6 py-10 text-[#17191c] sm:px-10 lg:py-14">
      <div className="mx-auto max-w-[1080px]">
        <div className="grid items-center gap-7 md:grid-cols-[1.35fr_1fr] md:gap-[7%]">
          <div>
            <p className="flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.2em] text-[#805b19]">
              <span className="h-px w-9 bg-[#b78c37]" /> About us
            </p>
            <h2 id="about-title" className="mt-3 text-[clamp(1.8rem,7.8vw,3.8rem)] font-medium leading-[1.14] tracking-[-0.05em] md:text-[4.65vw] xl:text-[3.8rem]">
              Bansal Geo <span className={accent} style={{letterSpacing: "-0.035em"}}>Solutions</span>
            </h2>
            <div className="mt-5 space-y-3 text-[16px] leading-[1.6] text-[#41454a]">
              <p className="text-[17px] leading-[1.5] text-ore">
                Based in Jaipur, we’ve worked with mining companies in India and abroad since 2022.
              </p>
              <p>
                Our work often starts with a rock outcrop. We map the layers, plan
                where to drill and use the results to build a 3D model of the deposit.
                That model helps us estimate mineral resources and plan the mine.
              </p>
            </div>
            <dl className="about-credentials">
              <div>
                <dt>QCI-NABET</dt>
                <dd>Accredited Exploration Agency</dd>
              </div>
              <div>
                <dt>Ministry of Mines</dt>
                <dd>Notified Private Exploration Agency</dd>
              </div>
            </dl>
          </div>
          <div className="relative isolate">
            <svg aria-hidden="true" viewBox="0 0 340 400" fill="none" stroke="#bc913e" strokeWidth=".9" className="absolute -right-32 -z-10 top-1/2 h-[116%] -translate-y-1/2 opacity-50">
              {Array.from({ length: 16 }, (_, i) => (
                <path key={i} transform={`translate(156 200) scale(${1 - i * .048}) translate(-156 -200)`}
                  d="M12 147C-4 64 102 2 165 4S319 29 296 112C265 217 332 190 331 269S237 416 192 386C142 353 20 398 20 312S40 292 12 147Z" />
              ))}
            </svg>
            <div className="overflow-hidden rounded-tr-[72px] md:rounded-tr-[112px]">
              <img src="/images/about-field.jpg" alt="Geologist inspecting a rock outcrop with a compass" width={551} height={735} loading="lazy"
                className="h-[220px] w-full object-cover object-[center_34%] sm:h-[280px] md:h-[340px]" />
            </div>
          </div>
        </div>
        <div className="mt-8 grid gap-6 border-t border-[#dedbd4] pt-6 md:grid-cols-[43%_1fr] md:gap-0">
          <div className="flex items-start gap-4 md:border-r md:border-[#dedbd4] md:pr-7">
            <GeologicalSketch />
            <div>
              <h3 className="text-2xl font-medium tracking-tight">Our <span className={accent}>vision</span></h3>
              <p className="mt-2 leading-6 text-[#41454a]">Transforming resources for a sustainable future.</p>
            </div>
          </div>
          <div className="flex items-start gap-4 md:pl-8">
            <GeologicalSketch strata />
            <div>
              <h3 className="text-2xl font-medium tracking-tight">Our <span className={accent}>mission</span></h3>
              <p className="mt-2 leading-6 text-[#41454a]">To give clients one team for exploration, mine planning, groundwater, mapping and environmental studies.</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
