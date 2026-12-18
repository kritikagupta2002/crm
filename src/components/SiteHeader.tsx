import { useCallback, useEffect, useRef, useState } from 'react';
import { BGS_DIVISIONS } from '@/data/servicesData';
import { BgsLogo } from './BgsLogo';
import { openConsultationModal } from './ConsultationModal';

const PAD = 20;

const NAV_ITEMS = [
  { label: 'Home', href: '/' },
  { label: 'About', href: '/about/' },
  { label: 'Services', href: '/services/', hasDropdown: true },
];

export function SiteHeader() {
  const page = location.pathname.startsWith('/services/') ? '/services/' : location.pathname.replace(/\/?$/, '/');
  const contact = '#contact';
  const headerRef = useRef<HTMLElement>(null);
  const navRef = useRef<HTMLElement>(null);
  const ddRef = useRef<HTMLDivElement>(null);
  const triggerRef = useRef<HTMLButtonElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);

  const isOpenRef = useRef(false);
  const closeTimerRef = useRef<number | undefined>(undefined);

  const [dropdownOpen, setDropdownOpen] = useState(false);
  const [activeIdx, setActiveIdx] = useState(0);
  const [mobileOpen, setMobileOpen] = useState(false);

  const place = useCallback(() => {
    const header = headerRef.current;
    const dd = ddRef.current;
    const panel = panelRef.current;
    const trigger = triggerRef.current;
    if (!header || !dd || !panel || !trigger) return;

    const w = panel.offsetWidth;
    const h = panel.offsetHeight;
    const headerRect = header.getBoundingClientRect();
    const triggerRect = trigger.getBoundingClientRect();
    const parentEl = (dd.offsetParent as HTMLElement | null) || header;
    const parentRect = parentEl.getBoundingClientRect();

    const minX = headerRect.left + 12;
    const maxX = headerRect.right - w - 12;
    const idealX = triggerRect.left + triggerRect.width * 0.5 - w * 0.36;
    const clampedViewportX = Math.max(minX, Math.min(maxX, idealX - PAD + PAD));
    const x = clampedViewportX - parentRect.left;

    dd.style.setProperty('--x', `${x}px`);
    dd.style.setProperty('--w', `${w}px`);
    dd.style.setProperty('--h', `${h}px`);
  }, []);

  const closeDropdown = useCallback(() => {
    window.clearTimeout(closeTimerRef.current);
    const dd = ddRef.current;
    const panel = panelRef.current;
    if (dd) dd.classList.remove('open');
    if (panel) panel.removeAttribute('data-state');
    isOpenRef.current = false;
    setDropdownOpen(false);
  }, []);

  const scheduleClose = useCallback(
    (ms = 140) => {
      window.clearTimeout(closeTimerRef.current);
      closeTimerRef.current = window.setTimeout(closeDropdown, ms);
    },
    [closeDropdown]
  );

  const openDropdown = useCallback(() => {
    window.clearTimeout(closeTimerRef.current);
    if (isOpenRef.current) return;

    const dd = ddRef.current;
    const panel = panelRef.current;
    if (!dd || !panel) return;

    dd.classList.add('instant', 'snap');
    panel.classList.add('snap');
    panel.removeAttribute('data-state');
    place();
    void dd.offsetWidth;
    dd.classList.remove('snap');
    panel.classList.remove('snap');
    dd.classList.add('open');
    requestAnimationFrame(() => {
      dd.classList.remove('instant');
    });

    panel.setAttribute('data-state', 'active');
    isOpenRef.current = true;
    setDropdownOpen(true);
  }, [place]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key !== 'Escape') return;
      if (isOpenRef.current) {
        closeDropdown();
        triggerRef.current?.focus();
      }
      setMobileOpen(false);
    };

    const onPointerDown = (e: PointerEvent) => {
      const target = e.target as Node | null;
      if (!target) return;
      if (navRef.current && !navRef.current.contains(target)) {
        closeDropdown();
      }
      if (headerRef.current && !headerRef.current.contains(target)) {
        setMobileOpen(false);
      }
    };

    const onResize = () => {
      if (isOpenRef.current) place();
      if (window.innerWidth >= 861) setMobileOpen(false);
    };

    document.addEventListener('keydown', onKeyDown);
    document.addEventListener('pointerdown', onPointerDown);
    window.addEventListener('resize', onResize);
    return () => {
      window.clearTimeout(closeTimerRef.current);
      document.removeEventListener('keydown', onKeyDown);
      document.removeEventListener('pointerdown', onPointerDown);
      window.removeEventListener('resize', onResize);
    };
  }, [closeDropdown, place]);

  return (
    <header ref={headerRef} className="site-header halden-header" id="header">
      <div className="halden-bar">
        <a href="/" className="halden-logo wordmark" aria-label="Bansal Geo Solutions home">
          <BgsLogo dark />
        </a>

        <nav
          ref={navRef}
          className="halden-desktop-nav"
          id="nav"
          aria-label="Main navigation"
          onPointerEnter={() => window.clearTimeout(closeTimerRef.current)}
          onPointerLeave={(e) => {
            if (e.pointerType === 'mouse') scheduleClose();
          }}
          onBlur={(e) => {
            const next = e.relatedTarget as Node | null;
            if (!next || !navRef.current?.contains(next)) {
              scheduleClose(0);
            }
          }}
        >
          <ul className="halden-links">
            {NAV_ITEMS.map((item) => {
              if (item.hasDropdown) {
                return (
                  <li key={item.href} className="service-nav" onPointerLeave={event => {
                    if (event.pointerType === 'mouse') scheduleClose();
                  }}>
                    <a href={item.href} aria-current={item.href === page ? 'page' : undefined}
                      className={`halden-upper-link ${item.href === page ? 'is-active' : ''}`}
                      onPointerEnter={event => { if (event.pointerType === 'mouse') openDropdown(); }}>
                      {item.label}
                      {item.href === page && <span className="nav-active-dot" aria-hidden="true" />}
                    </a>
                    <button
                      ref={triggerRef}
                      type="button"
                      className="halden-trigger halden-upper-link"
                      aria-label="Service divisions" aria-controls="dd" aria-expanded={dropdownOpen}

                      onClick={() => {
                        if (isOpenRef.current) closeDropdown();
                        else openDropdown();
                      }}
                    >

                      <svg
                        className="halden-chevron"
                        width="8"
                        height="5"
                        viewBox="0 0 8 5"
                        fill="none"
                        aria-hidden="true"
                      >
                        <path
                          d="M1 1l3 3 3-3"
                          stroke="currentColor"
                          strokeWidth="1.3"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        />
                      </svg>
                    </button>
                  </li>
                );
              }

              return (
                <li key={item.href}>
                  <a
                    aria-current={item.href === page ? 'page' : undefined}
                    href={item.href === '#contact' ? contact : item.href}
                    className={`halden-plain-link halden-upper-link ${item.href === page ? 'is-active' : ''}`}
                    onPointerEnter={(e) => {
                      if (e.pointerType === 'mouse') scheduleClose(60);
                    }}
                  >
                    <span>{item.label}</span>
                    {item.href === page && <span className="nav-active-dot" aria-hidden="true" />}
                  </a>
                </li>
              );
            })}
          </ul>

          <div ref={ddRef} className="dd" id="dd" inert={!dropdownOpen} onPointerEnter={() => window.clearTimeout(closeTimerRef.current)}>
            <div ref={panelRef} className="panel p-discover p-all-projects" id="p-discover">
              <div className="d-projects-col">
                <div className="d-projects-grid">
                  {BGS_DIVISIONS.map((divItem, idx) => (
                    <a
                      key={divItem.id}
                      href={`/services/${divItem.id}/`}
                      className={`d-item d-proj-item ${activeIdx === idx ? 'is-active' : ''}`}
                      onPointerEnter={() => setActiveIdx(idx)}
                      onFocus={() => setActiveIdx(idx)}
                      onClick={closeDropdown}
                    >
                      <strong>{divItem.title}</strong>
                      <span>{divItem.badge}</span>
                    </a>
                  ))}
                </div>
                <div className="d-projects-foot">
                  <a href="/services/" className="d-all-link" onClick={closeDropdown}>
                    View All 7 Divisions &amp; Capabilities →
                  </a>
                </div>
              </div>

              <div className="d-media" aria-hidden="true">
                {dropdownOpen && BGS_DIVISIONS[activeIdx] && (
                  <img
                    key={BGS_DIVISIONS[activeIdx].id}
                    src={BGS_DIVISIONS[activeIdx].image}
                    alt=""
                    className="is-active"
                  />
                )}
              </div>
            </div>
          </div>
        </nav>

        <div className="halden-actions">
          <a href={contact} className="halden-pill-secondary">
            Contact
          </a>
          <button
            type="button"
            onClick={openConsultationModal}
            className="halden-pill-primary cursor-pointer"
          >
            <span>Consult Us</span>
            <svg width="13" height="13" viewBox="0 0 14 14" fill="none" aria-hidden="true">
              <path
                d="M2.5 7h9M8 3.5L11.5 7 8 10.5"
                stroke="currentColor"
                strokeWidth="1.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </button>
          <button
            type="button"
            className="halden-menu-btn"
            aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={mobileOpen}
            onClick={() => setMobileOpen((prev) => !prev)}
          >
            <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
              <path
                d="M2 5.5h12M2 10.5h12"
                stroke="currentColor"
                strokeWidth="1.5"
                strokeLinecap="round"
              />
            </svg>
          </button>
        </div>
      </div>

      <div className={`halden-sheet ${mobileOpen ? 'open' : ''}`} id="sheet">
        <h3>Navigation</h3>
        <a href="/" onClick={() => setMobileOpen(false)}>Home</a>
        <a href="/about/" onClick={() => setMobileOpen(false)}>About</a>
        <a href="/services/" onClick={() => setMobileOpen(false)}>All Services</a>
        <a href={contact} onClick={() => setMobileOpen(false)}>Contact</a>

        <h3>Divisions ({BGS_DIVISIONS.length})</h3>
        {BGS_DIVISIONS.map((divItem) => (
          <a
            key={divItem.id}
            href={`/services/${divItem.id}/`}
            onClick={() => setMobileOpen(false)}
          >
            {divItem.title}
          </a>
        ))}

        <h3>Connect</h3>
        <button
          type="button"
          className="py-2 text-left text-sm font-medium text-[#FDE68A]"
          onClick={() => {
            setMobileOpen(false);
            openConsultationModal();
          }}
        >
          Book a Consultation →
        </button>
      </div>
    </header>
  );
}




