import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Calendar, Sparkles } from 'lucide-react';
import { EspressoShimmerButton, SoftGlassButton, cn } from './ui/Buttons';

interface MilestonesSectionProps {
  onBookStage: (packageId: string) => void;
}

interface MilestoneStage {
  id: string;
  step: string;
  title: string;
  ageRange: string;
  route: string;
  packageId: string;
  badge: string;
  headline: string;
  suggestion: string;
  handwrittenNote: string;
  primaryImage: string;
  secondaryImage: string;
  glowColor: string;
  ctaLabel: string;
}

const MILESTONES: MilestoneStage[] = [
  {
    id: 'maternity',
    step: '01',
    title: 'Maternity',
    ageRange: 'Before the baby comes',
    route: '/maternity-photoshoot',
    packageId: 'maternity',
    badge: 'Weeks 28 – 34 · Sreemantham',
    headline: 'Celebrate the glow before you meet',
    suggestion:
      'We style you in 40+ complimentary blush and silk gowns under golden window light, or document your traditional Sreemantham floral blessings with family.',
    handwrittenNote: 'Waiting for you ♡',
    primaryImage: '/images/maternity-bump.jpg',
    secondaryImage: '/images/stock/sreemantham-saree.jpg',
    glowColor: 'rgba(229, 168, 184, 0.36)',
    ctaLabel: 'Explore Maternity',
  },
  {
    id: 'newborn',
    step: '02',
    title: 'Newborn',
    ageRange: '6 to 60 days old',
    route: '/newborn-photoshoot',
    packageId: 'newborn',
    badge: 'Ideal Window: Days 5 – 15',
    headline: 'Unhurried portraits in our 26°C sanctuary',
    suggestion:
      'Baby stays cozy in hand-knitted organic oatmeal and blush wraps with unhurried feeding lounges, macro finger details, and tender parent cradles.',
    handwrittenNote: 'Tiny fingers & toes',
    primaryImage: '/images/hero-newborn.jpg',
    secondaryImage: '/images/stock/newborn-blush-wrap.jpg',
    glowColor: 'rgba(235, 198, 182, 0.4)',
    ctaLabel: 'Explore Newborn',
  },
  {
    id: 'infant',
    step: '03',
    title: 'Infant',
    ageRange: '4 to 10 months',
    route: '/newborn-photoshoot/annaprasana',
    packageId: 'newborn',
    badge: 'Tummy Time · Sitter · Annaprasana',
    headline: 'Big gummy smiles & sacred Annaprasana',
    suggestion:
      'Once baby pushes up or sits proudly, we capture bright curious eyes, cozy knit portraits, and your joyful 6th-month Annaprasana feeding ceremony.',
    handwrittenNote: 'First big smiles!',
    primaryImage: '/images/stock/infant-yellow-knit.jpg',
    secondaryImage: '/images/stock/indian-mom-baby.jpg',
    glowColor: 'rgba(241, 210, 152, 0.34)',
    ctaLabel: 'Explore Annaprasana',
  },
  {
    id: 'pre-birthday',
    step: '04',
    title: 'Pre-birthday',
    ageRange: 'Before the first birthday',
    route: '/pre-birthday-photoshoot',
    packageId: 'mini',
    badge: '10 – 11.5 Months · Boy & Girl Sets',
    headline: 'Playful storybook sets ahead of turning one',
    suggestion:
      'Choose custom woodland balloon backdrops for baby boys or floral tulle arches for baby girls—delivered early for your birthday invitations and welcome boards.',
    handwrittenNote: 'Almost turning one!',
    primaryImage: '/images/stock/baby-boy-balloons.jpg',
    secondaryImage: '/images/stock/baby-girl-floral.jpg',
    glowColor: 'rgba(173, 207, 224, 0.36)',
    ctaLabel: 'Explore Pre-Birthday',
  },
  {
    id: 'toddlers',
    step: '05',
    title: 'Toddlers',
    ageRange: '15 months and older',
    route: '/birthday-shoots',
    packageId: 'newborn',
    badge: '1st Birthday & Family Milestones',
    headline: 'Joyful movement, laughter & annual keepsakes',
    suggestion:
      'From energetic studio milestone portraits to full birthday party coverage, we capture every candle wish, curious step, and family hug naturally.',
    handwrittenNote: 'Growing so fast ♡',
    primaryImage: '/images/stock/baby-girl-pink-bow.jpg',
    secondaryImage: '/images/stock/baby-boy-suspenders.jpg',
    glowColor: 'rgba(224, 178, 198, 0.36)',
    ctaLabel: 'Explore Birthday Shoots',
  },
];

export const MilestonesSection: React.FC<MilestonesSectionProps> = ({
  onBookStage,
}) => {
  const [activeIndex, setActiveIndex] = useState(1); // Default highlight on Newborn (or let user hover/tap any stage)
  const active = MILESTONES[activeIndex];

  return (
    <section
      aria-label="Baby & Family Milestones"
      className="relative overflow-hidden bg-[#EFE3E0] py-20 sm:py-28 text-[#231112]"
    >
      {/* Dynamic Ambient Radial Glow shifting smoothly per active stage */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute right-[-8%] top-[18%] h-[420px] w-[420px] rounded-full blur-[110px] transition-colors duration-700"
        style={{ backgroundColor: active.glowColor }}
      />

      <div className="relative z-10 mx-auto max-w-[1140px] px-5 sm:px-8">
        {/* Top Editorial Header (matches screenshot typography & hierarchy) */}
        <div className="reveal-up max-w-[540px]">
          <p className="text-[11px] font-medium uppercase tracking-[0.22em] text-[#6F5C5A]">
            Milestones
          </p>
          <h2 className="mt-3 font-serif text-[34px] sm:text-[48px] font-normal leading-[1.08] tracking-[-0.02em] text-[#2B201F]">
            Come back at every stage.
          </h2>
          <p className="mt-4 text-[14.5px] sm:text-[15.5px] leading-[1.6] text-[#4E3F3D]">
            Many families return as their baby grows. Tell us where you are, and we&apos;ll
            suggest the sessions that suit your family.
          </p>
        </div>

        {/* Interactive 5-Stage Horizontal Selector Track */}
        <div className="mt-12 grid grid-cols-2 gap-x-5 gap-y-6 sm:grid-cols-3 lg:grid-cols-5 lg:gap-7">
          {MILESTONES.map((stage, idx) => {
            const isSelected = idx === activeIndex;
            return (
              <button
                key={stage.id}
                type="button"
                onMouseEnter={() => setActiveIndex(idx)}
                onClick={() => setActiveIndex(idx)}
                className="group relative flex flex-col items-start text-left focus:outline-none cursor-pointer"
              >
                {/* Top animated rule line matching reference screenshot */}
                <div className="relative mb-4 h-[2px] w-full overflow-hidden rounded-full bg-[#C8AFAC]/60">
                  <span
                    className={cn(
                      'absolute inset-y-0 left-0 rounded-full bg-[#8D4E5B] transition-all duration-500 ease-out',
                      isSelected ? 'w-full opacity-100' : 'w-0 opacity-0 group-hover:w-1/2 group-hover:opacity-60'
                    )}
                  />
                </div>

                <div className="flex items-center gap-2">
                  <span
                    className={cn(
                      'font-serif text-[22px] sm:text-[25px] leading-tight transition-colors duration-300',
                      isSelected ? 'text-[#231112]' : 'text-[#544341] group-hover:text-[#231112]'
                    )}
                  >
                    {stage.title}
                  </span>
                  <span
                    className={cn(
                      'rounded-full px-1.5 py-0.5 text-[9.5px] font-semibold tracking-wider transition-all duration-300',
                      isSelected
                        ? 'bg-[#231112] text-white'
                        : 'bg-black/[0.06] text-[#6E5C5A]'
                    )}
                  >
                    {stage.step}
                  </span>
                </div>

                <span
                  className={cn(
                    'mt-1 text-[13px] transition-colors duration-300',
                    isSelected ? 'font-medium text-[#231112]' : 'text-[#5D4C4A]'
                  )}
                >
                  {stage.ageRange}
                </span>
              </button>
            );
          })}
        </div>

        {/* Creative Interactive Stage Preview Card */}
        <div className="reveal-up mt-10 sm:mt-12 grid grid-cols-1 items-center gap-8 rounded-[30px] border border-white/75 bg-white/60 p-5 sm:p-8 backdrop-blur-xl shadow-[0_24px_60px_-22px_rgba(74,40,46,0.16)] lg:grid-cols-12 lg:gap-10">
          {/* Left: Overlapping Dual Polaroid Showcase */}
          <div className="relative flex items-center justify-center py-2 lg:col-span-5">
            <div className="relative h-[270px] sm:h-[310px] w-full max-w-[360px]">
              {/* Back Tilted Secondary Polaroid */}
              <div className="absolute right-1 top-3 h-[215px] w-[170px] sm:h-[245px] sm:w-[195px] rotate-[6deg] overflow-hidden rounded-[20px] border-4 border-white bg-white shadow-[0_18px_40px_-14px_rgba(35,17,18,0.22)] transition-all duration-500">
                <img
                  key={active.secondaryImage}
                  src={active.secondaryImage}
                  alt=""
                  className="h-full w-full object-cover object-[50%_20%]"
                />
              </div>

              {/* Front Primary Polaroid */}
              <div className="relative z-10 h-[235px] w-[190px] sm:h-[270px] sm:w-[220px] -rotate-[3deg] overflow-hidden rounded-[22px] border-[5px] border-white bg-white shadow-[0_24px_50px_-14px_rgba(35,17,18,0.28)] transition-all duration-500">
                <img
                  key={active.primaryImage}
                  src={active.primaryImage}
                  alt={active.title}
                  className="h-[84%] w-full rounded-[15px] object-cover object-[50%_20%]"
                />
                <div className="flex h-[16%] items-center justify-center px-2">
                  <span
                    className="text-[19px] text-[#3B2A2C]"
                    style={{ fontFamily: 'var(--font-script)' }}
                  >
                    {active.handwrittenNote}
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* Right: Tailored Session Recommendation & Direct Actions */}
          <div className="lg:col-span-7">
            <div className="inline-flex items-center gap-1.5 rounded-full bg-[#FCEAF0] px-3.5 py-1 text-[11px] font-semibold uppercase tracking-[0.14em] text-[#9E5268]">
              <Sparkles className="h-3 w-3" />
              {active.badge}
            </div>

            <h3 className="mt-3.5 font-serif text-[26px] sm:text-[34px] font-normal leading-[1.14] text-[#231112]">
              {active.headline}
            </h3>

            <p className="mt-3 max-w-[540px] text-[14px] sm:text-[15px] leading-[1.68] text-[#5D4C4E]">
              {active.suggestion}
            </p>

            <div className="mt-6 flex flex-wrap items-center gap-3">
              <Link to={active.route}>
                <EspressoShimmerButton>
                  <span>{active.ctaLabel}</span>
                  <ArrowRight className="h-3.5 w-3.5" />
                </EspressoShimmerButton>
              </Link>

              <SoftGlassButton onClick={() => onBookStage(active.packageId)}>
                <Calendar className="h-3.5 w-3.5 text-[#9E5268]" />
                <span>Book {active.title}</span>
              </SoftGlassButton>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
