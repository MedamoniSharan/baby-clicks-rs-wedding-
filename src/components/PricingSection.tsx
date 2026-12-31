import React from 'react';
import { Check } from 'lucide-react';
import { EspressoShimmerButton } from './ui/Buttons';

interface PricingSectionProps {
  onSelectPackage: (pkgId: string) => void;
}

export const PricingSection: React.FC<PricingSectionProps> = ({ onSelectPackage }) => {
  return (
    <section id="pricing" className="relative py-16 sm:py-24">
      <div className="mx-auto max-w-[1040px] px-5 sm:px-8">
        <p className="reveal-up text-center text-[10.5px] font-semibold uppercase tracking-[0.2em] text-[#9A898B]">
          Packages &amp; Plans
        </p>

        <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-3">
          {/* Card 1: Full-bleed dreamy macro baby card with white overlay text & crisp white CTA */}
          <div className="reveal-up group relative flex min-h-[470px] flex-col justify-between overflow-hidden rounded-[28px] p-6 shadow-[0_24px_60px_-20px_rgba(145,74,94,0.28)]">
            <img
              src="/images/stock/newborn-blush-wrap.jpg"
              alt="Close-up newborn baby sleeping peacefully"
              className="absolute inset-0 h-full w-full object-cover object-[50%_28%] transition-transform duration-700 ease-out group-hover:scale-105"
            />
            <div
              aria-hidden="true"
              className="absolute inset-0 bg-gradient-to-b from-[#66313F]/88 via-[#8E5363]/58 to-[#2D1418]/45"
            />

            <div className="relative z-10 text-white drop-shadow-[0_1px_2px_rgba(35,17,18,0.28)]">
              <div className="flex items-center justify-between">
                <span className="text-[13px] font-medium text-white/95">Mini Milestone</span>
                <span className="rounded-full bg-white/25 px-3 py-1 text-[10.5px] font-medium text-white backdrop-blur-md border border-white/30">
                  45 min session
                </span>
              </div>

              <div className="mt-2.5 flex items-baseline gap-1">
                <span className="text-[36px] font-semibold tracking-[-0.03em]">$249</span>
              </div>

              <div className="mt-3 flex items-start gap-2 text-[12px] leading-snug text-white/90">
                <span className="mt-0.5 flex h-4 w-4 shrink-0 items-center justify-center rounded-full bg-white/25 text-white">
                  <Check className="h-2.5 w-2.5 stroke-[2.5]" />
                </span>
                <span>12 retouched portraits &amp; studio organic knit styling</span>
              </div>
            </div>

            <div className="relative z-10 pt-6">
              <button
                onClick={() => onSelectPackage('mini')}
                className="w-full rounded-full bg-white py-3 text-[13px] font-medium text-[#231112] shadow-[0_10px_24px_-6px_rgba(0,0,0,0.22)] transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#FFF8FA] active:scale-[0.98] cursor-pointer"
              >
                Book Mini Session
              </button>
            </div>
          </div>

          {/* Card 2: Airy maternity card with dark price & frosted bottom feature card */}
          <div className="reveal-up group relative flex min-h-[470px] flex-col justify-between overflow-hidden rounded-[28px] border border-[#F1E4E8] bg-[#FAF4F6] p-5 shadow-[0_24px_60px_-22px_rgba(35,17,18,0.12)]">
            <img
              src="/images/pricing-maternity-hands.jpg"
              alt="Expectant mother hands resting gently on baby bump"
              className="absolute inset-0 h-full w-full object-cover object-center transition-transform duration-700 ease-out group-hover:scale-105"
            />
            <div
              aria-hidden="true"
              className="absolute inset-0 bg-gradient-to-b from-white/90 via-white/30 to-transparent"
            />

            <div className="relative z-10 px-1 pt-1">
              <div className="flex items-center justify-between">
                <span className="text-[13px] font-medium text-[#231112]">Maternity Glow</span>
                <span className="rounded-full bg-white/90 px-3 py-1 text-[10.5px] font-medium text-[#5A494B] border border-[#ECE0E4] shadow-xs">
                  90 min
                </span>
              </div>
              <div className="mt-2 text-[36px] font-semibold tracking-[-0.03em] text-[#231112]">
                $449
              </div>
            </div>

            <div className="relative z-10 mt-auto rounded-[22px] glass-card p-4">
              <ul className="space-y-2 text-[11.5px] text-[#4A3A3C]">
                {[
                  '30 hand-edited fine-art portraits',
                  'Access to 40+ couture silk gowns',
                  'Partner & sibling poses included',
                  'Golden-hour window studio light',
                  'Private online heirloom gallery',
                ].map((feature) => (
                  <li key={feature} className="flex items-center gap-2">
                    <span className="flex h-3.5 w-3.5 shrink-0 items-center justify-center rounded-full bg-[#F7DCE4] text-[#B85B75]">
                      <Check className="h-2.5 w-2.5 stroke-[2.5]" />
                    </span>
                    <span>{feature}</span>
                  </li>
                ))}
              </ul>

              <EspressoShimmerButton
                onClick={() => onSelectPackage('maternity')}
                className="mt-4 w-full py-2.5 text-[12.5px]"
              >
                Get Maternity Plan
              </EspressoShimmerButton>
            </div>
          </div>

          {/* Card 3: Airy newborn sleep card with dark price & frosted bottom feature card */}
          <div className="reveal-up group relative flex min-h-[470px] flex-col justify-between overflow-hidden rounded-[28px] border border-[#F1E4E8] bg-[#FAF4F6] p-5 shadow-[0_24px_60px_-22px_rgba(35,17,18,0.12)]">
            <img
              src="/images/stock/newborn-blue-knit.jpg"
              alt="Peaceful sleeping newborn baby in soft knit beanie"
              className="absolute inset-0 h-full w-full object-cover object-[50%_26%] transition-transform duration-700 ease-out group-hover:scale-105"
            />
            <div
              aria-hidden="true"
              className="absolute inset-0 bg-gradient-to-b from-white/90 via-white/30 to-transparent"
            />

            <div className="relative z-10 px-1 pt-1">
              <div className="flex items-center justify-between">
                <span className="text-[13px] font-medium text-[#231112]">
                  Newborn Heirloom
                </span>
                <span className="rounded-full bg-white/90 px-3 py-1 text-[10.5px] font-medium text-[#5A494B] border border-[#ECE0E4] shadow-xs">
                  3 hours
                </span>
              </div>
              <div className="mt-2 text-[36px] font-semibold tracking-[-0.03em] text-[#231112]">
                $699
              </div>
            </div>

            <div className="relative z-10 mt-auto rounded-[22px] glass-card p-4">
              <ul className="space-y-2 text-[11.5px] text-[#4A3A3C]">
                {[
                  'Everything in Maternity Glow',
                  '45 retouched newborn & family frames',
                  'Organic cashmere wraps & props',
                  'Archival linen photo album (20p)',
                  'Unhurried feeding & cuddle breaks',
                ].map((feature) => (
                  <li key={feature} className="flex items-center gap-2">
                    <span className="flex h-3.5 w-3.5 shrink-0 items-center justify-center rounded-full bg-[#F7DCE4] text-[#B85B75]">
                      <Check className="h-2.5 w-2.5 stroke-[2.5]" />
                    </span>
                    <span>{feature}</span>
                  </li>
                ))}
              </ul>

              <EspressoShimmerButton
                onClick={() => onSelectPackage('newborn')}
                className="mt-4 w-full py-2.5 text-[12.5px]"
              >
                Get Newborn Plan
              </EspressoShimmerButton>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
