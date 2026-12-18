import { useEffect } from 'react';

const areas = [
  { title: 'Mining methods', items: ['Underground', 'Open Pit'], photo: 'mine-02', alt: 'Underground mine tunnel' },
  { title: 'Mineral sources', items: ['Hard Rock', 'Placer', 'Tailings'], photo: 'geo-08', alt: 'Copper and other mineral specimens' },
  { title: 'Project stages', items: ['Grassroots', 'Greenfields', 'Brownfields', 'Operations'], photo: 'mine-03', alt: 'Exploration drilling at an open pit' },
];

function FieldMark({ index }: { index: number }) {
  return (
    <svg aria-hidden="true" viewBox="0 0 48 48" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round" className="size-9 shrink-0 text-[#926917]">
      {index === 0 && <path d="M2 10h9v7h6v7h6v7h6v-7h6v-7h5v-7h6M2 17h4v7h6v7h5v6h17v-6h6v-7h6M2 42h44" />}
      {index === 1 && <path d="m3 15 20-10 22 9-20 11zM3 15v19l22 9 20-11V14M25 25v18M3 21l22 10 20-11M3 28l22 9 20-11M12 19 33 9" />}
      {index === 2 && <path d="M3 42h42M12 42 21 5h6l9 37M16 26h16L20 11h8L16 26l19 15H12l20-15M24 5V1M36 42V18h6v24M36 24h6" />}
    </svg>
  );
}

export function CoreBusinessSection() {
  useEffect(() => {
    if (location.hash === '#core-business') {
      const frame = requestAnimationFrame(() => document.getElementById('core-business')?.scrollIntoView({ behavior: 'instant' }));
      return () => cancelAnimationFrame(frame);
    }
  }, []);

  return (
    <section id="core-business" aria-labelledby="core-title" className="scroll-mt-20 bg-white px-[clamp(24px,5vw,60px)] text-[#17191c]">
      <div className="mx-auto max-w-[1080px] border-t border-[#dedbd4] py-10">
        <h2 id="core-title" className="mb-7 text-[clamp(34px,4.7vw,61px)] font-medium leading-[1.12] tracking-[-0.05em]">
          Our core <em className="font-['Playfair_Display',Georgia,serif] font-normal tracking-[-0.035em] text-[#956b19]">business</em>
        </h2>
        <div className="grid gap-7 md:grid-cols-3 md:gap-5 lg:gap-8">
          {areas.map(({ title, items, photo, alt }, index) => (
            <article key={title} className="grid grid-cols-[32%_1fr] items-center gap-4 md:block">
              <img src={`/images/${photo}.jpg`} alt={alt} loading="lazy"
                className="h-28 w-full object-cover md:h-[clamp(130px,13vw,172px)]" />
              <div>
                <h3 className="flex items-center gap-2 text-xl font-medium tracking-tight md:mt-4 lg:text-2xl">
                  <FieldMark index={index} />{title}
                </h3>
                <ul className={`mt-2 gap-y-1 text-[15px] leading-6 text-[#363a40] lg:text-[17px] ${index === 2 ? "grid grid-cols-2 gap-x-2 max-[370px]:grid-cols-1" : "flex flex-wrap"}`}>
                  {items.map(item => (
                    <li key={item} className={index === 2 ? "flex items-center before:mr-1.5 before:size-1 before:rounded-full before:bg-[#b0893a]" : "flex items-center before:mx-2 before:size-1 before:rounded-full before:bg-[#b0893a] first:before:hidden"}>
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
