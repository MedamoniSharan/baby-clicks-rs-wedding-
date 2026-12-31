import { useCallback, useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { FeatureSplitSection } from './components/FeatureSplitSection';
import { PartnersArcSection } from './components/PartnersArcSection';
import { PricingSection } from './components/PricingSection';
import { TestimonialsSection } from './components/TestimonialsSection';
import { FooterSection } from './components/FooterSection';
import { BookingModal } from './components/BookingModal';
import { GalleryModal } from './components/GalleryModal';
import { IntroLoader } from './components/IntroLoader';
import { WhatsAppFloat } from './components/WhatsAppFloat';

gsap.registerPlugin(ScrollTrigger);

export function App() {
  const rootRef = useRef<HTMLDivElement>(null);
  const [introDone, setIntroDone] = useState(false);
  const [bookingOpen, setBookingOpen] = useState(false);
  const [selectedPackage, setSelectedPackage] = useState('consultation');
  const [galleryOpen, setGalleryOpen] = useState(false);

  const handleIntroComplete = useCallback(() => {
    setIntroDone(true);
  }, []);

  const openBooking = (pkgId = 'consultation') => {
    setSelectedPackage(pkgId);
    setBookingOpen(true);
  };

  useEffect(() => {
    if (!introDone) return;

    const ctx = gsap.context(() => {
      // 1. Hero entrance stagger synced cleanly right after intro curtain lifts
      gsap.from('.hero-stagger', {
        y: 26,
        opacity: 0,
        duration: 0.9,
        stagger: 0.14,
        ease: 'power3.out',
      });

      gsap.from('.hero-photo-reveal', {
        scale: 0.96,
        opacity: 0,
        duration: 1.1,
        delay: 0.15,
        ease: 'power3.out',
      });

      // 2. Subtle continuous levitation on floating glass UI cards
      gsap.utils.toArray<HTMLElement>('.hero-float').forEach((card, i) => {
        gsap.to(card, {
          y: i % 2 === 0 ? -8 : 8,
          duration: 3.2 + i * 0.45,
          repeat: -1,
          yoyo: true,
          ease: 'sine.inOut',
        });
      });

      // 3. Scroll-driven multi-depth GSAP parallax across hero, feature cards & testimonials
      gsap.utils.toArray<HTMLElement>('[data-parallax]').forEach((el) => {
        const speed = parseFloat(el.dataset.parallax || '0.1');
        gsap.to(el, {
          y: () => speed * 180,
          ease: 'none',
          scrollTrigger: {
            trigger: el.closest('section') || el,
            start: 'top bottom',
            end: 'bottom top',
            scrub: 1.1,
          },
        });
      });

      // 4. Smooth scroll reveal-up animations
      gsap.utils.toArray<HTMLElement>('.reveal-up').forEach((el) => {
        gsap.from(el, {
          y: 30,
          opacity: 0,
          duration: 0.85,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: el,
            start: 'top 86%',
            once: true,
          },
        });
      });
    }, rootRef);

    return () => ctx.revert();
  }, [introDone]);

  return (
    <div ref={rootRef} className="min-h-screen bg-white text-[#231112] pb-14 md:pb-0">
      <IntroLoader onComplete={handleIntroComplete} />
      <Navbar
        onBookClick={() => openBooking('consultation')}
        onGalleryClick={() => setGalleryOpen(true)}
      />

      <main>
        <HeroSection
          onBookConsult={() => openBooking('consultation')}
          onExploreGallery={() => setGalleryOpen(true)}
        />
        <FeatureSplitSection />
        <PartnersArcSection />
        <PricingSection onSelectPackage={(pkgId) => openBooking(pkgId)} />
        <TestimonialsSection />
      </main>

      <FooterSection
        onOpenBooking={() => openBooking('consultation')}
        onOpenGallery={() => setGalleryOpen(true)}
      />

      <BookingModal
        open={bookingOpen}
        initialPackage={selectedPackage}
        onClose={() => setBookingOpen(false)}
      />

      <GalleryModal
        open={galleryOpen}
        onClose={() => setGalleryOpen(false)}
        onBookFromGallery={() => {
          setGalleryOpen(false);
          openBooking('newborn');
        }}
      />

      <WhatsAppFloat />
    </div>
  );
}

export default App;
