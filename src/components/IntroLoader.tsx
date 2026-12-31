import React, { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { BrandMark } from './BrandMark';

interface IntroLoaderProps {
  onComplete: () => void;
}

export const IntroLoader: React.FC<IntroLoaderProps> = ({ onComplete }) => {
  const overlayRef = useRef<HTMLDivElement>(null);
  const [done, setDone] = useState(false);

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) {
      setDone(true);
      onComplete();
      return;
    }

    const ctx = gsap.context(() => {
      const tl = gsap.timeline({
        onComplete: () => {
          setDone(true);
          onComplete();
        },
      });

      // 1. Soft blush-pink radial light bloom
      tl.fromTo(
        '.intro-glow',
        { scale: 0.65, opacity: 0 },
        { scale: 1.05, opacity: 0.9, duration: 0.75, ease: 'power2.out' }
      )
        // 2. Smooth logo unblur + rise + scale entrance
        .fromTo(
          '.intro-logo',
          { y: 22, scale: 0.86, opacity: 0, filter: 'blur(8px)' },
          {
            y: 0,
            scale: 1,
            opacity: 1,
            filter: 'blur(0px)',
            duration: 0.8,
            ease: 'power3.out',
          },
          '-=0.55'
        )
        // 3. Subtitle & luminous hairline reveal
        .fromTo(
          '.intro-subtitle',
          { y: 12, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.5, ease: 'power2.out' },
          '-=0.35'
        )
        .fromTo(
          '.intro-line',
          { scaleX: 0 },
          { scaleX: 1, duration: 0.7, ease: 'power2.inOut' },
          '-=0.4'
        )
        // 4. Specular sheen sweep across logo
        .fromTo(
          '.intro-sheen',
          { xPercent: -130, opacity: 0.85 },
          { xPercent: 180, opacity: 0, duration: 0.75, ease: 'power2.inOut' },
          '-=0.55'
        )
        // Brief poised hold so the brand logo breathes cleanly
        .to({}, { duration: 0.28 })
        // 5. Silky upward lift & dissolve reveal of the main site
        .to(['.intro-logo', '.intro-subtitle', '.intro-line'], {
          y: -22,
          opacity: 0,
          duration: 0.45,
          stagger: 0.04,
          ease: 'power2.in',
        })
        .to(
          overlayRef.current,
          {
            yPercent: -100,
            duration: 0.8,
            ease: 'power4.inOut',
          },
          '-=0.2'
        );
    }, overlayRef);

    return () => ctx.revert();
  }, [onComplete]);

  if (done) return null;

  return (
    <div
      ref={overlayRef}
      aria-label="Baby Clicks Studio loading intro"
      className="fixed inset-0 z-[100] flex flex-col items-center justify-center overflow-hidden bg-gradient-to-b from-[#FFFDFD] via-[#FDF3F6] to-[#F9E8ED] px-6"
    >
      {/* Ambient Soft Blush Radial Halo */}
      <div
        aria-hidden="true"
        className="intro-glow pointer-events-none absolute h-[340px] w-[340px] sm:h-[460px] sm:w-[460px] rounded-full bg-radial from-[#F2C3D1]/55 via-[#F7DCE4]/30 to-transparent blur-3xl"
      />

      {/* Centered Large Studio Logo */}
      <div className="intro-logo relative overflow-hidden p-2">
        <BrandMark size="xl" />
        <span
          aria-hidden="true"
          className="intro-sheen pointer-events-none absolute inset-y-0 left-0 w-1/2 -skew-x-12 bg-gradient-to-r from-transparent via-white/70 to-transparent"
        />
      </div>

      {/* Delicate Studio Tagline & Hairline */}
      <p className="intro-subtitle mt-4 text-center text-[11px] sm:text-[12px] font-medium uppercase tracking-[0.24em] text-[#8F6F75]">
        Newborn &amp; Maternity Photography
      </p>

      <div className="mt-4 h-[2px] w-36 overflow-hidden rounded-full bg-[#EBD9DF]">
        <div className="intro-line h-full w-full origin-left bg-gradient-to-r from-[#2EA59A] via-[#E18AA4] to-[#231112]" />
      </div>
    </div>
  );
};
