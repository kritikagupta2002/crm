import { useRef, useState, type FormEvent } from 'react';
import { ServiceCards } from './ServicesSection';
import { profiles } from '../data/serviceProfiles';
import type { DivisionId } from '../data/servicesData';
import { ArrowUpRight, X } from 'lucide-react';
import { BGS_DIVISIONS } from '../data/servicesData';
import './CompanyPage.css';

const divisions = {
  'mineral-exploration': {
    photo:'geology',
  },
  'mine-planning': {
    photo:'quarry',
  },
  'mineral-economics': {
    photo:'samples',
  },
  'environment-esg': {
    photo:'water',
  },
  'remote-sensing-gis': {
    photo:'drone',
  },
  hydrogeology: {
    photo:'geo-07',
  },
  geotechnical: {
    photo:'rock',
  },
};

function TeamSection() {
  const members = [
    { photo: 'amit-bansal', name: 'Dr. Amit Kumar Bansal', role: 'Managing Director & Chief Geologist' },
    { photo: 'dharmendra', name: 'Dharmendra Goyal', role: 'Executive Director' },
    { photo: 'team-04', name: 'Madhurika Saini', role: 'Sr. GIS Analyst' },
    { photo: 'team-03', name: 'Balveer Singh Yadav', role: 'Jr. Geologist' },
  ];
  return (
    <section id="team" className="page-width team-section" aria-labelledby="team-title">
      <h2 id="team-title">Our <em>team</em></h2>
      <div className="team-portraits">
        {members.map(({ photo, name, role }) => (
          <figure key={photo}>
            <img src={`/images/company/${photo}.jpg`} alt={name} loading="lazy" />
            <figcaption>
              {name}
              <span>{role}</span>
            </figcaption>
          </figure>
        ))}
      </div>
    </section>
  );
}

function AboutPage() {
  return (
    <>
      <section className="page-width profile-intro">
        <div>
          <h2>Bansal Geo Solutions</h2>
          <p>We’re a geology and mining consultancy based in Jaipur, India. Since October 2022, we’ve worked with mining companies in India and abroad, from the first survey of a prospect to production at an operating mine.</p>
          <p>Our geologists map rock formations and plan drilling programmes. We use the samples and survey data to model deposits, estimate resources and compare mine designs. We also review technical reports for clients considering an investment.</p>
          <h3>Accreditations</h3>
          <p>QCI-NABET Accredited Exploration Agency (AEA)<br />Notified Private Exploration Agency (NPEA), Ministry of Mines, Government of India</p>
        </div>
        <figure>
          <img src="/images/company/survey-team.jpg" alt="Field team with a drone and survey equipment" />
          <figcaption>Ground survey and aerial mapping</figcaption>
        </figure>
      </section>
      <div className="page-width principles">
        <section><h3>Vision</h3><p>Transforming resources for a sustainable future.</p></section>
        <section><h3>Mission</h3><p>Give clients one team for exploration, mine planning, environmental studies, groundwater, GIS and remote sensing.</p></section>
        <section><h3>Values</h3><p>Integrity, innovation, accountability, respect, trust and customer focus.</p></section>
      </div>
      <section className="page-width profile-intro field-work">
        <img src="/images/company/geology.jpg" alt="Geological hammer placed on a rock outcrop for scale" loading="lazy" />
        <div>
          <h2>Our core business</h2>
          <p>We work on underground and open-pit projects involving hard rock, placer deposits and tailings. Our work spans grassroots exploration, greenfield and brownfield projects, and operating mines.</p>
          <a href="/services/">Explore our services <ArrowUpRight size={18}/></a>
        </div>
      </section>
      <TeamSection />
    </>
  );
}

function ServiceEnquiry({ title }: { title: string }) {
  const dialog = useRef<HTMLDialogElement>(null);
  const [mailtoHref, setMailtoHref] = useState<string | null>(null);

  function openDialog() {
    setMailtoHref(null);
    dialog.current?.showModal();
  }

  function prepareEmail(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const fields = new FormData(event.currentTarget);
    const name = String(fields.get('name') || '').trim();
    const email = String(fields.get('email') || '').trim();
    const company = String(fields.get('company') || '').trim();
    const message = String(fields.get('message') || '').trim();
    const body = [
      'Service: ' + title,
      'Name: ' + name,
      'Email: ' + email,
      company && 'Company: ' + company,
    ].filter(Boolean).join('\n') + '\n\n' + message;
    const href = 'mailto:project@bansalgeo.com?subject=' +
      encodeURIComponent('Project enquiry - ' + title) + '&body=' + encodeURIComponent(body);
    setMailtoHref(href);
    window.location.href = href;
  }

  return (
    <>
      <button type="button" className="enquire" aria-haspopup="dialog" onClick={openDialog}>
        Enquire about this service <ArrowUpRight size={18} aria-hidden="true" />
      </button>
      <dialog className="enquiry-form" ref={dialog} aria-labelledby="enquiry-title"
        onClose={() => setMailtoHref(null)}
        onClick={e => { if (e.target === e.currentTarget) dialog.current?.close(); }}>
        {mailtoHref ? (
          <form onSubmit={e => { e.preventDefault(); dialog.current?.close(); }}>
            <div>
              <h2 id="enquiry-title">Email draft ready</h2>
              <button type="button" aria-label="Close enquiry" onClick={() => dialog.current?.close()}><X size={21} /></button>
            </div>
            <strong>{title}</strong>
            <p className="mt-2 text-sm text-[#464b50]">
              Your enquiry was handed off to your email app for <strong>project@bansalgeo.com</strong>. If no mail window opened, use the link below or call <strong>+91 90010 85208</strong>.
            </p>
            <div className="mt-4 flex flex-wrap gap-3">
              <a className="scope-link" href={mailtoHref}>Open email app <ArrowUpRight size={16} aria-hidden="true" /></a>
            </div>
            <button className="enquire" type="submit">Done</button>
          </form>
        ) : (
          <form onSubmit={prepareEmail}>
            <div>
              <h2 id="enquiry-title">Project enquiry</h2>
              <button type="button" aria-label="Close enquiry" onClick={() => dialog.current?.close()}><X size={21} /></button>
            </div>
            <strong>{title}</strong>
            <label>Full name<input name="name" autoComplete="name" required pattern=".*\S.*" maxLength={100} /></label>
            <label>Email address<input name="email" type="email" autoComplete="email" required maxLength={160} /></label>
            <label>Company (optional)<input name="company" autoComplete="organization" maxLength={100} /></label>
            <label>Project details<textarea name="message" rows={4} required maxLength={1000}
              placeholder="Tell us about your site and the work you need."
              onChange={e => e.target.setCustomValidity(e.target.value.trim() ? '' : 'Please describe your project.')} /></label>
            <small>Review and send your draft to project@bansalgeo.com in your email app.</small>
            <button className="enquire" type="submit">Open email draft <ArrowUpRight size={18} aria-hidden="true" /></button>
          </form>
        )}
      </dialog>
    </>
  );
}

function DivisionPage({id}: {id: DivisionId}) {
  const profile = profiles[id];
  const info = divisions[id];
  const title = BGS_DIVISIONS.find(item => item.id === id)!.title;
  const photo = info.photo === 'geo-07' ? '/images/geo-07.jpg' : `/images/company/${info.photo}.jpg`;
  return (
    <>
      <div className="company-banner detail-banner">
        <img src={photo} alt="" />
        <div className="page-width">
          <a href="/">Home</a> / <a href="/services/">Services</a>
          <h1>{title}</h1>
        </div>
      </div>
      <div className="page-width scope-layout">
        <article>
          <p className="scope-intro">{profile.introduction}</p>
          {profile.sections.map(({heading, description, items, anchor}) => (
            <section className="scope-group" key={heading} id={anchor}>
              <h2>{heading}</h2>
              <p>{description}</p>
              <ul>{items.map(task => <li key={task}>{task}</li>)}</ul>
            </section>
          ))}
          <a className="scope-link" href="/services/">All services <ArrowUpRight size={17} /></a>
        </article>
        <aside>
          <figure>
            <a href={`/images/company/${profile.illustration}.jpg`} target="_blank" rel="noreferrer">
              <img src={`/images/company/${profile.illustration}.jpg`} alt={profile.caption} />
            </a>
            <figcaption>{profile.caption}</figcaption>
          </figure>
          <ServiceEnquiry title={title} />
        </aside>
      </div>
    </>
  );
}

export function CompanyPage({page}: {page:'about'|'services'}) {
  const about = page === 'about';
  const slug = location.pathname.split('/')[2];
  const hasSlug = !about && Boolean(slug) && slug !== 'index.html';
  const service = hasSlug ? BGS_DIVISIONS.find(item => item.id === slug) : undefined;
  return (
    <div className="company-page">
      {hasSlug && !service ? (
        <section className="page-width py-36 text-center">
          <h1>Service not found</h1>
          <p>The requested service division does not exist or may have moved.</p>
          <a className="scope-link" href="/services/">Browse all services <ArrowUpRight size={17} /></a>
        </section>
      ) : service ? <DivisionPage id={service.id} /> : <>
      <div className="company-banner">
        <img src={about ? '/images/company/kit.jpg' : '/images/company/quarry.jpg'} alt="" />
        <div className="page-width">
          <a href="/">Home</a> / {about ? 'About' : 'Services'}
          <h1>{about ? <>About <em>us</em></> : <>Our <em>services</em></>}</h1>
        </div>
      </div>
      {about ? <AboutPage /> : <div className="page-width service-directory"><ServiceCards /></div>}
      </>}

    </div>
  );
}





