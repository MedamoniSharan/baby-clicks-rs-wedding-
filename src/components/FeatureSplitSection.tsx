import React from 'react';
import { Heart } from 'lucide-react';

export const FeatureSplitSection: React.FC = () => {
  return (
    <section id="features" className="relative py-20 sm:py-28">
      <div className="mx-auto grid max-w-[1040px] grid-cols-1 items-center gap-12 px-5 sm:px-8 lg:grid-cols-12 lg:gap-14">
        {/* Left Editorial Text */}
        <div className="reveal-up lg:col-span-5">
          <p className="text-[10.5px] font-semibold uppercase tracking-[0.2em] text-[#9A898B]">
            For Every Stage
          </p>
          <h2 className="mt-3 text-[34px] sm:text-[42px] font-semibold leading-[1.06] tracking-[-0.032em] text-[#231112]">
            Memories, warmth,
            <br />
            and artistry <span className="text-[#9A898B]">all</span>
            <br />
            <span className="text-[#231112]">in one </span>
            <span className="text-[#9A898B]">studio</span>
          </h2>

          <div className="mt-5 space-y-3.5 text-[13.5px] leading-[1.68] text-[#786769] max-w-[390px]">
            <p>
              Capture meaningful moments, celebrate glowing motherhood, and preserve every early
              milestone in one calm, unhurried studio sanctuary.
            </p>
            <p>
              From draped silk maternity silhouettes to sleepy newborn portraits and archival linen
              albums, Baby Clicks Studio keeps your family relaxed while crafting museum-quality
              heirlooms.
            </p>
          </div>
        </div>

        {/* Right Stacked Blush Memory Frame */}
        <div className="lg:col-span-7">
          <div className="reveal-up relative mx-auto max-w-[490px] overflow-hidden rounded-[32px] bg-gradient-to-br from-[#FBEBF0] via-[#F2CBD6] to-[#E5ACBC] p-6 sm:p-9 shadow-[0_24px_60px_-20px_rgba(168,94,116,0.28)]">
            {/* Ambient subtle petal highlight */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -right-12 -top-12 h-56 w-56 rounded-full bg-white/40 blur-3xl"
            />

            {/* Stacked background memory cards (Parallax depth) */}
            <div
              data-parallax="0.06"
              aria-hidden="true"
              className="mx-auto -mb-3 h-10 w-[82%] rounded-t-[20px] bg-white/45 backdrop-blur-sm border border-white/60 shadow-sm sm:-mb-5 sm:h-12"
            />
            <div
              data-parallax="0.03"
              aria-hidden="true"
              className="mx-auto -mb-2 h-10 w-[90%] rounded-t-[22px] bg-white/75 backdrop-blur-md border border-white/80 px-4 pt-2.5 shadow-sm sm:-mb-4 sm:h-12"
            >
              <div className="flex items-center gap-2 opacity-60">
                <span className="h-5 w-5 rounded-full bg-[#E8A4B8]" />
                <span className="text-[10px] font-medium text-[#5A494B]">
                  Susanna Levitz · Newborn Day 6
                </span>
              </div>
            </div>

            {/* Front Active Photo Journal Card */}
            <div className="relative z-10 rounded-[24px] bg-white p-4 sm:p-5 shadow-[0_20px_48px_-14px_rgba(68,25,36,0.22)]">
              <div className="flex items-center justify-between gap-3">
                <div className="flex items-center gap-2.5">
                  <img
                    src="/images/maternity-bump.jpg"
                    alt="Sarah Frogsters"
                    className="h-8 w-8 rounded-full object-cover ring-2 ring-[#FCE8EE]"
                  />
                  <div>
                    <p className="text-[12px] font-semibold text-[#231112]">
                      Sarah Frogsters
                    </p>
                    <p className="text-[10px] text-[#9A898B]">April 16 · 11:45 AM</p>
                  </div>
                </div>

                {/* Overlapping family share avatars */}
                <div className="flex items-center -space-x-1.5">
                  <span className="h-6 w-6 rounded-full border-2 border-white bg-[#F3C5D1] flex items-center justify-center text-[9px] font-semibold text-[#5E2837]">
                    EL
                  </span>
                  <span className="h-6 w-6 rounded-full border-2 border-white bg-[#E3D1D6] flex items-center justify-center text-[9px] font-semibold text-[#231112]">
                    MK
                  </span>
                  <span className="flex h-6 items-center justify-center rounded-full border-2 border-white bg-[#FCEEF2] px-1.5 text-[9px] font-semibold text-[#A5586E]">
                    +32
                  </span>
                </div>
              </div>

              <p className="mt-3 text-[12px] leading-[1.5] text-[#4E3D3F]">
                Getting closer every day. Tried the blush silk maternity gown at Baby Clicks
                today... it suddenly feels very real{' '}
                <Heart className="inline h-3 w-3 fill-[#DF7C98] text-[#DF7C98]" />
              </p>

              {/* Framed Portrait */}
              <div className="relative mt-3.5 overflow-hidden rounded-[18px] bg-[#FAF0F3]">
                <img
                  src="/images/maternity-bump.jpg"
                  alt="Expectant mother in flowing blush silk maternity gown"
                  className="aspect-[4/3.6] w-full object-cover object-center transition-transform duration-700 hover:scale-[1.03]"
                />
                {/* Handwritten signature note matching reference */}
                <span
                  className="pointer-events-none absolute right-4 top-3 -rotate-6 text-[25px] sm:text-[28px] font-medium text-[#231112]/80 drop-shadow-[0_1px_4px_rgba(255,255,255,0.8)]"
                  style={{ fontFamily: 'var(--font-script)' }}
                >
                  With love, Sarah ♡
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
