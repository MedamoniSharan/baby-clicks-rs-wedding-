import React from 'react';
import { TiltedGridHero, TiltedGridImage } from '@/components/ui/tilted-grid-hero';
import { SoftGlassButton } from '@/components/ui/Buttons';

interface TiltedShowcaseSectionProps {
  onOpenGallery: () => void;
}

const STUDIO_REEL_IMAGES: TiltedGridImage[] = [
  {
    src: '/images/hero-newborn.jpg',
    alt: 'Tender hands cradling a sleeping newborn wrapped in cream knitwear',
  },
  {
    src: '/images/maternity-bump.jpg',
    alt: 'Expectant mother in flowing blush silk maternity gown',
  },
  {
    src: '/images/stock/sreemantham-saree.jpg',
    alt: 'Sreemantham ceremony portrait in ornate silk saree',
  },
  {
    src: '/images/stock/newborn-blush-wrap.jpg',
    alt: 'Sleeping newborn wrapped in soft blush-cream knitwear',
  },
  {
    src: '/images/stock/baby-girl-floral.jpg',
    alt: 'Smiling baby girl in floral tulle dress with pastel balloons',
  },
  {
    src: '/images/stock/baby-boy-balloons.jpg',
    alt: 'Toddler boy pre-birthday portrait with pastel blue balloons',
  },
  {
    src: '/images/stock/indian-mom-baby.jpg',
    alt: 'Mother holding child in traditional festive attire',
  },
  {
    src: '/images/stock/infant-yellow-knit.jpg',
    alt: 'Smiling 6-month-old infant portrait for Annaprasana milestone',
  },
  {
    src: '/images/stock/maternity-blue-gown.jpg',
    alt: 'Expectant mother in royal blue maternity gown in golden light',
  },
  {
    src: '/images/stock/baby-boy-suspenders.jpg',
    alt: 'Toddler boy in suspenders holding colorful balloons',
  },
  {
    src: '/images/stock/newborn-blue-knit.jpg',
    alt: 'Peacefully sleeping newborn in soft blue knit beanie',
  },
  {
    src: '/images/stock/baby-girl-pink-bow.jpg',
    alt: 'Happy baby girl celebrating first birthday in pink tulle dress and bow',
  },
];

export const TiltedShowcaseSection: React.FC<TiltedShowcaseSectionProps> = ({
  onOpenGallery,
}) => {
  return (
    <section className="relative py-12 sm:py-16 bg-white">
      <div className="mx-auto w-full max-w-[1440px]">
        <TiltedGridHero
          images={STUDIO_REEL_IMAGES}
          speed={4.2}
          tileHeight={30}
          aspectRatio={4 / 3}
          gap={7}
          axis={51}
          curve={78}
          fade={14}
          className="h-[500px] sm:h-[580px] w-full bg-white"
        >
          <div className="absolute inset-0 z-10 flex flex-col items-center justify-between py-7 sm:py-11 text-center">
            <div className="px-6">
              <p className="text-[10.5px] font-semibold uppercase tracking-[0.2em] text-[#9A898B]">
                Curated Studio Reel
              </p>
              <h2 className="mt-2 text-balance text-[26px] sm:text-[42px] font-semibold leading-[1.08] tracking-[-0.032em] text-[#231112]">
                Every precious frame,{' '}
                <span className="text-[#9A898B]">brought into focus.</span>
              </h2>
            </div>

            <div className="flex flex-col items-center gap-2.5 px-6">
              <p className="max-w-md text-balance text-[12.5px] sm:text-[13px] leading-relaxed text-[#7D6C6E]">
                Portraits glide in from one edge, flatten smoothly at the center, and fade softly
                around the other.
              </p>
              <SoftGlassButton onClick={onOpenGallery} className="py-2 text-[12.5px]">
                View Full Gallery
              </SoftGlassButton>
            </div>
          </div>
        </TiltedGridHero>
      </div>
    </section>
  );
};
