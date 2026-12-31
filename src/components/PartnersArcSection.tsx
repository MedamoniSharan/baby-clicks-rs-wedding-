import React from 'react';
import {
  Aperture,
  Award,
  Baby,
  Feather,
  Flower2,
  Frame,
  HeartHandshake,
  Sun,
} from 'lucide-react';
import { BrandMark } from './BrandMark';

const LEFT_NODES = [
  { icon: Flower2, label: 'Organic Silk', offset: 'translate-y-7' },
  { icon: HeartHandshake, label: 'Doula Guild', offset: 'translate-y-3' },
  { icon: Aperture, label: 'Fine-Art Optics', offset: 'translate-y-0' },
  { icon: Baby, label: 'Safe Posing', offset: '-translate-y-1.5' },
];

const RIGHT_NODES = [
  { icon: Sun, label: 'Daylight Studio', offset: '-translate-y-1.5' },
  { icon: Feather, label: 'Cashmere Wraps', offset: 'translate-y-0' },
  { icon: Frame, label: 'Archival Linen', offset: 'translate-y-3' },
  { icon: Award, label: 'Awarded Craft', offset: 'translate-y-7' },
];

export const PartnersArcSection: React.FC = () => {
  return (
    <section className="relative py-12 sm:py-24 overflow-hidden">
      <div className="mx-auto max-w-[920px] px-5 text-center">
        <p className="reveal-up text-[10.5px] font-semibold uppercase tracking-[0.2em] text-[#9A898B]">
          Partners &amp; Inspiration
        </p>
        <h2 className="reveal-up mt-3 text-[28px] sm:text-[42px] font-semibold leading-[1.08] tracking-[-0.032em] text-[#231112]">
          Trusted by modern <span className="text-[#9A898B]">wellness</span>
          <br />
          &amp; motherhood <span className="text-[#9A898B]">collectives</span>
        </h2>

        {/* Curved Arc of Studio Craft Badges + Central Brand Pill */}
        <div className="reveal-up relative mx-auto mt-8 sm:mt-12 flex max-w-[820px] flex-col items-center justify-center gap-4 py-2 sm:py-6">
          {/* Subtle decorative dotted arc behind nodes */}
          <svg
            viewBox="0 0 800 120"
            fill="none"
            className="pointer-events-none absolute inset-x-0 top-1/2 -translate-y-1/2 w-full opacity-55"
            aria-hidden="true"
          >
            <path
              d="M40 96 Q 400 -10 760 96"
              stroke="url(#arcGrad)"
              strokeWidth="1.5"
              strokeDasharray="4 6"
            />
            <defs>
              <linearGradient id="arcGrad" x1="0" y1="0" x2="800" y2="0" gradientUnits="userSpaceOnUse">
                <stop stopColor="#F5DCE2" stopOpacity="0" />
                <stop offset="0.25" stopColor="#DFB6C2" />
                <stop offset="0.5" stopColor="#D694A8" />
                <stop offset="0.75" stopColor="#DFB6C2" />
                <stop offset="1" stopColor="#F5DCE2" stopOpacity="0" />
              </linearGradient>
            </defs>
          </svg>

          <div className="relative z-10 flex flex-wrap items-center justify-center gap-3 sm:gap-5">
            {/* Left Orbital Nodes */}
            <div className="hidden sm:flex items-center gap-4">
              {LEFT_NODES.map(({ icon: Icon, label, offset }) => (
                <div
                  key={label}
                  title={label}
                  className={`arc-node flex h-10 w-10 items-center justify-center rounded-full border border-[#F1E2E6] bg-white shadow-[0_10px_24px_-8px_rgba(140,76,94,0.25)] transition-transform duration-300 hover:-translate-y-1 ${offset}`}
                >
                  <Icon className="h-4 w-4 text-[#B7687F]" />
                </div>
              ))}
            </div>

            {/* Central Frosted Blush & Ivory Brand Pill */}
            <div className="relative flex items-center justify-center rounded-full bg-white/90 backdrop-blur-md px-8 py-3 shadow-[0_20px_44px_-12px_rgba(195,112,137,0.42),inset_0_1px_1px_rgba(255,255,255,0.95)] border border-[#F2D5DE]">
              <BrandMark size="lg" />
            </div>

            {/* Right Orbital Nodes */}
            <div className="hidden sm:flex items-center gap-4">
              {RIGHT_NODES.map(({ icon: Icon, label, offset }) => (
                <div
                  key={label}
                  title={label}
                  className={`arc-node flex h-10 w-10 items-center justify-center rounded-full border border-[#F1E2E6] bg-white shadow-[0_10px_24px_-8px_rgba(140,76,94,0.25)] transition-transform duration-300 hover:-translate-y-1 ${offset}`}
                >
                  <Icon className="h-4 w-4 text-[#B7687F]" />
                </div>
              ))}
            </div>
          </div>

          {/* Mobile Orbital Icon Strip (keeps arc motif balanced on narrow screens) */}
          <div className="relative z-10 flex items-center justify-center gap-3 sm:hidden">
            {[...LEFT_NODES.slice(2), ...RIGHT_NODES.slice(0, 2)].map(({ icon: Icon, label }) => (
              <div
                key={`mobile-${label}`}
                title={label}
                className="flex h-9 w-9 items-center justify-center rounded-full border border-[#F1E2E6] bg-white shadow-[0_8px_18px_-6px_rgba(140,76,94,0.22)]"
              >
                <Icon className="h-4 w-4 text-[#B7687F]" />
              </div>
            ))}
          </div>
        </div>

        <p className="reveal-up mx-auto mt-6 max-w-[440px] text-[13.5px] leading-[1.6] text-[#6E5E60]">
          Built in partnership with heirloom printmakers, certified newborn safety specialists, and
          organic linen ateliers to honor your family&apos;s story.
        </p>
      </div>
    </section>
  );
};
