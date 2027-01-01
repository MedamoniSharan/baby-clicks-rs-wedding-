import { useCallback, useEffect, useRef, useState } from 'react';
import { Navigate, Route, Routes, useLocation } from 'react-router-dom';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { PrettyIntroSection } from './components/PrettyIntroSection';
import { PrettyPortfolioBands } from './components/PrettyPortfolioBands';
import { FeatureSplitSection } from './components/FeatureSplitSection';
import { PartnersArcSection } from './components/PartnersArcSection';
import { PricingSection } from './components/PricingSection';
import { TestimonialsSection } from './components/TestimonialsSection';
import { TiltedShowcaseSection } from './components/TiltedShowcaseSection';
import { MilestonesSection } from './components/MilestonesSection';
import Timeline from './components/ui/timeline';
import { LocationMapSection } from './components/LocationMapSection';
import { FooterSection } from './components/FooterSection';
import { BookingModal } from './components/BookingModal';
import { GalleryModal } from './components/GalleryModal';
import { IntroLoader } from './components/IntroLoader';
import { WhatsAppFloat } from './components/WhatsAppFloat';
import { CategoryPage } from './pages/CategoryPage';
import { CATEGORY_PAGES } from './data/routesData';

gsap.registerPlugin(ScrollTrigger);

export function App() {
  const rootRef = useRef<HTMLDivElement>(null);
  const location = useLocation();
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

  // Scroll to top cleanly when navigating between routes
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
    ScrollTrigger.refresh();
  }, [location.pathname]);

  useEffect(() => {
    if (!introDone || location.pathname !== '/') return;

    const ctx = gsap.context(() => {
      gsap.from('.hero-stagger', {
        y: 26,
        opacity: 0,
        duration: 0.9,
        stagger: 0.14,
        ease: 'power3.out',
      });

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

      // Bidirectional smooth GSAP fade-in & fade-out when scrolling up and down
      gsap.utils.toArray<HTMLElement>('.reveal-up').forEach((el) => {
        gsap.fromTo(
          el,
          { y: 28, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.65,
            ease: 'power2.out',
            scrollTrigger: {
              trigger: el,
              start: 'top 90%',
              end: 'bottom 10%',
              toggleActions: 'play reverse play reverse',
            },
          }
        );
      });
    }, rootRef);

    return () => ctx.revert();
  }, [introDone, location.pathname]);

  const homePage = (
    <main>
      <HeroSection />
      <PrettyIntroSection
        onBookConsult={() => openBooking('consultation')}
        onExploreGallery={() => setGalleryOpen(true)}
      />
      <PrettyPortfolioBands />
      <FeatureSplitSection />
      <TiltedShowcaseSection onOpenGallery={() => setGalleryOpen(true)} />
      <MilestonesSection onBookStage={(pkgId) => openBooking(pkgId)} />
      <PartnersArcSection />
      <Timeline
        title="Baby Clicks Storyline"
        periodLabel="Maternity — Year 1+"
        backgroundColor="#FAF6F7"
        textColor="#231112"
        mutedTextColor="#7A686A"
        activeColor="#C96480"
        imageUrl="/images/hero-newborn.jpg"
        imageAlt="Sleeping newborn wrapped in cream knitwear at Baby Clicks Studio"
        endImageUrl="/images/stock/baby-girl-floral.jpg"
        endImageAlt="Smiling baby girl portrait in floral dress at Baby Clicks Studio"
      />
      <PricingSection onSelectPackage={(pkgId) => openBooking(pkgId)} />
      <TestimonialsSection />
    </main>
  );

  return (
    <div ref={rootRef} className="min-h-screen bg-white text-[#231112]">
      <IntroLoader onComplete={handleIntroComplete} />
      <Navbar onBookClick={() => openBooking('consultation')} />

      <Routes>
        <Route path="/" element={homePage} />
        {Object.entries(CATEGORY_PAGES).map(([routePath, content]) => (
          <Route
            key={routePath}
            path={routePath}
            element={
              <main>
                <CategoryPage
                  content={content}
                  onBookSession={(pkgId) => openBooking(pkgId)}
                  onOpenGallery={() => setGalleryOpen(true)}
                />
              </main>
            }
          />
        ))}
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>

      <LocationMapSection />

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
