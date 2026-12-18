"use client";

import * as React from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { openConsultationModal } from "@/lib/consultationModal";
import { ArrowUp, ArrowUpRight, Mail, MapPin, Phone } from "lucide-react";

const links = [
  ["Home", "/"], ["About Us", "/about/"], ["Our Team", "/about/#team"],
  ["Services", "/services/"], ["Core Business", "/#core-business"],
];

const year = new Date().getFullYear();
const email = "project@bansalgeo.com";
const actions = [
  { icon: Mail, label: "Email Bansal Geo Solutions", href: "mailto:" + email },
  { icon: Phone, label: "Call the Jaipur office", href: "tel:+911414663086" },
  { icon: MapPin, label: "Find the Jaipur office on Google Maps", href: "https://www.google.com/maps/search/?api=1&query=Okay+Plus+Square+Madhyam+Marg+Mansarovar+Jaipur" },
];

function Wave() {
  return (
          <svg
            className="h-full w-1/2 shrink-0" preserveAspectRatio="none"
            viewBox="0 0 1800 500"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              d="M0 250C200 150 400 50 600 100C800 150 1000 350 1200 300C1400 250 1600 150 1800 250V500H0V250Z"
              fill="currentColor"
              className="text-primary/5"
            />
            <path
              d="M0 250C200 200 400 100 600 150C800 200 1000 350 1200 300C1400 250 1600 200 1800 250V500H0V250Z"
              fill="currentColor"
              className="text-primary/10"
            />
          </svg>
  );
}

export default function AnimatedWaveFooter() {
  const inputId = React.useId();
  const [draftRequested, setDraftRequested] = React.useState(false);

  function sendQuickEnquiry(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    const name = String(form.get("name") || "").trim();
    const address = String(form.get("email") || "").trim();
    const message = String(form.get("message") || "").trim();
    const body = encodeURIComponent(
      `Name: ${name}\nEmail: ${address}\n\n${message}`
    );
    setDraftRequested(true);
    window.location.href = `mailto:${email}?subject=${encodeURIComponent(
      `Project Enquiry from ${name || address}`
    )}&body=${body}`;
  }

  return (
    <footer className="wave-footer relative bg-linear-to-b from-background to-primary/10 pt-14 text-foreground md:pt-20">
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
        <div className="absolute bottom-0 flex h-[500px] w-[max(200%,2400px)] animate-wave motion-reduce:animate-none">
          <Wave /><Wave />
        </div>
      </div>
      <div className="relative z-10 mx-auto w-[88%] max-w-[1080px]">
        <div className="grid gap-9 md:grid-cols-2 lg:grid-cols-[1.25fr_.7fr_1.15fr_.85fr]">
          <div>
            <h2 className="mb-3 text-2xl font-semibold tracking-tight">Quick Enquiry</h2>
            <form onSubmit={sendQuickEnquiry} className="space-y-2.5">
              <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                <div>
                  <Label htmlFor={inputId + "-name"} className="sr-only">Name</Label>
                  <Input id={inputId + "-name"} name="name" type="text" required pattern=".*\S.*"
                    onChange={() => setDraftRequested(false)} placeholder="Your name"
                    className="bg-white/5 backdrop-blur-xs" />
                </div>
                <div>
                  <Label htmlFor={inputId} className="sr-only">Email</Label>
                  <Input id={inputId} name="email" type="email" autoComplete="email" required
                    onChange={() => setDraftRequested(false)} placeholder="Email address"
                    aria-describedby={inputId + "-hint"} className="bg-white/5 backdrop-blur-xs" />
                </div>
              </div>
              <div>
                <Label htmlFor={inputId + "-message"} className="sr-only">Project details</Label>
                <textarea
                  id={inputId + "-message"}
                  name="message"
                  required
                  rows={2}
                  onChange={(e) => {
                    e.target.setCustomValidity(e.target.value.trim() ? "" : "Please enter your project details.");
                    setDraftRequested(false);
                  }}
                  placeholder="Tell us about your project or query..."
                  className="w-full resize-none rounded-md border border-white/15 bg-white/5 px-3 py-2 text-sm text-foreground placeholder:text-muted-foreground backdrop-blur-xs focus:border-[#FDE68A] focus:outline-none"
                />
              </div>
              <Button type="submit" className="w-full">Send Enquiry</Button>
              <p id={inputId + "-hint"} role="status" className="text-xs leading-5 text-muted-foreground">
                {draftRequested
                  ? "Email draft prepared for " + email + ". If no mail app opened, email us directly or call +91 90010 85208."
                  : "Opens your email app for " + email + "."}
              </p>
            </form>
          </div>
          <nav aria-label="Footer" className="text-sm">
            <h3 className="mb-4 text-lg font-semibold">Quick Links</h3>
            {links.map(([name, href]) => (
              <a key={href} href={href} className="mb-2 block w-fit transition-colors hover:text-primary">{name}</a>
            ))}
          </nav>
          <div>
            <h3 className="mb-4 text-lg font-semibold">Contact Us</h3>
            <address className="space-y-3 text-sm leading-6 not-italic">
              <p>604, 607 &amp; 612, 6th Floor,<br />Okay Plus Square, Madhyam Marg,<br />Mansarovar, Jaipur 302020, India</p>
              <div>
                <a className="block hover:text-primary" href="tel:+911414663086">0141-4663086</a>
                <a className="block hover:text-primary" href="tel:+919001085208">+91 90010 85208</a>
                <a className="block hover:text-primary" href={"mailto:" + email}>{email}</a>
              </div>
            </address>
          </div>
          <div>
            <h3 className="mb-4 text-lg font-semibold">Get in Touch</h3>
            <div className="flex gap-2">
              {actions.map(({icon: Icon, label, href}) => (
                <a key={href} href={href} aria-label={label} title={label}
                  className="grid size-10 place-items-center rounded-full border border-white/30 transition-colors hover:border-primary hover:text-primary">
                  <Icon size={17} />
                </a>
              ))}
            </div>
            <Button
              type="button"
              variant="ghost"
              onClick={openConsultationModal}
              className="mt-4 w-full border border-white/25 bg-white/5 text-xs hover:border-[#FDE68A] hover:bg-white/10 hover:text-[#FDE68A]"
            >
              Book Consultation <ArrowUpRight size={14} />
            </Button>
            <Button variant="ghost" className="mt-3 px-0 hover:bg-transparent hover:text-primary"
              onClick={() => window.scrollTo({top: 0, behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "instant" : "smooth"})}>
              Back to top <ArrowUp size={16} />
            </Button>
          </div>
        </div>
        <div className="mt-10 flex flex-wrap justify-between gap-2 border-t border-white/20 py-6 text-sm text-muted-foreground">
          <p>© {year} Bansal Geo Solutions Pvt. Ltd. All rights reserved.</p>
          <p>CIN U14290RJ2022PTC084338</p>
        </div>
      </div>
    </footer>
  );
}
