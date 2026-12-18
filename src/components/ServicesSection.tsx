import { useEffect } from 'react';
import { ArrowUpRight } from 'lucide-react';
import { BGS_DIVISIONS } from '../data/servicesData';
import './ServicesSection.css';

const fieldNotes = {
  'mineral-exploration': {
    title: 'Mineral Exploration', photo: 'geo-02',
  },
  'mine-planning': {
    photo: 'geo-01',
  },
  'mineral-economics': {
    photo: 'geo-08',
  },
  'environment-esg': {
    photo: 'mine-04',
  },
  'remote-sensing-gis': {
    title: 'Remote Sensing & GIS', photo: 'geo-05',
  },
  hydrogeology: {
    photo: 'geo-07',
  },
  geotechnical: {
    photo: 'geo-06',
  },
};

const services = BGS_DIVISIONS.map(item => ({
  ...item, ...fieldNotes[item.id as keyof typeof fieldNotes],
}));
const cards = [
  ...services.slice(0, 1),
  {
    id: 'resource-estimation', title: 'Resource Estimation', photo: 'geo-03',
  },
  ...services.slice(1, 5),
  {
    id: 'aerial-mapping', title: 'Aerial Mapping & UAV Surveys', photo: 'geo-04',
  },
  ...services.slice(5),
];

export function ServiceCards() {
  return (
    <div className="service-grid">
      {cards.map(card => (
        <a key={card.id} className="service-card" id={`services-${card.id}`}
          href={card.id === 'resource-estimation' ? '/services/mineral-exploration/#resource-estimation'
            : card.id === 'aerial-mapping' ? '/services/remote-sensing-gis/#aerial-mapping'
            : `/services/${card.id}/`}>
          <img src={`/images/${card.photo}.jpg`} alt="" loading="lazy" />
          <span>{card.title}</span>
          <ArrowUpRight size={18} aria-hidden="true" />
        </a>
      ))}
    </div>
  );
}

export function ServicesSection() {
  useEffect(() => {
    const hash = location.hash.slice(1);
    if (hash === 'services' || cards.some(card => hash === 'services-' + card.id)) {
      document.getElementById(hash)?.scrollIntoView({behavior: 'instant'});
    }
  }, []);

  return (
    <section id="services" aria-labelledby="services-title" className="service-guide">
      <div className="guide-inner">
        <h2 id="services-title">Our <em>services</em></h2>
        <ServiceCards />
      </div>
    </section>
  );
}


