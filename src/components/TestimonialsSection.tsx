import React from 'react';

const TESTIMONIALS = [
  {
    quote:
      'My favorite keepsake is the tiny detail shots of his fingers. I know these frames will mean everything years from now.',
    name: 'Olivia Morgans',
    meta: 'Newborn · Day 7',
    avatar: '/images/stock/indian-mom-baby.jpg',
    parallax: '-0.12',
    positionClass: 'md:mx-auto md:max-w-[380px]',
  },
  {
    quote:
      "I never thought I'd treasure maternity portraits this much. The studio was so warm and calm—it made me feel luminous.",
    name: 'Sofia Durtwood',
    meta: 'First-time mom',
    avatar: '/images/stock/sreemantham-saree.jpg',
    parallax: '0.1',
    positionClass: 'md:mr-auto md:max-w-[370px]',
  },
  {
    quote:
      'Our newborn slept soundly the entire morning. Every photo feels like fine art—gentle, unforced, and timelessly soft.',
    name: 'Emma Corbyn',
    meta: 'Maternity · Week 31',
    avatar: '/images/stock/maternity-blue-gown.jpg',
    parallax: '-0.06',
    positionClass: 'md:ml-auto md:max-w-[370px]',
  },
];

export const TestimonialsSection: React.FC = () => {
  return (
    <section className="relative pt-10 pb-0 overflow-hidden">
      {/* Header Row */}
      <div className="mx-auto flex max-w-[1040px] flex-col justify-between gap-6 px-5 sm:px-8 md:flex-row md:items-end">
        <div className="reveal-up">
          <p className="text-[10.5px] font-semibold uppercase tracking-[0.2em] text-[#9A898B]">
            For Every Stage
          </p>
          <h2 className="mt-2.5 text-[30px] sm:text-[38px] font-semibold leading-[1.08] tracking-[-0.032em] text-[#231112]">
            &gt;1,000 families are capturing
            <br />
            their journey with <span className="text-[#9A898B]">Baby Clicks</span>
          </h2>
        </div>

        <div className="reveal-up max-w-[330px]">
          <div className="flex items-center gap-3">
            <div className="flex -space-x-2">
              <img
                src="/images/stock/indian-mom-baby.jpg"
                alt="Parent review"
                className="h-7 w-7 rounded-full border-2 border-white object-cover object-top"
              />
              <img
                src="/images/stock/sreemantham-saree.jpg"
                alt="Parent review"
                className="h-7 w-7 rounded-full border-2 border-white object-cover object-top"
              />
              <img
                src="/images/stock/maternity-blue-gown.jpg"
                alt="Parent review"
                className="h-7 w-7 rounded-full border-2 border-white object-cover object-top"
              />
              <span className="flex h-7 items-center justify-center rounded-full border-2 border-white bg-[#FCE8EE] px-2 text-[10px] font-semibold text-[#A25369]">
                +1,020
              </span>
            </div>
            <span className="text-[12px] font-semibold text-[#231112]">1,023 reviews</span>
          </div>
          <p className="mt-2.5 text-[11.5px] leading-[1.55] text-[#7D6C6E]">
            From quiet newborn mornings to glowing maternity celebrations, Baby Clicks Studio offers
            unhurried sessions tailored to every growing family.
          </p>
        </div>
      </div>

      {/* Atmospheric Blush-Pink Floating Testimonials Canvas */}
      <div className="relative mt-8 pt-12 pb-10 sm:mt-10 sm:py-24 blush-edge-fade overflow-hidden">
        {/* Soft Rose Radial Background */}
        <div
          data-parallax="0.14"
          aria-hidden="true"
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              'radial-gradient(70% 72% at 50% 50%, rgba(235, 174, 192, 0.62) 0%, rgba(246, 206, 217, 0.45) 48%, rgba(255, 255, 255, 0) 82%)',
          }}
        />
        <div
          data-parallax="-0.12"
          aria-hidden="true"
          className="pointer-events-none absolute left-10 top-16 h-64 w-64 rounded-full bg-[#E89EB3]/40 blur-[70px]"
        />
        <div
          data-parallax="0.15"
          aria-hidden="true"
          className="pointer-events-none absolute right-10 bottom-12 h-72 w-72 rounded-full bg-[#EDA8BC]/45 blur-[80px]"
        />

        {/* Delicate floating petals matching reference */}
        <span
          aria-hidden="true"
          className="animate-petal pointer-events-none absolute left-[18%] top-[24%] h-3 w-5 rounded-full bg-white/55 blur-[0.5px]"
        />
        <span
          aria-hidden="true"
          className="animate-petal pointer-events-none absolute right-[22%] top-[36%] h-2.5 w-4 rounded-full bg-[#FCE3EA]/80"
          style={{ animationDelay: '1.8s' }}
        />
        <span
          aria-hidden="true"
          className="animate-petal pointer-events-none absolute left-[45%] bottom-[18%] h-3 w-4 rounded-full bg-white/60"
          style={{ animationDelay: '3.2s' }}
        />

        {/* Staggered Quote Bubbles */}
        <div className="relative z-10 mx-auto max-w-[920px] space-y-10 px-5 sm:px-8">
          {/* Bubble 1: Centered Top */}
          <div data-parallax={TESTIMONIALS[0].parallax} className={TESTIMONIALS[0].positionClass}>
            <div className="relative rounded-[22px] glass-card px-6 py-5">
              <p className="text-[12.5px] leading-[1.6] text-[#3B2A2C] text-center">
                {TESTIMONIALS[0].quote}
              </p>
              {/* Speech bubble tail */}
              <span
                aria-hidden="true"
                className="absolute -bottom-2.5 left-1/2 h-4 w-4 -translate-x-1/2 rotate-45 rounded-br-sm bg-white/75 border-r border-b border-white/80"
              />
            </div>
            <div className="mt-4 flex items-center justify-center gap-2.5">
              <img
                src={TESTIMONIALS[0].avatar}
                alt={TESTIMONIALS[0].name}
                className="h-9 w-9 rounded-full object-cover ring-2 ring-white shadow-sm"
              />
              <div>
                <p className="text-[12px] font-semibold text-[#231112]">
                  {TESTIMONIALS[0].name}
                </p>
                <p className="text-[10px] text-[#7D6C6E]">{TESTIMONIALS[0].meta}</p>
              </div>
            </div>
          </div>

          {/* Bubbles 2 & 3: Staggered Left & Right */}
          <div className="grid grid-cols-1 gap-10 md:grid-cols-2 md:gap-12 pt-2">
            {TESTIMONIALS.slice(1).map((item, idx) => (
              <div
                key={item.name}
                data-parallax={item.parallax}
                className={`${item.positionClass} ${idx === 1 ? 'md:mt-10' : ''}`}
              >
                <div className="relative rounded-[22px] glass-card px-6 py-5">
                  <p className="text-[12.5px] leading-[1.6] text-[#3B2A2C]">
                    {item.quote}
                  </p>
                  <span
                    aria-hidden="true"
                    className={`absolute -bottom-2.5 ${
                      idx === 0 ? 'left-10' : 'right-10'
                    } h-4 w-4 rotate-45 rounded-br-sm bg-white/75 border-r border-b border-white/80`}
                  />
                </div>
                <div
                  className={`mt-4 flex items-center gap-2.5 ${
                    idx === 0 ? 'pl-4' : 'justify-end pr-4'
                  }`}
                >
                  {idx === 1 && (
                    <div className="text-right">
                      <p className="text-[12px] font-semibold text-[#231112]">{item.name}</p>
                      <p className="text-[10px] text-[#7D6C6E]">{item.meta}</p>
                    </div>
                  )}
                  <img
                    src={item.avatar}
                    alt={item.name}
                    className="h-9 w-9 rounded-full object-cover ring-2 ring-white shadow-sm"
                  />
                  {idx === 0 && (
                    <div>
                      <p className="text-[12px] font-semibold text-[#231112]">{item.name}</p>
                      <p className="text-[10px] text-[#7D6C6E]">{item.meta}</p>
                    </div>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
