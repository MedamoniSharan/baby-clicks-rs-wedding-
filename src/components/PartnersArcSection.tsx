import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

interface OrbitalBadge {
  id: string;
  label: string;
  /** Percentage X and Y within the 860x260 arc stage */
  left: string;
  top: string;
  /** Animation order: 0 (innermost near pill) -> 3 (outermost) */
  ringOrder: number;
  floatDelay: number;
  renderIcon: () => React.ReactNode;
}

const ORBITAL_BADGES: OrbitalBadge[] = [
  // Left Wing (inner -> outer curving downward)
  {
    id: 'care-loop',
    label: 'Motherhood Care',
    left: '26%',
    top: '21%',
    ringOrder: 0,
    floatDelay: 0.1,
    renderIcon: () => (
      <div className="flex h-7 w-7 items-center justify-center rounded-full bg-[#E15252] text-white shadow-inner">
        <svg viewBox="0 0 24 24" fill="none" className="h-4 w-4" aria-hidden="true">
          <path
            d="M8.5 14.5a2.5 2.5 0 1 1 0-5c1.5 0 2.5 1.3 3.5 2.5 1 1.2 2 2.5 3.5 2.5a2.5 2.5 0 1 0 0-5c-1.5 0-2.5 1.3-3.5 2.5-1 1.2-2 2.5-3.5 2.5Z"
            stroke="currentColor"
            strokeWidth="2.1"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      </div>
    ),
  },
  {
    id: 'studio-optics',
    label: 'Fine-Art Optics',
    left: '18.5%',
    top: '31%',
    ringOrder: 1,
    floatDelay: 0.35,
    renderIcon: () => (
      <div className="flex h-7 w-7 items-center justify-center rounded-full bg-[#29282A] text-white shadow-inner">
        <svg viewBox="0 0 24 24" fill="none" className="h-4 w-4" aria-hidden="true">
          <circle cx="12" cy="13" r="4.5" stroke="currentColor" strokeWidth="1.9" />
          <path d="M9 6.5h6" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" />
        </svg>
      </div>
    ),
  },
  {
    id: 'heart-memory',
    label: 'First Keepsakes',
    left: '11.2%',
    top: '48%',
    ringOrder: 2,
    floatDelay: 0.6,
    renderIcon: () => (
      <div className="flex h-7 w-7 items-center justify-center rounded-full bg-[#FBE2E8]">
        <svg viewBox="0 0 24 24" className="h-4 w-4" aria-hidden="true">
          <defs>
            <linearGradient id="coralHeart" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#F0647F" />
              <stop offset="100%" stopColor="#C8254D" />
            </linearGradient>
          </defs>
          <path
            d="M12 20.4s-7-4.5-9.1-8.5C1.3 8.8 3 5 6.8 5c2 0 3.7 1.1 5.2 2.9C13.5 6.1 15.2 5 17.2 5 21 5 22.7 8.8 21.1 11.9 19 15.9 12 20.4 12 20.4Z"
            fill="url(#coralHeart)"
          />
        </svg>
      </div>
    ),
  },
  {
    id: 'bloom-drop',
    label: 'Newborn Gentle',
    left: '4.5%',
    top: '70%',
    ringOrder: 3,
    floatDelay: 0.85,
    renderIcon: () => (
      <div className="flex h-7 w-7 items-center justify-center rounded-full bg-[#D9167A] text-white shadow-inner">
        <svg viewBox="0 0 24 24" fill="currentColor" className="h-3.5 w-3.5" aria-hidden="true">
          <path d="M12 3.5c2.8 4 5.5 6.8 5.5 10.2a5.5 5.5 0 1 1-11 0C6.5 10.3 9.2 7.5 12 3.5Z" />
        </svg>
      </div>
    ),
  },

  // Right Wing (inner -> outer curving downward)
  {
    id: 'daylight-glow',
    label: 'Natural Daylight',
    left: '74%',
    top: '21%',
    ringOrder: 0,
    floatDelay: 0.2,
    renderIcon: () => (
      <div className="flex h-7 w-7 items-center justify-center rounded-full bg-[#5CA9D6] text-white shadow-inner">
        <svg viewBox="0 0 24 24" fill="none" className="h-4 w-4" aria-hidden="true">
          <circle cx="12" cy="12" r="3.6" fill="currentColor" />
          <path
            d="M12 3.5v2.2M12 18.3v2.2M3.5 12h2.2M18.3 12h2.2M6 6l1.5 1.5M16.5 16.5L18 18M18 6l-1.5 1.5M7.5 16.5L6 18"
            stroke="currentColor"
            strokeWidth="1.8"
            strokeLinecap="round"
          />
        </svg>
      </div>
    ),
  },
  {
    id: 'cashmere-feather',
    label: 'Organic Cashmere',
    left: '81.5%',
    top: '31%',
    ringOrder: 1,
    floatDelay: 0.45,
    renderIcon: () => (
      <div className="flex h-7 w-7 items-center justify-center rounded-full bg-[#FCE9EE] text-[#DF5B78]">
        <svg viewBox="0 0 24 24" fill="currentColor" className="h-4 w-4" aria-hidden="true">
          <path d="M19.2 4.8C13.6 5.2 8.7 8.4 6.6 13.7c-.6 1.5-.9 3.1-.8 4.8 1.8.1 3.5-.3 5-1 4.8-2.2 8-6.9 8.4-12.7Z" />
        </svg>
      </div>
    ),
  },
  {
    id: 'linen-harmony',
    label: 'Heirloom Linen',
    left: '88.8%',
    top: '48%',
    ringOrder: 2,
    floatDelay: 0.7,
    renderIcon: () => (
      <div
        className="flex h-7 w-7 items-center justify-center rounded-full text-white shadow-inner"
        style={{
          background: 'linear-gradient(135deg, #E29B68 0%, #9EB27D 55%, #C57C8C 100%)',
        }}
      >
        <svg viewBox="0 0 24 24" fill="currentColor" className="h-3.5 w-3.5" aria-hidden="true">
          <path d="M12 19s-5.5-3.6-7.2-6.8C3.5 9.8 5 7 7.8 7c1.6 0 3 .9 4.2 2.3C13.2 7.9 14.6 7 16.2 7 19 7 20.5 9.8 19.2 12.2 17.5 15.4 12 19 12 19Z" />
        </svg>
      </div>
    ),
  },
  {
    id: 'warm-smile',
    label: 'Studio Warmth',
    left: '95.5%',
    top: '70%',
    ringOrder: 3,
    floatDelay: 0.95,
    renderIcon: () => (
      <div className="flex h-7 w-7 items-center justify-center rounded-full bg-[#F58524] text-white shadow-inner">
        <svg viewBox="0 0 24 24" fill="none" className="h-4 w-4" aria-hidden="true">
          <path
            d="M8 10.5c.8-.8 1.8-.8 2.6 0M13.4 10.5c.8-.8 1.8-.8 2.6 0M8.5 14.5c1.1 1.4 2.2 2 3.5 2s2.4-.6 3.5-2"
            stroke="currentColor"
            strokeWidth="1.9"
            strokeLinecap="round"
          />
        </svg>
      </div>
    ),
  },
];

export const PartnersArcSection: React.FC = () => {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // 1. Draw the curved orbital SVG track outward on scroll
      const arcPaths = gsap.utils.toArray<SVGPathElement>('.orbital-arc-path');
      arcPaths.forEach((path) => {
        const len = path.getTotalLength();
        gsap.set(path, { strokeDasharray: len, strokeDashoffset: len });
        gsap.to(path, {
          strokeDashoffset: 0,
          duration: 1.35,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 78%',
            once: true,
          },
        });
      });

      // 2. Center frosted pill luminous pop-in
      gsap.from('.orbital-center-pill', {
        scale: 0.88,
        opacity: 0,
        y: 16,
        duration: 0.85,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 80%',
          once: true,
        },
      });

      // 3. Staggered pop-in of the 8 circular badges from inner -> outer along the curve
      gsap.from('.orbital-badge', {
        scale: 0.45,
        opacity: 0,
        y: 18,
        duration: 0.7,
        stagger: {
          each: 0.08,
          from: 'start',
        },
        ease: 'back.out(1.7)',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 76%',
          once: true,
        },
      });

      // 4. Continuous gentle breathing levitation for each badge (out of phase)
      gsap.utils.toArray<HTMLElement>('.orbital-badge-float').forEach((el, idx) => {
        gsap.to(el, {
          y: idx % 2 === 0 ? -6 : 6,
          rotation: idx % 2 === 0 ? 2 : -2,
          duration: 2.8 + (idx % 4) * 0.45,
          repeat: -1,
          yoyo: true,
          ease: 'sine.inOut',
          delay: idx * 0.18,
        });
      });

      // 5. Subtle pulse ring around center pill
      gsap.to('.orbital-pill-glow', {
        scale: 1.07,
        opacity: 0.65,
        duration: 2.6,
        repeat: -1,
        yoyo: true,
        ease: 'sine.inOut',
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      className="relative overflow-hidden py-16 sm:py-24"
    >
      <div className="mx-auto max-w-[960px] px-5 text-center">
        {/* Eyebrow & Two-Tone Heading */}
        <p className="reveal-up text-[10.5px] font-medium uppercase tracking-[0.2em] text-[#9A898B]">
          Partners &amp; Inspiration
        </p>
        <h2 className="reveal-up mt-3 text-[30px] sm:text-[42px] font-semibold leading-[1.08] tracking-[-0.032em] text-[#231112]">
          Trusted by modern <span className="text-[#9A898B]">wellness</span>
          <br />
          &amp; motherhood <span className="text-[#9A898B]">platforms</span>
        </h2>

        {/* Sweeping Curved Orbital Stage (Desktop & Tablet) */}
        <div className="relative mx-auto mt-10 hidden md:block h-[265px] w-full max-w-[860px]">
          {/* Curved Orbital SVG Track + Traveling Pulse Dots */}
          <svg
            viewBox="0 0 860 265"
            fill="none"
            className="pointer-events-none absolute inset-0 h-full w-full"
            aria-hidden="true"
          >
            {/* Left sweeping arc from center to outer-left */}
            <path
              id="leftArc"
              d="M 320 56 Q 150 62 38 186"
              stroke="#EAE2E4"
              strokeWidth="1.25"
              className="orbital-arc-path"
            />
            {/* Right sweeping arc from center to outer-right */}
            <path
              id="rightArc"
              d="M 540 56 Q 710 62 822 186"
              stroke="#EAE2E4"
              strokeWidth="1.25"
              className="orbital-arc-path"
            />

            {/* Soft luminous pink pulses gliding smoothly along the curves */}
            <circle r="3" fill="#E69AB0" opacity="0.85">
              <animateMotion dur="4.6s" repeatCount="indefinite" rotate="auto">
                <mpath href="#leftArc" />
              </animateMotion>
            </circle>
            <circle r="3" fill="#E69AB0" opacity="0.85">
              <animateMotion dur="4.6s" begin="1.1s" repeatCount="indefinite" rotate="auto">
                <mpath href="#rightArc" />
              </animateMotion>
            </circle>
          </svg>

          {/* Central Frosted Floral-Bokeh Brand Pill (matches reference capsule) */}
          <div className="orbital-center-pill absolute left-1/2 top-[16px] z-20 -translate-x-1/2">
            {/* Soft ambient halo */}
            <div
              aria-hidden="true"
              className="orbital-pill-glow pointer-events-none absolute -inset-3 rounded-full bg-gradient-to-r from-[#F4C2D0]/45 via-[#E8D9B5]/30 to-[#F4C2D0]/45 blur-xl opacity-45"
            />

            <div
              className="group relative flex h-[76px] min-w-[276px] items-center justify-center gap-3 overflow-hidden rounded-full border border-white/85 px-7 shadow-[0_22px_50px_-14px_rgba(176,102,126,0.38),inset_0_1px_2px_rgba(255,255,255,0.9)]"
              style={{
                background:
                  'radial-gradient(circle at 22% 35%, rgba(246, 187, 204, 0.88), transparent 58%), radial-gradient(circle at 52% 65%, rgba(190, 198, 164, 0.58), transparent 62%), radial-gradient(circle at 82% 38%, rgba(241, 173, 194, 0.88), transparent 58%), linear-gradient(135deg, #F7DBE3 0%, #EFE9DF 52%, #F4CBD7 100%)',
              }}
            >
              {/* Soft inner frosted veil */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 backdrop-blur-[8px] bg-white/15"
              />
              {/* Specular light sweep */}
              <span
                aria-hidden="true"
                className="pointer-events-none absolute inset-y-0 left-0 w-1/3 bg-gradient-to-r from-transparent via-white/35 to-transparent animate-shimmer-sweep"
              />

              {/* Starburst icon matching reference */}
              <svg
                viewBox="0 0 32 32"
                fill="none"
                className="relative z-10 h-7 w-7 shrink-0 text-[#A84A63] drop-shadow-[0_1px_4px_rgba(255,255,255,0.7)] transition-transform duration-700 group-hover:rotate-45"
                aria-hidden="true"
              >
                <path
                  d="M16 2L17.4 12.6L26 6L19.4 14.6L30 16L19.4 17.4L26 26L17.4 19.4L16 30L14.6 19.4L6 26L12.6 17.4L2 16L12.6 14.6L6 6L14.6 12.6L16 2Z"
                  fill="currentColor"
                />
                <circle cx="16" cy="16" r="2.1" fill="#FFF7F9" />
              </svg>

              <span className="relative z-10 whitespace-nowrap text-[20px] font-medium tracking-[0.13em] text-white drop-shadow-[0_1px_8px_rgba(140,70,90,0.28)]">
                BABY CLICKS
              </span>
            </div>
          </div>

          {/* 8 Curved Circular Partner Badges */}
          {ORBITAL_BADGES.slice()
            .sort((a, b) => a.ringOrder - b.ringOrder)
            .map((badge) => (
              <div
                key={badge.id}
                style={{ left: badge.left, top: badge.top }}
                className="orbital-badge absolute z-20 -translate-x-1/2 -translate-y-1/2"
              >
                <div className="orbital-badge-float group relative">
                  <div className="flex h-12 w-12 items-center justify-center rounded-full border border-black/[0.04] bg-white shadow-[0_12px_28px_-8px_rgba(125,70,86,0.22),inset_0_1px_0_rgba(255,255,255,0.95)] transition-transform duration-300 group-hover:scale-115 group-hover:shadow-[0_16px_34px_-8px_rgba(176,102,126,0.35)]">
                    {badge.renderIcon()}
                  </div>
                  {/* Hover tooltip */}
                  <span className="pointer-events-none absolute left-1/2 top-full mt-1.5 -translate-x-1/2 whitespace-nowrap rounded-full bg-[#231112] px-2.5 py-0.5 text-[10px] font-medium text-white opacity-0 shadow-sm transition-all duration-200 group-hover:opacity-100">
                    {badge.label}
                  </span>
                </div>
              </div>
            ))}

          {/* Centered Descriptive Paragraph nestled smoothly inside the lower arc hollow */}
          <p className="reveal-up absolute inset-x-0 bottom-2 mx-auto max-w-[420px] text-[13.5px] leading-[1.6] text-[#4E3E40]">
            Built with inspiration from the world&apos;s leading wellness, mindfulness, and
            motherhood experiences to support a more thoughtful newborn journey.
          </p>
        </div>

        {/* Responsive Mobile Layout (<768px): Center Frosted Pill + Symmetrical 8-Badge Curve + Copy */}
        <div className="mt-8 flex flex-col items-center gap-5 md:hidden">
          <div
            className="orbital-center-pill relative flex h-[64px] w-[235px] items-center justify-center gap-2.5 overflow-hidden rounded-full border border-white/85 px-5 shadow-[0_18px_40px_-12px_rgba(176,102,126,0.38)]"
            style={{
              background:
                'radial-gradient(circle at 22% 35%, rgba(246, 187, 204, 0.88), transparent 58%), radial-gradient(circle at 52% 65%, rgba(190, 198, 164, 0.58), transparent 62%), radial-gradient(circle at 82% 38%, rgba(241, 173, 194, 0.88), transparent 58%), linear-gradient(135deg, #F7DBE3 0%, #EFE9DF 52%, #F4CBD7 100%)',
            }}
          >
            <svg
              viewBox="0 0 32 32"
              fill="none"
              className="h-6 w-6 shrink-0 text-[#A84A63]"
              aria-hidden="true"
            >
              <path
                d="M16 2L17.4 12.6L26 6L19.4 14.6L30 16L19.4 17.4L26 26L17.4 19.4L16 30L14.6 19.4L6 26L12.6 17.4L2 16L12.6 14.6L6 6L14.6 12.6L16 2Z"
                fill="currentColor"
              />
              <circle cx="16" cy="16" r="2.1" fill="#FFF7F9" />
            </svg>
            <span className="text-[18px] font-medium tracking-[0.13em] text-white drop-shadow-[0_1px_6px_rgba(140,70,90,0.28)]">
              BABY CLICKS
            </span>
          </div>

          <div className="flex flex-wrap items-center justify-center gap-2.5 max-w-[320px]">
            {ORBITAL_BADGES.map((badge, i) => (
              <div
                key={`mob-${badge.id}`}
                className="orbital-badge-float flex h-10 w-10 items-center justify-center rounded-full border border-black/[0.04] bg-white shadow-[0_10px_22px_-8px_rgba(125,70,86,0.22)]"
                style={{
                  transform: `translateY(${i === 0 || i === 7 ? '4px' : i === 3 || i === 4 ? '-4px' : '0px'})`,
                }}
              >
                {badge.renderIcon()}
              </div>
            ))}
          </div>

          <p className="reveal-up mx-auto max-w-[340px] text-[13px] leading-[1.6] text-[#4E3E40]">
            Built with inspiration from the world&apos;s leading wellness, mindfulness, and
            motherhood experiences to support a more thoughtful newborn journey.
          </p>
        </div>
      </div>
    </section>
  );
};
