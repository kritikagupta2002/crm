import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight, Compass, Menu, X } from 'lucide-react';
import { BgsLogo } from './BgsLogo';

const NAV_LINKS = [
  { label: 'About', href: '#about' },
  { label: 'Core Business', href: '#core-business' },
  { label: 'Services', href: '#services' },
  { label: 'Contact', href: '#contact' },
];

export const Navbar: React.FC = () => {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <motion.header
      initial={{ y: -24, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.7, delay: 1.15, ease: [0.22, 1, 0.36, 1] }}
      className="fixed top-0 right-0 left-0 z-40 px-4 pt-4 sm:px-8"
    >
      <div className="mx-auto flex max-w-7xl items-center justify-between rounded-2xl border border-[#D5D9DF]/90 bg-[#F8F9FA]/80 px-4 py-2.5 shadow-[0_8px_30px_rgb(24,27,32,0.05)] backdrop-blur-md sm:px-6">
        <a href="#" className="focus:outline-none">
          <BgsLogo />
        </a>

        {/* Desktop Nav */}
        <nav className="hidden items-center gap-1 md:flex">
          {NAV_LINKS.map((item) => (
            <a
              key={item.label}
              href={item.href}
              className="group relative rounded-lg px-3.5 py-2 text-sm font-medium text-[#4B5563] transition-colors hover:text-[#181B20]"
            >
              {item.label}
              <span className="absolute right-3.5 bottom-1.5 left-3.5 h-[1.5px] origin-left scale-x-0 bg-[#B58924] transition-transform duration-300 group-hover:scale-x-100" />
            </a>
          ))}
        </nav>

        {/* Right Telemetry + CTA */}
        <div className="hidden items-center gap-3 md:flex">
          <div className="flex items-center gap-1.5 rounded-full border border-[#D5D9DF] bg-[#F1F3F5] px-3 py-1.5 font-mono text-[11px] text-[#4B5563]">
            <Compass className="h-3.5 w-3.5 text-[#B58924]" />
            <span>26.85° N, 75.76° E</span>
          </div>

          <a
            href="#contact"
            className="group inline-flex items-center gap-1.5 rounded-xl bg-[#181B20] px-4 py-2 text-xs font-semibold tracking-wide text-[#F8F9FA] transition-all duration-300 hover:bg-[#B58924] hover:text-white"
          >
            <span>Consult Us</span>
            <ArrowUpRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </a>
        </div>

        {/* Mobile Menu Button */}
        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-[#D5D9DF] bg-white text-[#181B20] md:hidden"
          aria-label="Toggle Menu"
        >
          {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {/* Mobile Dropdown */}
      {mobileOpen && (
        <motion.div
          initial={{ opacity: 0, y: -8 }}
          animate={{ opacity: 1, y: 0 }}
          className="mx-auto mt-2 max-w-7xl rounded-2xl border border-[#D5D9DF] bg-[#F8F9FA]/95 p-4 shadow-lg backdrop-blur-md md:hidden"
        >
          <div className="flex flex-col gap-1">
            {NAV_LINKS.map((item) => (
              <a
                key={item.label}
                href={item.href}
                onClick={() => setMobileOpen(false)}
                className="rounded-lg px-3 py-2.5 text-sm font-medium text-[#181B20] hover:bg-[#E5E8EC]"
              >
                {item.label}
              </a>
            ))}
          </div>
          <div className="mt-3 flex items-center justify-between border-t border-[#D5D9DF] pt-3">
            <span className="font-mono text-[11px] text-[#4B5563]">JAIPUR • 26.85° N, 75.76° E</span>
            <a
              href="#contact"
              onClick={() => setMobileOpen(false)}
              className="rounded-lg bg-[#181B20] px-3.5 py-2 text-xs font-semibold text-white"
            >
              Consult Us
            </a>
          </div>
        </motion.div>
      )}
    </motion.header>
  );
};
