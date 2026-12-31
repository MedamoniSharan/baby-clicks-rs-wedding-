import React, { useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import gsap from 'gsap';
import { ArrowRight, Calendar, Check, Clock, Sparkles } from 'lucide-react';
import { CategoryPageContent } from '../data/routesData';
import { EspressoShimmerButton, SoftGlassButton } from '../components/ui/Buttons';

interface CategoryPageProps {
  content: CategoryPageContent;
  onBookSession: (packageId: string) => void;
  onOpenGallery: () => void;
}

export const CategoryPage: React.FC<CategoryPageProps> = ({
  content,
  onBookSession,
  onOpenGallery,
}) => {
  const pageRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from('.cat-stagger', {
        y: 22,
        opacity: 0,
        duration: 0.75,
        stagger: 0.1,
        ease: 'power3.out',
      });
    }, pageRef);

    return () => ctx.revert();
  }, [content.slug]);

  return (
    <div ref={pageRef} className="bg-white pt-32 sm:pt-40 pb-20">
      <div className="mx-auto max-w-[1140px] px-5 sm:px-8">
        {/* Breadcrumb */}
        <nav
          aria-label="Breadcrumb"
          className="cat-stagger mb-5 flex flex-wrap items-center gap-2 text-[11.5px] font-medium text-[#9A898B]"
        >
          <Link to="/" className="transition-colors hover:text-[#231112]">
            Home
          </Link>
          <span>/</span>
          {content.parentRoute && (
            <>
              <Link
                to={content.parentRoute.path}
                className="transition-colors hover:text-[#231112]"
              >
                {content.parentRoute.label}
              </Link>
              <span>/</span>
            </>
          )}
          <span className="text-[#231112]">{content.eyebrow}</span>
        </nav>

        {/* Main 2-Column Editorial Split */}
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-14">
          <div className="lg:col-span-6">
            <span className="cat-stagger inline-flex items-center gap-1.5 rounded-full bg-[#FCEAF0] px-3 py-1 text-[10.5px] font-semibold uppercase tracking-[0.16em] text-[#9E5268]">
              <Sparkles className="h-3 w-3" />
              {content.eyebrow}
            </span>

            <h1 className="cat-stagger mt-4 text-[34px] sm:text-[48px] font-semibold leading-[1.06] tracking-[-0.032em] text-[#231112]">
              {content.titleMain}{' '}
              <span className="text-[#9A898B]">{content.titleMuted}</span>
            </h1>

            <p className="cat-stagger mt-4 max-w-[500px] text-[14.5px] leading-[1.68] text-[#6E5E60]">
              {content.subtitle}
            </p>

            {/* Quick Session Metrics Strip */}
            <div className="cat-stagger mt-7 grid grid-cols-3 gap-3 rounded-[22px] border border-[#F1E3E7] bg-[#FDF8F9] p-4">
              <div>
                <p className="flex items-center gap-1 text-[10px] font-semibold uppercase tracking-[0.1em] text-[#9A898B]">
                  <Calendar className="h-3 w-3 text-[#C26C85]" />
                  Ideal Time
                </p>
                <p className="mt-1 text-[13px] font-semibold text-[#231112]">
                  {content.idealWindow}
                </p>
              </div>
              <div>
                <p className="flex items-center gap-1 text-[10px] font-semibold uppercase tracking-[0.1em] text-[#9A898B]">
                  <Clock className="h-3 w-3 text-[#C26C85]" />
                  Duration
                </p>
                <p className="mt-1 text-[13px] font-semibold text-[#231112]">
                  {content.duration}
                </p>
              </div>
              <div>
                <p className="flex items-center gap-1 text-[10px] font-semibold uppercase tracking-[0.1em] text-[#9A898B]">
                  <Sparkles className="h-3 w-3 text-[#C26C85]" />
                  Gallery
                </p>
                <p className="mt-1 text-[13px] font-semibold text-[#231112]">
                  {content.deliverables}
                </p>
              </div>
            </div>

            {/* Included Highlights */}
            <ul className="cat-stagger mt-6 space-y-2.5 text-[13.5px] text-[#4E3E40]">
              {content.highlights.map((item) => (
                <li key={item} className="flex items-center gap-2.5">
                  <span className="flex h-4.5 w-4.5 shrink-0 items-center justify-center rounded-full bg-[#F7DCE4] text-[#B85B75]">
                    <Check className="h-2.5 w-2.5 stroke-[2.5]" />
                  </span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>

            <div className="cat-stagger mt-8 flex flex-wrap items-center gap-3">
              <EspressoShimmerButton onClick={() => onBookSession(content.packageId)}>
                Book This Session
              </EspressoShimmerButton>
              <SoftGlassButton onClick={onOpenGallery}>
                View Full Portfolio
              </SoftGlassButton>
            </div>
          </div>

          {/* Right Framed Studio Showcase */}
          <div className="cat-stagger lg:col-span-6">
            <div className="relative mx-auto max-w-[500px] overflow-hidden rounded-[32px] bg-gradient-to-br from-[#FBEBF0] via-[#F2CBD6] to-[#E5ACBC] p-5 sm:p-7 shadow-[0_24px_60px_-20px_rgba(168,94,116,0.28)]">
              <div className="overflow-hidden rounded-[22px] bg-white shadow-lg">
                <img
                  src={content.heroImage}
                  alt={content.eyebrow}
                  className="aspect-[4/4.2] w-full object-cover object-center transition-transform duration-700 hover:scale-[1.03]"
                />
              </div>
              <div className="mt-4 flex items-center justify-between rounded-[18px] glass-card px-4 py-3">
                <div>
                  <p className="text-[11px] font-semibold uppercase tracking-[0.12em] text-[#9E5268]">
                    Baby Clicks Studio
                  </p>
                  <p className="text-[13px] font-semibold text-[#231112]">
                    All gowns, organic wraps &amp; lighting included
                  </p>
                </div>
                <img
                  src={content.secondaryImage}
                  alt=""
                  className="h-11 w-11 rounded-xl object-cover ring-2 ring-white"
                />
              </div>
            </div>
          </div>
        </div>

        {/* Sub-Routes / Related Ceremonies Section */}
        {content.relatedRoutes && content.relatedRoutes.length > 0 && (
          <div className="mt-20 border-t border-[#F2E6EA] pt-14">
            <p className="text-[10.5px] font-semibold uppercase tracking-[0.2em] text-[#9A898B]">
              Explore Related Sessions
            </p>
            <div className="mt-5 grid grid-cols-1 gap-6 sm:grid-cols-2">
              {content.relatedRoutes.map((rel) => (
                <Link
                  key={rel.path}
                  to={rel.path}
                  className="group flex items-center gap-5 rounded-[24px] border border-[#F1E4E8] bg-[#FDF9FA] p-4 transition-all duration-300 hover:-translate-y-0.5 hover:border-[#E2B5C3] hover:shadow-[0_16px_36px_-14px_rgba(168,94,116,0.22)]"
                >
                  <img
                    src={rel.image}
                    alt={rel.label}
                    className="h-24 w-24 shrink-0 rounded-[18px] object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  <div className="min-w-0 flex-1">
                    <div className="flex items-center justify-between gap-2">
                      <h3 className="text-[17px] font-semibold text-[#231112]">{rel.label}</h3>
                      <ArrowRight className="h-4 w-4 text-[#9E5268] transition-transform duration-300 group-hover:translate-x-1" />
                    </div>
                    <p className="mt-1 text-[12.5px] leading-relaxed text-[#7D6C6E]">
                      {rel.description}
                    </p>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
