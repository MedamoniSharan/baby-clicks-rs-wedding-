import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowLeft,
  ArrowRight,
  ChevronLeft,
  ChevronRight,
  LayoutGrid,
  Maximize2,
  Minimize2,
  Pause,
  Play,
  X,
} from 'lucide-react';
import { CategoryPageContent, GalleryPhoto } from '../data/routesData';
import { EspressoShimmerButton } from '../components/ui/Buttons';
import { ParallaxComponent } from '@/components/ui/parallax-scrolling';

interface CategoryPageProps {
  content: CategoryPageContent;
  onBookSession: (packageId: string) => void;
  onOpenGallery: () => void;
}

export const CategoryPage: React.FC<CategoryPageProps> = ({
  content,
  onBookSession,
}) => {
  // LightGallery-style lightbox state
  const [lightboxPhotos, setLightboxPhotos] = useState<GalleryPhoto[] | null>(null);
  const [lightboxIdx, setLightboxIdx] = useState(0);
  const [autoplay, setAutoplay] = useState(false);
  const [isFullscreen, setIsFullscreen] = useState(false);

  const openLightbox = (photos: GalleryPhoto[], index: number) => {
    setLightboxPhotos(photos);
    setLightboxIdx(index);
    setAutoplay(false);
  };

  const closeLightbox = () => {
    setLightboxPhotos(null);
    setAutoplay(false);
    if (document.fullscreenElement) {
      document.exitFullscreen().catch(() => {});
    }
    setIsFullscreen(false);
  };

  const prevPhoto = () => {
    if (!lightboxPhotos) return;
    setLightboxIdx((i) => (i - 1 + lightboxPhotos.length) % lightboxPhotos.length);
  };

  const nextPhoto = () => {
    if (!lightboxPhotos) return;
    setLightboxIdx((i) => (i + 1) % lightboxPhotos.length);
  };

  useEffect(() => {
    if (!lightboxPhotos || !autoplay) return;
    const timer = window.setInterval(() => {
      setLightboxIdx((i) => (i + 1) % lightboxPhotos.length);
    }, 3000);
    return () => window.clearInterval(timer);
  }, [lightboxPhotos, autoplay]);

  useEffect(() => {
    if (!lightboxPhotos) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') closeLightbox();
      if (e.key === 'ArrowLeft') prevPhoto();
      if (e.key === 'ArrowRight') nextPhoto();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  });

  const toggleFullscreen = async () => {
    try {
      if (!document.fullscreenElement) {
        await document.documentElement.requestFullscreen();
        setIsFullscreen(true);
      } else {
        await document.exitFullscreen();
        setIsFullscreen(false);
      }
    } catch {
      // Ignore fullscreen error in restricted environments
    }
  };

  const primaryPhotos = content.gallerySections[0]?.photos ?? [];
  const parallaxImages = {
    background: primaryPhotos[0]?.fullSrc || '/images/hero-newborn.jpg',
    midground: primaryPhotos[1]?.src || '/images/maternity-bump.jpg',
    foreground: primaryPhotos[2]?.src || '/images/pricing-newborn-sleep.jpg',
  };

  return (
    <div className="min-h-screen bg-[#F4F5F4] pb-20 text-[#231112]">
      {/* Osmo 4-Layer Parallax Showcase triggered on route navigation */}
      <ParallaxComponent
        eyebrow="Baby Clicks Studio"
        title={content.eyebrow}
        images={parallaxImages}
        fadeColor="#F4F5F4"
      />

      {/* Centered Intro Block above Photos (matching thekidsphotos.com/portfolio/newborn) */}
      <div className="mx-auto max-w-[1200px] px-4 pt-6 text-center sm:px-6 sm:pt-10">
        <h1 className="font-serif text-[30px] sm:text-[42px] font-normal leading-[1.18] tracking-[-0.015em] text-[#231112]">
          {content.pageTitle}
        </h1>
        <h2 className="mt-2 font-serif text-[16px] sm:text-[20px] font-normal text-[#4E4E4E]">
          {content.idealTimeHeading}
        </h2>
        <p className="mx-auto mt-3 max-w-[680px] text-[14px] leading-[1.65] text-[#616463]">
          {content.description}
        </p>

        {/* Quick Sub-Route Pills & Book CTA */}
        <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
          <EspressoShimmerButton onClick={() => onBookSession(content.packageId)}>
            Book {content.eyebrow}
          </EspressoShimmerButton>
          {content.subRoutes?.map((sub) => (
            <Link
              key={sub.path}
              to={sub.path}
              className="inline-flex items-center gap-1.5 rounded-full border border-black/10 bg-white px-5 py-2.5 text-[13px] font-medium text-[#231112] shadow-xs transition hover:border-[#C46B84] hover:text-[#9E5268]"
            >
              <span>{sub.label}</span>
              <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          ))}
        </div>
      </div>

      {/* Pure Picture Grids (4-col desktop, 2-col mobile, 1:1 square, 10px gutters, sharp edges) */}
      <div className="mx-auto mt-12 max-w-[1220px] space-y-14 px-0 sm:px-5">
        {content.gallerySections.map((section) => (
          <section key={section.title}>
            <h2 className="mb-5 px-4 text-center font-serif text-[22px] sm:text-[26px] font-normal text-[#231112] sm:px-0">
              {section.title}
            </h2>

            <div className="bg-white p-[9px] sm:p-[10px]">
              <div className="grid grid-cols-2 gap-[9px] sm:gap-[10px] md:grid-cols-4">
                {section.photos.map((photo, idx) => (
                  <button
                    key={`${section.title}-${idx}`}
                    type="button"
                    onClick={() => openLightbox(section.photos, idx)}
                    aria-label={`View ${photo.alt}`}
                    className="block aspect-square w-full cursor-pointer overflow-hidden rounded-none border-0 bg-[#EAE6E8] p-0 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#231112]"
                  >
                    <img
                      src={photo.src}
                      alt={photo.alt}
                      loading="lazy"
                      className="block h-full w-full rounded-none object-cover"
                    />
                  </button>
                ))}
              </div>
            </div>
          </section>
        ))}
      </div>

      {/* Expanded Studio FAQs (matching thekidsphotos.com) */}
      <div className="mx-auto mt-16 max-w-[960px] px-5 sm:px-8">
        <h2 className="text-center font-serif text-[24px] sm:text-[28px] font-normal text-[#231112]">
          {content.eyebrow} FAQs
        </h2>
        <div className="mt-8 space-y-6">
          {content.faqs.map((faq) => (
            <div key={faq.question} className="border-b border-black/[0.07] pb-5">
              <h3 className="text-[15.5px] font-semibold text-[#231112]">{faq.question}</h3>
              <p className="mt-1.5 text-[14px] leading-[1.65] text-[#5B5E5D]">{faq.answer}</p>
            </div>
          ))}
        </div>

        {/* Bottom Category Pagination: ← Previous | Grid Home | Next → */}
        <div className="mt-12 flex items-center justify-between border-t border-black/10 pt-8 text-[13.5px] font-medium text-[#231112]">
          <Link
            to={content.prevRoute.path}
            className="inline-flex items-center gap-2 transition-opacity hover:opacity-65"
          >
            <ArrowLeft className="h-4 w-4" />
            <span>{content.prevRoute.label}</span>
          </Link>

          <Link
            to="/"
            aria-label="Back to Home"
            className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-black/10 bg-white text-[#231112] transition hover:bg-[#EAE6E8]"
          >
            <LayoutGrid className="h-4 w-4" />
          </Link>

          <Link
            to={content.nextRoute.path}
            className="inline-flex items-center gap-2 transition-opacity hover:opacity-65"
          >
            <span>{content.nextRoute.label}</span>
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </div>

      {/* LightGallery-Style Full-Screen Off-White Lightbox */}
      {lightboxPhotos && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Portrait lightbox viewer"
          className="fixed inset-0 z-[90] flex flex-col items-center justify-center bg-[#F4F5F4]/98 backdrop-blur-sm"
        >
          {/* Top Bar Controls */}
          <div className="absolute inset-x-0 top-0 z-20 flex items-center justify-between px-4 py-3.5 sm:px-6">
            <div className="flex items-center gap-4 text-[#231112]">
              <button
                type="button"
                onClick={() => setAutoplay((v) => !v)}
                aria-label={autoplay ? 'Pause slideshow' : 'Play slideshow'}
                className="flex h-9 w-9 items-center justify-center rounded-full transition hover:bg-black/5 cursor-pointer"
              >
                {autoplay ? <Pause className="h-4 w-4" /> : <Play className="h-4 w-4" />}
              </button>
              <span className="text-[13.5px] font-medium tabular-nums text-[#4E4E4E]">
                {lightboxIdx + 1} / {lightboxPhotos.length}
              </span>
            </div>

            <div className="flex items-center gap-2 text-[#231112]">
              <button
                type="button"
                onClick={toggleFullscreen}
                aria-label="Toggle fullscreen"
                className="flex h-9 w-9 items-center justify-center rounded-full transition hover:bg-black/5 cursor-pointer"
              >
                {isFullscreen ? (
                  <Minimize2 className="h-4 w-4" />
                ) : (
                  <Maximize2 className="h-4 w-4" />
                )}
              </button>
              <button
                type="button"
                onClick={closeLightbox}
                aria-label="Close lightbox"
                className="flex h-9 w-9 items-center justify-center rounded-full transition hover:bg-black/5 cursor-pointer"
              >
                <X className="h-5 w-5" />
              </button>
            </div>
          </div>

          {/* Uncropped Portrait Image */}
          <div className="relative flex h-full w-full items-center justify-center px-4 py-16">
            <img
              src={lightboxPhotos[lightboxIdx].fullSrc}
              alt={lightboxPhotos[lightboxIdx].alt}
              className="max-h-[82vh] max-w-[92vw] object-contain shadow-[0_24px_60px_-20px_rgba(0,0,0,0.22)]"
            />

            {/* Left / Right Navigation Hit Zones */}
            <button
              type="button"
              onClick={prevPhoto}
              aria-label="Previous photo"
              className="absolute inset-y-16 left-0 flex w-1/4 items-center justify-start pl-3 sm:pl-6 text-[#231112]/40 transition hover:text-[#231112] cursor-pointer focus:outline-none"
            >
              <ChevronLeft className="h-8 w-8" strokeWidth={1.4} />
            </button>

            <button
              type="button"
              onClick={nextPhoto}
              aria-label="Next photo"
              className="absolute inset-y-16 right-0 flex w-1/4 items-center justify-end pr-3 sm:pr-6 text-[#231112]/40 transition hover:text-[#231112] cursor-pointer focus:outline-none"
            >
              <ChevronRight className="h-8 w-8" strokeWidth={1.4} />
            </button>
          </div>
        </div>
      )}
    </div>
  );
};
