'use client';

import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Lenis from '@studio-freight/lenis';

export interface ParallaxLayerImages {
  background: string;
  midground: string;
  foreground: string;
}

export interface ParallaxComponentProps {
  title?: string;
  eyebrow?: string;
  images?: ParallaxLayerImages;
  fadeColor?: string;
}

const DEFAULT_IMAGES: ParallaxLayerImages = {
  background: '/images/hero-newborn.jpg',
  midground: '/images/maternity-bump.jpg',
  foreground: '/images/pricing-newborn-sleep.jpg',
};

export function ParallaxComponent({
  title = 'Newborn & Maternity',
  eyebrow = 'Baby Clicks Studio',
  images = DEFAULT_IMAGES,
  fadeColor = '#F4F5F4',
}: ParallaxComponentProps) {
  const parallaxRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);

    const lenis = new Lenis({
      lerp: 0.09,
      smoothWheel: true,
    });
    lenis.scrollTo(0, { immediate: true });
    lenis.on('scroll', ScrollTrigger.update);

    const rafUpdate = (time: number) => {
      lenis.raf(time * 1000);
    };
    gsap.ticker.add(rafUpdate);
    gsap.ticker.lagSmoothing(0);

    const ctx = gsap.context(() => {
      const triggerElement = parallaxRef.current?.querySelector('[data-parallax-layers]');
      if (!triggerElement) return;

      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: triggerElement,
          start: '0% 0%',
          end: '100% 0%',
          scrub: 0,
        },
      });

      const layers = [
        { layer: '1', yPercent: 70 },
        { layer: '2', yPercent: 55 },
        { layer: '3', yPercent: 40 },
        { layer: '4', yPercent: 10 },
      ];

      layers.forEach((layerObj, idx) => {
        tl.to(
          triggerElement.querySelectorAll(`[data-parallax-layer="${layerObj.layer}"]`),
          {
            yPercent: layerObj.yPercent,
            ease: 'none',
          },
          idx === 0 ? undefined : '<'
        );
      });
    }, parallaxRef);

    return () => {
      ctx.revert();
      gsap.ticker.remove(rafUpdate);
      lenis.destroy();
    };
  }, [title, images.background, images.midground, images.foreground]);

  return (
    <div className="relative w-full overflow-x-clip" ref={parallaxRef}>
      <section className="relative flex min-h-[78vh] sm:min-h-[88vh] w-full items-center justify-center overflow-hidden bg-[#221417]">
        <div className="relative h-[78vh] sm:h-[88vh] min-h-[540px] w-full overflow-hidden">
          <div
            data-parallax-layers
            className="relative h-full w-full overflow-hidden"
          >
            {/* Layer 1: Deep Background Studio Backdrop (slowest / deepest shift) */}
            <img
              src={images.background}
              loading="eager"
              data-parallax-layer="1"
              alt=""
              className="pointer-events-none absolute inset-0 h-[118%] w-full object-cover opacity-50 blur-[1px] brightness-75"
            />

            {/* Layer 2: Midground Left Portrait Frame */}
            <div
              data-parallax-layer="2"
              className="pointer-events-none absolute left-[4%] top-[22%] z-10 w-[34vw] max-w-[260px] overflow-hidden rounded-[18px] shadow-[0_24px_60px_-15px_rgba(0,0,0,0.5)] ring-1 ring-white/20 sm:left-[6%] sm:top-[20%]"
            >
              <img
                src={images.midground}
                loading="eager"
                alt=""
                className="aspect-[3/4] w-full object-cover"
              />
            </div>

            {/* Layer 3: Centered Display Title floating between photo layers */}
            <div
              data-parallax-layer="3"
              className="pointer-events-none absolute inset-0 z-30 flex flex-col items-center justify-center px-6 text-center"
            >
              <span className="mb-3 rounded-full border border-white/25 bg-black/35 px-4 py-1 text-[10.5px] font-medium uppercase tracking-[0.22em] text-white/95 backdrop-blur-md">
                {eyebrow}
              </span>
              <h2 className="max-w-[640px] font-serif text-[34px] sm:text-[58px] md:text-[74px] font-normal leading-[1.06] tracking-[-0.02em] text-white drop-shadow-[0_10px_32px_rgba(0,0,0,0.65)]">
                {title}
              </h2>
            </div>

            {/* Layer 4: Foreground Right Portrait Frame */}
            <div
              data-parallax-layer="4"
              className="pointer-events-none absolute bottom-[10%] right-[4%] z-20 w-[35vw] max-w-[270px] overflow-hidden rounded-[18px] shadow-[0_28px_70px_-12px_rgba(0,0,0,0.6)] ring-1 ring-white/25 sm:bottom-[10%] sm:right-[6%]"
            >
              <img
                src={images.foreground}
                loading="eager"
                alt=""
                className="aspect-[3/4] w-full object-cover"
              />
            </div>
          </div>

          {/* Bottom Gradient Dissolve into Category Content */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 bottom-0 z-40 h-44 sm:h-56"
            style={{
              background: `linear-gradient(to bottom, transparent 0%, ${fadeColor}99 58%, ${fadeColor} 100%)`,
            }}
          />
        </div>
      </section>
    </div>
  );
}
