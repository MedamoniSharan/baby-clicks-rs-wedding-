import React from 'react';
import { Link } from 'react-router-dom';

interface BandItem {
  id: string;
  bgClass: string;
  title: string;
  body: string;
  linkLabel: string;
  linkColor: string;
  to: string;
  imageSrc: string;
  imageAlt: string;
  imagePos?: string;
  reverseOnDesktop?: boolean;
}

const PORTFOLIO_BANDS: BandItem[] = [
  {
    id: 'stork',
    bgClass: 'bg-[#ECD9D9]',
    title: 'The Stork has Arrived',
    body: 'Baby Clicks Studio specialises in newborn photography capturing the tiny fingers, sleepy yawns, and peaceful curls of your baby’s very first days in our warm 26°C sanctuary.',
    linkLabel: 'CLICK HERE TO VIEW THE NEWBORN PORTFOLIO',
    linkColor: 'text-[#876363]',
    to: '/newborn-photoshoot',
    imageSrc: '/images/hero-newborn.jpg',
    imageAlt: 'Sleeping newborn wrapped in cream knitwear nestled in parent hands',
    imagePos: 'object-center',
    reverseOnDesktop: false,
  },
  {
    id: 'bump',
    bgClass: 'bg-white',
    title: 'Bump Memoirs',
    body: 'Motherhood begins long before birth. Our flowing couture silk gowns, Sreemantham ritual coverage, and warm golden window light celebrate every glowing silhouette of pregnancy.',
    linkLabel: 'CLICK HERE TO VIEW THE MATERNITY PORTFOLIO',
    linkColor: 'text-[#BF8484]',
    to: '/maternity-photoshoot',
    imageSrc: '/images/maternity-bump.jpg',
    imageAlt: 'Expectant mother in flowing blush silk maternity gown',
    imagePos: 'object-[50%_22%]',
    reverseOnDesktop: true,
  },
  {
    id: 'beyond',
    bgClass: 'bg-[#F5F5F5]',
    title: 'Baby & Beyond',
    body: 'From 6th-month Annaprasana smiles and playful tummy-time milestones to themed pre-birthday sets for baby boys and girls, we document every joyful chapter as your little one grows.',
    linkLabel: 'CLICK HERE TO VIEW THE KIDS PORTFOLIO',
    linkColor: 'text-[#BF8484]',
    to: '/pre-birthday-photoshoot',
    imageSrc: '/images/stock/infant-yellow-knit.jpg',
    imageAlt: 'Smiling baby portrait in cozy yellow knitwear',
    imagePos: 'object-[50%_20%]',
    reverseOnDesktop: false,
  },
];

export const PrettyPortfolioBands: React.FC = () => {
  return (
    <section aria-label="Studio Portfolio Showcase" className="w-full overflow-hidden">
      {PORTFOLIO_BANDS.map((band) => (
        <div key={band.id} className={`${band.bgClass} py-12 sm:py-14`}>
          <div className="mx-auto grid max-w-[1040px] grid-cols-1 items-center gap-8 px-5 sm:px-8 md:grid-cols-12 md:gap-10">
            {/* Text Column: always first on mobile; alternates left/right on desktop */}
            <div
              className={`reveal-up order-1 flex flex-col items-center text-center md:col-span-6 ${
                band.reverseOnDesktop ? 'md:order-2' : 'md:order-1'
              }`}
            >
              <h2 className="font-serif text-[22px] font-bold tracking-[0.02em] text-[#605E5E] sm:text-[30px]">
                {band.title}
              </h2>

              <p className="mt-4 max-w-[430px] text-[13.5px] font-light leading-[1.6] text-[#605E5E] sm:mt-5 sm:text-[15px]">
                {band.body}
              </p>

              <Link
                to={band.to}
                className={`mt-5 text-[12px] font-normal uppercase tracking-[0.06em] transition-opacity hover:opacity-70 sm:mt-6 sm:text-[14px] ${band.linkColor}`}
              >
                {band.linkLabel}
              </Link>
            </div>

            {/* Framed Photo Column: crisp 5px solid white border + soft drop shadow */}
            <div
              className={`reveal-up order-2 flex justify-center md:col-span-6 ${
                band.reverseOnDesktop ? 'md:order-1' : 'md:order-2'
              }`}
            >
              <Link
                to={band.to}
                className="block w-full max-w-[540px] border-[5px] border-white bg-white shadow-[0_2px_10px_rgba(0,0,0,0.28)] transition-transform duration-500 hover:scale-[1.015]"
              >
                <img
                  src={band.imageSrc}
                  alt={band.imageAlt}
                  loading="lazy"
                  className={`aspect-[3/2] w-full object-cover ${band.imagePos ?? 'object-center'}`}
                />
              </Link>
            </div>
          </div>
        </div>
      ))}
    </section>
  );
};
