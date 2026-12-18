import { useState, type FormEvent } from 'react';
import { ArrowUpRight, Check, CheckCircle2, Copy, Mail, MapPin, Phone } from 'lucide-react';
import { BGS_DIVISIONS } from '@/data/servicesData';

export function ContactSection() {
  const [sent, setSent] = useState<{ mailto: string; body: string } | null>(null);
  const [copied, setCopied] = useState(false);

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const service = String(data.get('service') || 'General Enquiry');
    const name = String(data.get('name') || '').trim();
    const email = String(data.get('email') || '').trim();
    const phone = String(data.get('phone') || '').trim();
    const message = String(data.get('message') || '').trim();

    const body = [
      `Service: ${service}`,
      `Name: ${name}`,
      `Email: ${email}`,
      phone ? `Phone: ${phone}` : '',
      '',
      message,
    ]
      .filter(Boolean)
      .join('\n');

    const mailto = `mailto:project@bansalgeo.com?subject=${encodeURIComponent(
      `Project Enquiry — ${service}`
    )}&body=${encodeURIComponent(body)}`;

    setCopied(false);
    setSent({ mailto, body });
    window.location.href = mailto;
  }

  async function copyEnquiry() {
    if (!sent) return;
    try {
      await navigator.clipboard.writeText(sent.body);
      setCopied(true);
    } catch {
      setCopied(false);
    }
  }

  return (
    <section
      id="contact"
      aria-labelledby="contact-heading"
      className="scroll-mt-20 border-t border-[#dedbd4] bg-[#F5F6F8] px-4 py-14 text-[#17191c] sm:px-8 lg:px-10 lg:py-20"
    >
      <div className="mx-auto max-w-[1080px]">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left: Jaipur HQ Info & Map */}
          <div className="lg:col-span-5">
            <p className="flex items-center gap-3 text-xs font-semibold tracking-[0.2em] text-[#805b19] uppercase">
              <span className="h-px w-9 bg-[#b78c37]" /> Contact Us
            </p>
            <h2
              id="contact-heading"
              className="mt-3 text-[clamp(2rem,4vw,3.1rem)] leading-[1.1] font-medium tracking-[-0.04em]"
            >
              Get in{' '}
              <em className="font-['Playfair_Display',Georgia,serif] font-normal text-[#956b19]">
                touch
              </em>
            </h2>
            <p className="mt-3 text-[15px] leading-relaxed text-[#41454a]">
              Reach out to our Jaipur office for exploration programmes, mine planning, due
              diligence, or environmental studies.
            </p>

            <div className="mt-7 space-y-4 text-sm text-[#17191c]">
              <div className="flex items-start gap-3">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#956b19]" />
                <div>
                  <p className="font-semibold">Bansal Geo Solutions Pvt. Ltd.</p>
                  <p className="mt-0.5 text-[#41454a]">
                    604, 607 &amp; 612, 6th Floor, Okay Plus Square, Madhyam Marg, Mansarovar,
                    Jaipur - 302020
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-3">
                <Phone className="h-4 w-4 shrink-0 text-[#956b19]" />
                <div className="flex flex-wrap gap-x-4 gap-y-1">
                  <a href="tel:+911414663086" className="font-medium hover:text-[#956b19]">
                    0141-4663086
                  </a>
                  <a href="tel:+919001085208" className="font-medium hover:text-[#956b19]">
                    +91 90010 85208
                  </a>
                </div>
              </div>

              <div className="flex items-center gap-3">
                <Mail className="h-4 w-4 shrink-0 text-[#956b19]" />
                <a
                  href="mailto:project@bansalgeo.com"
                  className="font-medium hover:text-[#956b19]"
                >
                  project@bansalgeo.com
                </a>
              </div>
            </div>

            {/* Map Embed */}
            <div className="mt-7 overflow-hidden rounded-xl border border-[#dedbd4] bg-white">
              <iframe
                title="Bansal Geo Solutions Jaipur Office"
                src="https://maps.google.com/maps?q=Okay%20Plus%20Square%20Madhyam%20Marg%20Mansarovar%20Jaipur%20302020&t=&z=14&ie=UTF8&iwloc=&output=embed"
                loading="lazy"
                className="h-48 w-full border-0 grayscale-[30%]"
              />
            </div>
          </div>

          {/* Right: Dedicated Contact Form */}
          <div className="lg:col-span-7">
            <div className="rounded-2xl border border-[#dedbd4] bg-white p-5 shadow-[0_12px_36px_rgba(24,27,32,0.05)] sm:p-8">
              {sent ? (
                <div className="py-12 text-center">
                  <CheckCircle2 className="mx-auto h-10 w-10 text-[#956b19]" />
                  <h3 className="mt-3 text-xl font-semibold text-[#17191c]">
                    Email Draft Ready
                  </h3>
                  <p className="mt-2 text-sm text-[#41454a]">
                    Your enquiry has been prepared for <strong>project@bansalgeo.com</strong> in
                    your email app. If it didn&apos;t open, copy the details below or call{' '}
                    <strong>+91 90010 85208</strong>.
                  </p>
                  <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
                    <a
                      href={sent.mailto}
                      className="inline-flex items-center gap-1.5 rounded-full border border-[#d5d9df] px-4 py-2 text-xs font-semibold text-[#17191c] transition hover:border-[#956b19] hover:text-[#956b19]"
                    >
                      Open Email App
                      <ArrowUpRight size={14} />
                    </a>
                    <button
                      type="button"
                      onClick={copyEnquiry}
                      className="inline-flex cursor-pointer items-center gap-1.5 rounded-full border border-[#d5d9df] px-4 py-2 text-xs font-semibold text-[#17191c] transition hover:border-[#956b19] hover:text-[#956b19]"
                    >
                      {copied ? <Check size={14} className="text-[#956b19]" /> : <Copy size={14} />}
                      {copied ? 'Copied' : 'Copy Details'}
                    </button>
                    <button
                      type="button"
                      onClick={() => setSent(null)}
                      className="cursor-pointer rounded-full bg-[#17191c] px-5 py-2 text-xs font-semibold text-white transition hover:bg-[#956b19]"
                    >
                      Send Another Message
                    </button>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-4">
                  <h3 className="text-lg font-semibold text-[#17191c]">
                    Send us a message
                  </h3>

                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                    <label className="block text-xs font-semibold text-[#41454a]">
                      Full Name *
                      <input
                        name="name"
                        type="text"
                        required
                        pattern=".*\S.*"
                        maxLength={100}
                        placeholder="Your name"
                        className="mt-1.5 w-full rounded-lg border border-[#d5d9df] bg-[#F8F9FA] px-3.5 py-2.5 text-sm text-[#17191c] focus:border-[#956b19] focus:bg-white focus:outline-none"
                      />
                    </label>
                    <label className="block text-xs font-semibold text-[#41454a]">
                      Email Address *
                      <input
                        name="email"
                        type="email"
                        required
                        maxLength={160}
                        placeholder="name@company.com"
                        className="mt-1.5 w-full rounded-lg border border-[#d5d9df] bg-[#F8F9FA] px-3.5 py-2.5 text-sm text-[#17191c] focus:border-[#956b19] focus:bg-white focus:outline-none"
                      />
                    </label>
                  </div>

                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                    <label className="block text-xs font-semibold text-[#41454a]">
                      Phone / Mobile
                      <input
                        name="phone"
                        type="tel"
                        maxLength={30}
                        placeholder="+91 98..."
                        className="mt-1.5 w-full rounded-lg border border-[#d5d9df] bg-[#F8F9FA] px-3.5 py-2.5 text-sm text-[#17191c] focus:border-[#956b19] focus:bg-white focus:outline-none"
                      />
                    </label>
                    <label className="block text-xs font-semibold text-[#41454a]">
                      Service Division
                      <select
                        name="service"
                        defaultValue="Mineral Exploration & Resources"
                        className="mt-1.5 w-full rounded-lg border border-[#d5d9df] bg-[#F8F9FA] px-3.5 py-2.5 text-sm text-[#17191c] focus:border-[#956b19] focus:bg-white focus:outline-none"
                      >
                        {BGS_DIVISIONS.map((d) => (
                          <option key={d.id} value={d.title}>
                            {d.title}
                          </option>
                        ))}
                        <option value="General / Other">General / Other</option>
                      </select>
                    </label>
                  </div>

                  <label className="block text-xs font-semibold text-[#41454a]">
                    Project Details *
                    <textarea
                      name="message"
                      required
                      rows={4}
                      maxLength={1000}
                      onChange={(e) =>
                        e.target.setCustomValidity(
                          e.target.value.trim() ? '' : 'Please share your project details.'
                        )
                      }
                      placeholder="Share your mineral commodity, project location, or required study..."
                      className="mt-1.5 w-full resize-none rounded-lg border border-[#d5d9df] bg-[#F8F9FA] px-3.5 py-2.5 text-sm text-[#17191c] focus:border-[#956b19] focus:bg-white focus:outline-none"
                    />
                  </label>

                  <button
                    type="submit"
                    className="inline-flex cursor-pointer items-center gap-2 rounded-full bg-[#17191c] px-6 py-3 text-sm font-semibold text-white transition hover:bg-[#956b19]"
                  >
                    <span>Send Message</span>
                    <ArrowUpRight size={16} />
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
