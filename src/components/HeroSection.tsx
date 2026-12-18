import React from 'react';
import FilmRidgeGalleryHero, { type RidgePhoto } from '@/components/ui/film-ridge-gallery-hero';

const MINING_PHOTOS: RidgePhoto[] = [
  {
    src: '/images/mine-01.jpg',
    w: 735,
    h: 490,
    alt: 'Mining haul trucks and hydraulic excavator in a deep open-pit mine',
  },
  {
    src: '/images/mine-02.jpg',
    w: 490,
    h: 612,
    alt: 'Underground hard-rock mining tunnel with jumbo drill rig',
  },
  {
    src: '/images/mine-03.jpg',
    w: 653,
    h: 490,
    alt: 'Diamond core exploration drilling rig at a mineral mining site',
  },
  {
    src: '/images/mine-04.jpg',
    w: 490,
    h: 490,
    alt: 'Mineral crushing and ore processing plant with steel conveyors',
  },
  {
    src: '/images/geo-01.jpg',
    w: 735,
    h: 490,
    alt: 'Stepped open-pit mine benches and haul roads',
  },
  {
    src: '/images/geo-03.jpg',
    w: 490,
    h: 612,
    alt: 'Mineral exploration drill core samples in core boxes',
  },
  {
    src: '/images/geo-04.jpg',
    w: 653,
    h: 490,
    alt: 'UAV drone topographic survey over an open-pit quarry',
  },
  {
    src: '/images/geo-05.jpg',
    w: 653,
    h: 490,
    alt: '3D mine planning and orebody wireframe model',
  },
  {
    src: '/images/mine-01.jpg',
    w: 490,
    h: 653,
    alt: 'Open-pit mine operations and haulage',
  },
  {
    src: '/images/mine-02.jpg',
    w: 653,
    h: 490,
    alt: 'Underground mine development and rock support',
  },
  {
    src: '/images/mine-03.jpg',
    w: 490,
    h: 490,
    alt: 'Core drilling and resource estimation',
  },
  {
    src: '/images/mine-04.jpg',
    w: 735,
    h: 490,
    alt: 'Ore processing plant and mineral stockpiles',
  },
];

export const HeroSection: React.FC<{ active?: boolean }> = ({ active = true }) => {
  return (
    <FilmRidgeGalleryHero
      line1="Transforming Resources"
      line2="for a Sustainable Future"
      body=""
      ctaLabel="Explore Services"
      onExplore={() => document.getElementById('services')?.scrollIntoView()}
      subnote="Bansal Geo Solutions is Exploration, Geology, Mining and Environment consultancy who provide one stop solution to client with vision, Transforming Resource and Sustainable Future."
      photos={MINING_PHOTOS}
      autoplay={true}
      active={active}
      height="100svh"
      className="bgs-ridge-hero"
    />
  );
};
