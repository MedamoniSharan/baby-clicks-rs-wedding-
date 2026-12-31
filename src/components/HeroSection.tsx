import React from 'react';
import { Calendar, Check, Sparkles } from 'lucide-react';
import { EspressoShimmerButton, SoftGlassButton } from './ui/Buttons';

interface HeroSectionProps {
  onBookConsult: () => void;
  onExploreGallery: () => void;
}

export const HeroSection: React.FC<HeroSectionProps> = ({
  onBookConsult,
  onExploreGallery,
}) => {
  return (
    <section id="home" className="relative pt-32 sm:pt-36 overflow-hidden">
      {/* Centered Hero Copy */}
      <div className="relative z-20 mx-auto max-w-[820px] px-5 text-center">
        <h1 className="hero-stagger text-[32px] sm:text-[52px] md:text-[56px] font-semibold leading-[1.08] tracking-[-0.035em] text-[#231112]">
          Newborn memories <span className="text-[#9A898B]">&amp; light,</span>
          <br />
          captured <span className="text-[#9A898B]">by Baby Clicks</span>
        </h1>

        <div className="hero-stagger mt-6 flex flex-wrap items-center justify-center gap-3">
          <EspressoShimmerButton onClick={onBookConsult}>
            Book Free Consult
          </EspressoShimmerButton>
          <SoftGlassButton onClick={onExploreGallery}>
            Explore Galleries
          </SoftGlassButton>
        </div>
      </div>

      {/* Atmospheric Blush-Pink Parallax Canvas */}
      <div className="relative mt-5 sm:mt-8 h-[330px] sm:h-[570px] md:h-[620px] w-full overflow-hidden blush-edge-fade">
        {/* Ambient Rose Radial Clouds (Deep Background Parallax Layer) */}
        <div
          data-parallax="0.18"
          aria-hidden="true"
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              'radial-gradient(65% 70% at 50% 52%, rgba(236, 174, 192, 0.72) 0%, rgba(246, 206, 217, 0.55) 45%, rgba(255, 255, 255, 0) 80%)',
          }}
        />
        <div
          data-parallax="-0.14"
          aria-hidden="true"
          className="pointer-events-none absolute -left-24 top-12 h-80 w-80 rounded-full bg-[#E89FB4]/45 blur-[80px]"
        />
        <div
          data-parallax="0.22"
          aria-hidden="true"
          className="pointer-events-none absolute -right-24 bottom-10 h-96 w-96 rounded-full bg-[#ECA9BC]/50 blur-[90px]"
        />

        {/* Central Hero Newborn Photograph (Midground Parallax Layer) */}
        <div
          data-parallax="-0.08"
          className="hero-photo-reveal relative mx-auto flex h-full max-w-[1040px] items-center justify-center px-4"
        >
          <div className="relative h-[290px] sm:h-[500px] md:h-[540px] w-full max-w-[820px] overflow-hidden rounded-[28px] sm:rounded-[40px]">
            <img
              src="/images/hero-newborn.jpg"
              alt="Tender hands cradling a sleeping newborn baby wrapped in cream knitwear"
              className="h-full w-full object-cover object-center scale-[1.03]"
            />
            {/* Soft perimeter blend into blush atmosphere */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0"
              style={{
                background:
                  'radial-gradient(ellipse at center, transparent 48%, rgba(246, 210, 220, 0.65) 85%, rgba(252, 236, 240, 0.96) 100%)',
              }}
            />
          </div>
        </div>

        {/* Floating UI Glass Cards Container (Tablet/Desktop overlay so mobile photo stays unobstructed) */}
        <div className="pointer-events-none hidden sm:block absolute inset-0 mx-auto max-w-[1080px] px-4 sm:px-8">
          {/* Top-Left Soft Blurred Background Card */}
          <div
            data-parallax="-0.22"
            className="hero-float hidden md:block absolute left-10 top-14 w-[180px] rounded-2xl glass-card-soft p-3 opacity-80 blur-[0.4px]"
          >
            <div className="flex items-center gap-2">
              <span className="h-6 w-6 rounded-full bg-[#E8A4B8]/60 flex items-center justify-center text-[10px] font-semibold text-[#692B3D]">
                SM
              </span>
              <div>
                <p className="text-[10px] font-semibold text-[#231112]">Sophia Miller</p>
                <p className="text-[8.5px] text-[#7D6C6E]">Newborn · Day 5</p>
              </div>
            </div>
            <p className="mt-2 text-[9.5px] leading-snug text-[#5A494B]">
              Warm wraps &amp; soft light ready for your 10 AM arrival.
            </p>
          </div>

          {/* Bottom-Left Sharp Checklist Glass Card */}
          <div
            data-parallax="0.16"
            className="hero-float pointer-events-auto absolute left-3 sm:left-10 md:left-16 bottom-12 sm:bottom-20 w-[195px] sm:w-[232px] rounded-[22px] glass-card p-4 sm:p-5 transition-transform duration-500 hover:-translate-y-1"
          >
            <div className="flex items-center justify-between">
              <span className="text-[9px] font-semibold uppercase tracking-[0.14em] text-[#A27481]">
                Prepared by Baby Clicks
              </span>
              <span className="flex h-5 w-5 items-center justify-center rounded-full bg-[#FCE6EC] text-[#B85B75]">
                <Sparkles className="h-2.5 w-2.5" />
              </span>
            </div>
            <p className="mt-1.5 text-[15px] font-semibold tracking-tight text-[#231112]">
              Session checklist
            </p>
            <ul className="mt-3 space-y-2 text-[11.5px] text-[#4E3E40]">
              <li className="flex items-center gap-2">
                <span className="flex h-4 w-4 shrink-0 items-center justify-center rounded-[5px] bg-[#E89EB2] text-white">
                  <Check className="h-2.5 w-2.5 stroke-[3]" />
                </span>
                <span>Warm 26°C studio air</span>
              </li>
              <li className="flex items-center gap-2">
                <span className="flex h-4 w-4 shrink-0 items-center justify-center rounded-[5px] bg-[#E89EB2] text-white">
                  <Check className="h-2.5 w-2.5 stroke-[3]" />
                </span>
                <span>Organic knit swaddles</span>
              </li>
              <li className="flex items-center gap-2 opacity-80">
                <span className="flex h-4 w-4 shrink-0 items-center justify-center rounded-[5px] bg-[#E89EB2]/80 text-white">
                  <Check className="h-2.5 w-2.5 stroke-[3]" />
                </span>
                <span>Private feeding lounge</span>
              </li>
            </ul>
          </div>

          {/* Mid-Right Client Message Glass Card */}
          <div
            data-parallax="0.14"
            className="hero-float hidden sm:flex absolute right-14 md:right-40 top-[46%] items-center gap-2.5 rounded-2xl glass-card px-3.5 py-2.5 max-w-[210px]"
          >
            <img
              src="/images/maternity-bump.jpg"
              alt="Client Mia Carter"
              className="h-7 w-7 rounded-full object-cover ring-2 ring-white"
            />
            <div className="min-w-0">
              <div className="flex items-center gap-1.5">
                <p className="truncate text-[10.5px] font-semibold text-[#231112]">
                  Mia Carter
                </p>
                <span className="text-[8.5px] text-[#9A898B]">2:15 PM</span>
              </div>
              <p className="truncate text-[9.5px] text-[#6B5A5C]">
                &ldquo;She slept peacefully the whole time!&rdquo;
              </p>
            </div>
          </div>

          {/* Top-Right Studio Stats Glass Card */}
          <div
            data-parallax="-0.18"
            className="hero-float pointer-events-auto absolute right-3 sm:right-10 md:right-14 top-10 sm:top-16 w-[168px] sm:w-[198px] rounded-[22px] glass-card p-3.5 sm:p-4 transition-transform duration-500 hover:-translate-y-1"
          >
            <div className="flex items-center justify-between">
              <span className="text-[11.5px] font-semibold text-[#231112]">
                Baby this session
              </span>
              <Calendar className="h-3.5 w-3.5 text-[#988789]" />
            </div>

            <div className="mt-3 space-y-2.5">
              <div className="flex items-baseline justify-between border-b border-[#231112]/[0.06] pb-2">
                <span className="text-[9px] font-medium uppercase tracking-[0.1em] text-[#9A898B]">
                  Window
                </span>
                <span className="text-[18px] font-semibold tracking-tight text-[#231112]">
                  8 <span className="text-[11px] font-normal text-[#7D6C6E]">days</span>
                </span>
              </div>
              <div className="flex items-baseline justify-between">
                <span className="text-[9px] font-medium uppercase tracking-[0.1em] text-[#9A898B]">
                  Portraits
                </span>
                <span className="text-[18px] font-semibold tracking-tight text-[#231112]">
                  45 <span className="text-[11px] font-normal text-[#7D6C6E]">frames</span>
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Mobile Bento Strip for Hero Glass Cards (keeps mobile portrait 100% clear) */}
      <div className="relative z-20 mx-auto -mt-4 grid max-w-[540px] grid-cols-2 gap-3 px-4 sm:hidden">
        <div className="rounded-[20px] glass-card p-3.5">
          <div className="flex items-center justify-between">
            <span className="text-[8.5px] font-semibold uppercase tracking-[0.12em] text-[#A27481]">
              Prepared
            </span>
            <Sparkles className="h-3 w-3 text-[#B85B75]" />
          </div>
          <p className="mt-1 text-[13px] font-semibold text-[#231112]">Session checklist</p>
          <ul className="mt-2 space-y-1.5 text-[10.5px] text-[#4E3E40]">
            <li className="flex items-center gap-1.5">
              <span className="flex h-3.5 w-3.5 shrink-0 items-center justify-center rounded-[4px] bg-[#E89EB2] text-white">
                <Check className="h-2 w-2 stroke-[3]" />
              </span>
              <span>Warm 26°C air</span>
            </li>
            <li className="flex items-center gap-1.5">
              <span className="flex h-3.5 w-3.5 shrink-0 items-center justify-center rounded-[4px] bg-[#E89EB2] text-white">
                <Check className="h-2 w-2 stroke-[3]" />
              </span>
              <span>Knit swaddles</span>
            </li>
          </ul>
        </div>

        <div className="rounded-[20px] glass-card p-3.5">
          <div className="flex items-center justify-between">
            <span className="text-[11px] font-semibold text-[#231112]">Session guide</span>
            <Calendar className="h-3 w-3 text-[#988789]" />
          </div>
          <div className="mt-2 space-y-2">
            <div className="flex items-baseline justify-between border-b border-[#231112]/[0.06] pb-1.5">
              <span className="text-[8.5px] uppercase tracking-[0.08em] text-[#9A898B]">Window</span>
              <span className="text-[15px] font-semibold text-[#231112]">
                8 <span className="text-[10px] font-normal text-[#7D6C6E]">days</span>
              </span>
            </div>
            <div className="flex items-baseline justify-between">
              <span className="text-[8.5px] uppercase tracking-[0.08em] text-[#9A898B]">Frames</span>
              <span className="text-[15px] font-semibold text-[#231112]">
                45 <span className="text-[10px] font-normal text-[#7D6C6E]">edited</span>
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
