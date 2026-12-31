import React from 'react';
import { Sparkles, X } from 'lucide-react';
import { EspressoShimmerButton } from './ui/Buttons';

interface GalleryModalProps {
  open: boolean;
  onClose: () => void;
  onBookFromGallery: () => void;
}

const GALLERY_ITEMS = [
  {
    src: '/images/hero-newborn.jpg',
    title: 'First Cradle · Day 6',
    subtitle: 'Hand-knitted oatmeal wrap in soft blush light',
  },
  {
    src: '/images/stock/sreemantham-saree.jpg',
    title: 'Sreemantham Blessings',
    subtitle: 'Traditional silk saree & floral heirloom portrait',
  },
  {
    src: '/images/stock/newborn-blush-wrap.jpg',
    title: 'Quiet Slumber · Day 9',
    subtitle: 'Blush-cream knit wrap & cozy window light',
  },
  {
    src: '/images/stock/baby-girl-cakesmash.jpg',
    title: 'First Birthday Cake Smash',
    subtitle: 'Pastel tulle dress & playful birthday studio set',
  },
];

export const GalleryModal: React.FC<GalleryModalProps> = ({
  open,
  onClose,
  onBookFromGallery,
}) => {
  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#231112]/45 p-4 backdrop-blur-md"
      onClick={onClose}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-label="Curated photography gallery"
        className="relative max-h-[90vh] w-full max-w-4xl overflow-y-auto rounded-[28px] border border-white/80 bg-gradient-to-b from-white via-[#FFF9FA] to-[#FDF1F4] p-6 sm:p-8 shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          onClick={onClose}
          aria-label="Close gallery"
          className="absolute right-5 top-5 flex h-9 w-9 items-center justify-center rounded-full bg-[#F5EBEE] text-[#231112] transition hover:bg-[#ECD8DE] cursor-pointer"
        >
          <X className="h-4 w-4" />
        </button>

        <div className="mb-6">
          <div className="inline-flex items-center gap-1.5 rounded-full bg-[#FCEAF0] px-3 py-1 text-[11px] font-medium uppercase tracking-[0.12em] text-[#9E5268]">
            <Sparkles className="h-3 w-3" />
            Curated Portfolio
          </div>
          <h3 className="mt-2.5 text-2xl sm:text-3xl font-semibold tracking-tight text-[#231112]">
            Soft light, <span className="text-[#988789]">timeless keepsakes</span>
          </h3>
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          {GALLERY_ITEMS.map((item) => (
            <div
              key={item.title}
              className="group relative overflow-hidden rounded-[22px] border border-[#F1E4E8] bg-white shadow-sm"
            >
              <div className="aspect-[4/3] overflow-hidden bg-[#FAF1F3]">
                <img
                  src={item.src}
                  alt={item.title}
                  className="h-full w-full object-cover object-[50%_20%] transition-transform duration-700 ease-out group-hover:scale-105"
                />
              </div>
              <div className="p-4">
                <p className="text-sm font-semibold text-[#231112]">{item.title}</p>
                <p className="mt-0.5 text-xs text-[#8C7B7D]">{item.subtitle}</p>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-6 flex flex-wrap items-center justify-between gap-4 border-t border-[#F1E3E7] pt-5">
          <p className="text-xs text-[#8C7B7D]">
            All gowns, organic wraps, and warm studio refreshments included with every session.
          </p>
          <EspressoShimmerButton onClick={onBookFromGallery}>
            Book Your Session
          </EspressoShimmerButton>
        </div>
      </div>
    </div>
  );
};
