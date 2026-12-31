import { useEffect, useRef, useState } from 'react';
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

gsap.registerPlugin(ScrollTrigger);

export function App() {
  const rootRef = useRef<HTMLDivElement>(null);
  const [bookingOpen, setBookingOpen] = useState(false);
  const [selectedPackage, setSelectedPackage] = useState('consultation');
  const [galleryOpen, setGalleryOpen] = useState(false);

  const openBooking = (pkgId = 'consultation') => {
    setSelectedPackage(pkgId);
    setBookingOpen(true);
  };

  useEffect(() => {
    const ctx = gsap.context(() => {
      // 1. Hero entrance stagger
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
        delay: 0.2,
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

      // 5. Orbital badge gentle staggered entrance
      gsap.from('.arc-node', {
        scale: 0.75,
        opacity: 0,
        duration: 0.65,
        stagger: 0.07,
        ease: 'back.out(1.6)',
        scrollTrigger: {
          trigger: '.arc-node',
          start: 'top 88%',
          once: true,
        },
      });
    }, rootRef);

    return () => ctx.revert();
  }, []);

  return (
    <div ref={rootRef} className="min-h-screen bg-white text-[#231112]">
      <Navbar onBookClick={() => openBooking('consultation')} />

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
    </div>
  );
}

export default App;
