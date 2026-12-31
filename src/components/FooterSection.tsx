import React from 'react';
import { Instagram, Mail, Phone } from 'lucide-react';
import { BrandMark } from './BrandMark';

interface FooterSectionProps {
  onOpenBooking: () => void;
  onOpenGallery: () => void;
}

export const FooterSection: React.FC<FooterSectionProps> = ({
  onOpenBooking,
  onOpenGallery,
}) => {
  return (
    <footer
      id="contact"
      className="relative flex w-full flex-col justify-between bg-[#F9F8F6] text-[#161412]"
    >
      {/* Boxed Editorial Container matching Leedlime */}
      <div className="mx-auto w-full max-w-[1240px] border-x border-black/[0.05]">
        {/* Main Content Wrapper */}
        <div className="relative z-10 w-full px-8 pt-20 md:px-12 md:pt-24">
          {/* Upper 6-Column Grid */}
          <div className="mb-16 grid grid-cols-1 gap-12 md:mb-20 md:grid-cols-2 lg:grid-cols-6">
            {/* Left Brand Column (lg:col-span-2) */}
            <div className="lg:col-span-2">
              <a
                href="#home"
                className="mb-6 inline-flex items-center gap-2 transition-opacity hover:opacity-80"
              >
                <BrandMark size="md" />
              </a>

              <p className="mb-8 max-w-sm text-base font-light leading-relaxed text-[#161412]/70">
                Timeless newborn, maternity &amp; family portraits captured in calm, natural
                studio light.
              </p>

              {/* Outline Social & Contact Icons */}
              <div className="flex items-center gap-4">
                <a
                  href="#home"
                  aria-label="Instagram"
                  className="text-[#161412]/50 transition-colors hover:text-[#161412]"
                >
                  <Instagram className="h-5 w-5" strokeWidth={1.8} />
                </a>
                <a
                  href="tel:9963081244"
                  aria-label="Call +91 99630 81244"
                  className="text-[#161412]/50 transition-colors hover:text-[#161412]"
                >
                  <Phone className="h-5 w-5" strokeWidth={1.8} />
                </a>
                <a
                  href="mailto:hello@babyclicksstudio.com"
                  aria-label="Email Baby Clicks Studio"
                  className="text-[#161412]/50 transition-colors hover:text-[#161412]"
                >
                  <Mail className="h-5 w-5" strokeWidth={1.8} />
                </a>
              </div>
            </div>

            {/* Right 3 Link Columns (lg:col-span-4) */}
            <div className="grid grid-cols-2 gap-8 md:grid-cols-3 lg:col-span-4">
              {/* Column 1: SESSIONS */}
              <div>
                <h3 className="mb-6 font-mono text-[11px] uppercase tracking-[0.12em] text-[#161412]/50">
                  Sessions
                </h3>
                <ul className="space-y-4 text-sm text-[#161412]/80">
                  <li>
                    <a href="#features" className="transition-colors hover:text-[#161412]">
                      How it works
                    </a>
                  </li>
                  <li>
                    <a href="#pricing" className="transition-colors hover:text-[#161412]">
                      Maternity Glow
                    </a>
                  </li>
                  <li>
                    <a href="#pricing" className="transition-colors hover:text-[#161412]">
                      Newborn Heirloom
                    </a>
                  </li>
                  <li>
                    <a href="#pricing" className="transition-colors hover:text-[#161412]">
                      Mini Milestone
                    </a>
                  </li>
                  <li>
                    <button
                      type="button"
                      onClick={onOpenGallery}
                      className="cursor-pointer transition-colors hover:text-[#161412]"
                    >
                      Client Galleries
                    </button>
                  </li>
                  <li>
                    <button
                      type="button"
                      onClick={onOpenBooking}
                      className="cursor-pointer transition-colors hover:text-[#161412]"
                    >
                      Book Free Consult
                    </button>
                  </li>
                </ul>
              </div>

              {/* Column 2: STUDIO */}
              <div>
                <h3 className="mb-6 font-mono text-[11px] uppercase tracking-[0.12em] text-[#161412]/50">
                  Studio
                </h3>
                <ul className="space-y-4 text-sm text-[#161412]/80">
                  <li>
                    <a href="#features" className="transition-colors hover:text-[#161412]">
                      About Studio
                    </a>
                  </li>
                  <li>
                    <a
                      href="tel:9963081244"
                      className="transition-colors hover:text-[#161412]"
                    >
                      +91 99630 81244
                    </a>
                  </li>
                  <li>
                    <a
                      href="mailto:hello@babyclicksstudio.com"
                      className="transition-colors hover:text-[#161412]"
                    >
                      hello@babyclicksstudio.com
                    </a>
                  </li>
                  <li>
                    <button
                      type="button"
                      onClick={onOpenGallery}
                      className="cursor-pointer transition-colors hover:text-[#161412]"
                    >
                      Wardrobe &amp; Wraps
                    </button>
                  </li>
                </ul>
              </div>

              {/* Column 3: LEGAL & CARE */}
              <div>
                <h3 className="mb-6 font-mono text-[11px] uppercase tracking-[0.12em] text-[#161412]/50">
                  Legal
                </h3>
                <ul className="space-y-4 text-sm text-[#161412]/80">
                  <li>
                    <a href="#contact" className="transition-colors hover:text-[#161412]">
                      Privacy Policy
                    </a>
                  </li>
                  <li>
                    <a href="#contact" className="transition-colors hover:text-[#161412]">
                      Terms of Service
                    </a>
                  </li>
                  <li>
                    <a href="#contact" className="transition-colors hover:text-[#161412]">
                      Studio Safety Guide
                    </a>
                  </li>
                  <li>
                    <a href="#contact" className="transition-colors hover:text-[#161412]">
                      Rescheduling Policy
                    </a>
                  </li>
                </ul>
              </div>
            </div>
          </div>

          {/* Bottom Metadata & CTA Bar */}
          <div className="relative flex flex-col items-center justify-between gap-6 pt-8 pb-16 md:flex-row md:pb-20">
            {/* Floating Studio Booking Status Pill (matching Leedlime's floating status badge) */}
            <div className="hidden md:flex absolute -top-[42px] left-0 items-center gap-2 rounded-lg border border-black/[0.06] bg-white/85 px-3 py-1.5 text-[11.5px] font-medium text-[#161412]/75 shadow-xs backdrop-blur-sm">
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-500" />
              </span>
              <span>Booking golden-hour sessions · 9963081244</span>
            </div>

            <p className="z-20 shrink-0 text-center text-sm text-[#161412]/50 md:text-left">
              © 2026 Baby Clicks Studio.
              <span className="mx-2">Crafted with 🩷 in soft studio light</span>
            </p>

            <div className="z-20 flex shrink-0 items-center gap-6">
              <button
                type="button"
                onClick={onOpenGallery}
                className="cursor-pointer text-sm text-[#161412]/50 transition-colors hover:text-[#161412]"
              >
                Explore galleries
              </button>
              <button
                type="button"
                onClick={onOpenBooking}
                className="cursor-pointer text-sm font-medium text-[#161412]/90 transition-colors hover:text-[#161412]"
              >
                Book free consult →
              </button>
            </div>
          </div>
        </div>

        {/* Bottom Painterly Artwork Strip with Top Seamless Fade Scrim */}
        <div
          aria-hidden="true"
          className="pointer-events-none relative mt-auto w-full overflow-hidden"
        >
          <div className="absolute inset-x-0 top-0 z-10 h-32 bg-gradient-to-b from-[#F9F8F6] to-transparent" />
          <img
            src="/images/footer-petal-strip.jpg"
            alt=""
            className="block h-[160px] w-full object-cover opacity-90 sm:h-[220px] md:h-[248px]"
          />
        </div>
      </div>
    </footer>
  );
};
