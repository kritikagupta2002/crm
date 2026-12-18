export interface ServiceDivisionItem {
  id: string;
  title: string;
  badge: string;
  image: string;
}

export const BGS_DIVISIONS = [
  {
    id: 'mineral-exploration',
    title: 'Mineral Exploration & Resources',
    badge: 'Drilling • 3D Modelling',
    image: '/images/mine-03.jpg',
  },
  {
    id: 'mine-planning',
    title: 'Mine Planning & Prefeasibility',
    badge: 'Open Pit • Underground',
    image: '/images/mine-01.jpg',
  },
  {
    id: 'mineral-economics',
    title: 'Mineral Economics & Valuation',
    badge: 'Due Diligence • DCF',
    image: '/images/geo-08.jpg',
  },
  {
    id: 'environment-esg',
    title: 'Environment & Permitting',
    badge: 'EIA • ESG • Clearances',
    image: '/images/geo-07.jpg',
  },
  {
    id: 'remote-sensing-gis',
    title: 'Remote Sensing, GIS & UAV',
    badge: 'Aerial Mapping • Spatial Analysis',
    image: '/images/geo-04.jpg',
  },
  {
    id: 'hydrogeology',
    title: 'Hydrogeology & Groundwater',
    badge: 'Aquifer • Dewatering',
    image: '/images/mine-04.jpg',
  },
  {
    id: 'geotechnical',
    title: 'Geotechnical Services',
    badge: 'Slope Stability • Rock',
    image: '/images/mine-02.jpg',
  },
] as const satisfies readonly ServiceDivisionItem[];

export type DivisionId = typeof BGS_DIVISIONS[number]['id'];
