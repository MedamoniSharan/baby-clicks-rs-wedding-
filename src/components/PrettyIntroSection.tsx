import React from 'react';
import { EspressoShimmerButton, SoftGlassButton } from './ui/Buttons';

interface PrettyIntroSectionProps {
  onBookConsult: () => void;
  onExploreGallery: () => void;
}

export const PrettyIntroSection: React.FC<PrettyIntroSectionProps> = ({
  onBookConsult,
  onExploreGallery,
}) => {
  return (
    <section className="relative bg-white text-[#605E5E]">
      <div className="reveal-up mx-auto max-w-[980px] px-5 pt-14 pb-12 text-center sm:pt-16 sm:pb-16">
        <h1 className="font-serif text-[22px] font-bold uppercase tracking-[0.05em] text-[#605E5E] sm:text-[36px]">
          Baby Clicks Photography
        </h1>

        {/* Centered 42px × 3px horizontal rule */}
        <div
          aria-hidden="true"
          className="mx-auto mt-4 mb-5 h-[3px] w-[42px] bg-[#A0A09F] sm:mt-5 sm:mb-6"
        />

        <p className="mx-auto max-w-[637px] font-serif text-[16px] italic leading-[1.6] text-[#605E5E]">
          Fleeting Moments to Frozen Frames
        </p>

        <p className="mx-auto mt-3 max-w-[637px] text-[14px] font-light leading-[1.65] text-[#605E5E] sm:mt-4 sm:text-[16px]">
          Baby Clicks Studio is a belly-to-baby photography studio specialising in capturing all the
          brand new moments of parenthood and childhood. Every session is crafted in a creative
          manner to bring out the uniqueness of a concept.
        </p>

        <div className="mt-7 flex flex-wrap items-center justify-center gap-3">
          <EspressoShimmerButton onClick={onBookConsult}>
            Book Free Consult
          </EspressoShimmerButton>
          <SoftGlassButton onClick={onExploreGallery}>
            Explore Galleries
          </SoftGlassButton>
        </div>
      </div>

      {/* Full-bleed Torn-Paper SVG Divider transitioning seamlessly into Band 1 (#ECD9D9) */}
      <div aria-hidden="true" className="relative w-full overflow-hidden leading-none">
        <svg
          viewBox="0 0 1200 50"
          preserveAspectRatio="none"
          className="block h-[36px] w-full sm:h-[50px]"
        >
          <path
            d="M0,26 L22,18 L45,29 L70,15 L98,27 L125,19 L152,31 L180,16 L210,25 L238,14 L268,28 L298,17 L330,30 L360,15 L392,26 L422,18 L452,31 L484,14 L516,27 L548,19 L580,29 L610,15 L642,26 L674,17 L706,30 L738,16 L770,27 L802,14 L835,28 L868,18 L900,31 L932,15 L965,26 L998,17 L1030,29 L1062,15 L1095,27 L1128,18 L1160,30 L1185,19 L1200,24 L1200,50 L0,50 Z"
            fill="#ECD9D9"
          />
        </svg>
      </div>
    </section>
  );
};
