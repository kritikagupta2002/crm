import { useEffect, useState, type FormEvent } from 'react';
import { X, ArrowUpRight, CheckCircle2 } from 'lucide-react';
import { BGS_DIVISIONS } from '@/data/servicesData';

const OPEN_EVENT = 'bgs:open-consultation';

export function openConsultationModal() {
  window.dispatchEvent(new CustomEvent(OPEN_EVENT));
}

export function ConsultationModal() {
  const [open, setOpen] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    const onOpen = () => {
      setSubmitted(false);
      setOpen(true);
    };
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpen(false);
    };
    window.addEventListener(OPEN_EVENT, onOpen);
    window.addEventListener('keydown', onKeyDown);
    return () => {
      window.removeEventListener(OPEN_EVENT, onOpen);
      window.removeEventListener('keydown', onKeyDown);
    };
  }, []);

  if (!open) return null;

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const service = String(data.get('service') || 'General Consultation');
    const lines = [
      `Service Division: ${service}`,
      `Name: ${data.get('name')}`,
      `Email: ${data.get('email')}`,
      data.get('phone') ? `Phone: ${data.get('phone')}` : '',
      data.get('company') ? `Company: ${data.get('company')}` : '',
      '',
      String(data.get('message') || ''),
    ]
      .filter(Boolean)
      .join('\n');

    setSubmitted(true);
    window.location.href = `mailto:project@bansalgeo.com?subject=${encodeURIComponent(
      `Consultation Request — ${service}`
    )}&body=${encodeURIComponent(lines)}`;
  }

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="consult-modal-title"
      onClick={(e) => {
        if (e.target === e.currentTarget) setOpen(false);
      }}
      className="fixed inset-0 z-[100] flex items-center justify-center bg-black/75 p-4 backdrop-blur-sm"
    >
      <div className="w-full max-w-[520px] rounded-2xl border border-white/15 bg-[#121418] p-6 text-[#F5F4F6] shadow-[0_30px_90px_rgba(0,0,0,0.75)] sm:p-7">
        <div className="flex items-start justify-between gap-4 border-b border-white/10 pb-4">
          <div>
            <p className="font-mono text-[11px] font-medium tracking-[0.14em] text-[#FDE68A] uppercase">
              Bansal Geo Solutions
            </p>
            <h2 id="consult-modal-title" className="mt-1 text-xl font-semibold text-white">
              Book a Consultation
            </h2>
          </div>
          <button
            type="button"
            aria-label="Close consultation form"
            onClick={() => setOpen(false)}
            className="flex h-8 w-8 cursor-pointer items-center justify-center rounded-full border border-white/15 bg-white/5 text-[#CBD5E1] transition-colors hover:bg-white/10 hover:text-white"
          >
            <X size={16} />
          </button>
        </div>

        {submitted ? (
          <div className="py-8 text-center">
            <CheckCircle2 className="mx-auto h-10 w-10 text-[#FDE68A]" />
            <h3 className="mt-3 text-lg font-semibold text-white">Enquiry Prepared</h3>
            <p className="mt-2 text-sm leading-relaxed text-[#94A3B8]">
              Your email client has been opened with your consultation details for{' '}
              <strong className="text-[#E2E8F0]">project@bansalgeo.com</strong>. You can also call
              us directly at <strong className="text-[#E2E8F0]">+91 90010 85208</strong>.
            </p>
            <button
              type="button"
              onClick={() => setOpen(false)}
              className="mt-6 cursor-pointer rounded-full bg-[#FDE68A] px-6 py-2.5 text-sm font-semibold text-[#141619] transition hover:brightness-105"
            >
              Done
            </button>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="mt-5 space-y-4">
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <label className="block text-xs font-medium text-[#CBD5E1]">
                Full Name *
                <input
                  name="name"
                  type="text"
                  required
                  maxLength={100}
                  placeholder="Your name"
                  className="mt-1.5 w-full rounded-lg border border-white/15 bg-white/[0.04] px-3 py-2.5 text-sm text-white placeholder:text-[#64748B] focus:border-[#FDE68A] focus:outline-none"
                />
              </label>

              <label className="block text-xs font-medium text-[#CBD5E1]">
                Email Address *
                <input
                  name="email"
                  type="email"
                  required
                  maxLength={160}
                  placeholder="name@company.com"
                  className="mt-1.5 w-full rounded-lg border border-white/15 bg-white/[0.04] px-3 py-2.5 text-sm text-white placeholder:text-[#64748B] focus:border-[#FDE68A] focus:outline-none"
                />
              </label>
            </div>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <label className="block text-xs font-medium text-[#CBD5E1]">
                Phone / Mobile
                <input
                  name="phone"
                  type="tel"
                  maxLength={30}
                  placeholder="+91 98..."
                  className="mt-1.5 w-full rounded-lg border border-white/15 bg-white/[0.04] px-3 py-2.5 text-sm text-white placeholder:text-[#64748B] focus:border-[#FDE68A] focus:outline-none"
                />
              </label>

              <label className="block text-xs font-medium text-[#CBD5E1]">
                Company (optional)
                <input
                  name="company"
                  type="text"
                  maxLength={100}
                  placeholder="Organization"
                  className="mt-1.5 w-full rounded-lg border border-white/15 bg-white/[0.04] px-3 py-2.5 text-sm text-white placeholder:text-[#64748B] focus:border-[#FDE68A] focus:outline-none"
                />
              </label>
            </div>

            <label className="block text-xs font-medium text-[#CBD5E1]">
              Service Division
              <select
                name="service"
                defaultValue="Mineral Exploration & Resources"
                className="mt-1.5 w-full rounded-lg border border-white/15 bg-[#191C22] px-3 py-2.5 text-sm text-white focus:border-[#FDE68A] focus:outline-none"
              >
                {BGS_DIVISIONS.map((d) => (
                  <option key={d.id} value={d.title}>
                    {d.title}
                  </option>
                ))}
                <option value="General / Other">General / Other</option>
              </select>
            </label>

            <label className="block text-xs font-medium text-[#CBD5E1]">
              Project Details *
              <textarea
                name="message"
                required
                rows={3}
                maxLength={1000}
                placeholder="Tell us about your mineral project, location, or scope..."
                className="mt-1.5 w-full resize-none rounded-lg border border-white/15 bg-white/[0.04] px-3 py-2.5 text-sm text-white placeholder:text-[#64748B] focus:border-[#FDE68A] focus:outline-none"
              />
            </label>

            <div className="flex items-center justify-end gap-3 pt-2">
              <button
                type="button"
                onClick={() => setOpen(false)}
                className="cursor-pointer rounded-full border border-white/15 px-4 py-2.5 text-xs font-medium text-[#CBD5E1] transition hover:bg-white/5"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="inline-flex cursor-pointer items-center gap-1.5 rounded-full bg-gradient-to-br from-[#FEF08A] to-[#FDE047] px-5 py-2.5 text-xs font-semibold text-[#141619] shadow-[0_0_20px_rgba(253,224,71,0.3)] transition hover:brightness-105"
              >
                <span>Send Request</span>
                <ArrowUpRight size={14} />
              </button>
            </div>
          </form>
        )}
      </div>
    </div>
  );
}
