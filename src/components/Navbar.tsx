import React, { useEffect, useState } from 'react';
import { ChevronDown, Mail, MapPin, Menu, Phone, Share2, X } from 'lucide-react';
import { BrandMark } from './BrandMark';
import { cn } from './ui/Buttons';

interface NavbarProps {
  onBookClick: () => void;
  onGalleryClick: () => void;
}

const NAV_ITEMS = [
  { id: 'home', label: 'HOME', hasChevron: false },
  { id: 'features', label: 'ABOUT', hasChevron: false },
  { id: 'portfolio', label: 'PORTFOLIO', hasChevron: true },
  { id: 'pricing', label: 'PRICING', hasChevron: false },
  { id: 'contact', label: 'CONTACT', hasChevron: false },
];

export const Navbar: React.FC<NavbarProps> = ({ onBookClick, onGalleryClick }) => {
  const [activeId, setActiveId] = useState('home');
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 40);
      const offsets = ['home', 'features', 'pricing', 'contact'].map((id) => {
        const el = document.getElementById(id);
        if (!el) return { id, top: Infinity };
        return { id, top: Math.abs(el.getBoundingClientRect().top - 140) };
      });
      offsets.sort((a, b) => a.top - b.top);
      if (offsets[0] && offsets[0].top < 600) {
        setActiveId(offsets[0].id);
      }
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const handleNavClick = (id: string) => {
    setMobileOpen(false);
    if (id === 'portfolio') {
      onGalleryClick();
      return;
    }
    setActiveId(id);
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const handleShare = async () => {
    try {
      if (navigator.share) {
        await navigator.share({
          title: 'Baby Clicks Studio',
          text: 'Newborn & Maternity Photography Studio',
          url: window.location.href,
        });
      } else {
        await navigator.clipboard.writeText(window.location.href);
        setCopied(true);
        setTimeout(() => setCopied(false), 1800);
      }
    } catch {
      // Ignore user-cancelled share dialog
    }
  };

  return (
    <>
      <header
        className={cn(
          'fixed inset-x-0 top-0 z-50 transition-all duration-300',
          scrolled
            ? 'bg-white/92 backdrop-blur-xl border-b border-black/[0.06] py-2.5 shadow-[0_6px_30px_-14px_rgba(35,17,18,0.1)]'
            : 'bg-gradient-to-b from-black/40 via-black/15 to-transparent py-4 lg:py-5'
        )}
      >
        <div className="mx-auto grid max-w-[1360px] grid-cols-[1fr_auto_1fr] items-center px-5 sm:px-8 lg:px-10">
          {/* Left: Desktop Single-Row Nav (empty balance spacer on mobile) */}
          <div className="flex items-center justify-start">
            <nav aria-label="Primary navigation" className="hidden lg:flex items-center gap-5 xl:gap-7">
              {NAV_ITEMS.map((item) => {
                const isActive = activeId === item.id;
                return (
                  <button
                    key={item.id}
                    onClick={() => handleNavClick(item.id)}
                    className={cn(
                      'group relative inline-flex items-center gap-1 py-1.5 text-[12px] font-medium tracking-[0.08em] transition-colors cursor-pointer',
                      scrolled ? 'text-[#231112]' : 'text-white drop-shadow-[0_1px_4px_rgba(0,0,0,0.5)]'
                    )}
                  >
                    <span
                      aria-hidden="true"
                      className={cn(
                        'pointer-events-none absolute inset-x-0 top-0 h-[1.5px] origin-left scale-x-0 transition-transform duration-300 group-hover:scale-x-100',
                        scrolled ? 'bg-[#231112]' : 'bg-white',
                        isActive && 'scale-x-100'
                      )}
                    />
                    <span>{item.label}</span>
                    {item.hasChevron && <ChevronDown className="h-3.5 w-3.5 opacity-85" />}
                    <span
                      aria-hidden="true"
                      className={cn(
                        'pointer-events-none absolute inset-x-0 bottom-0 h-[1.5px] origin-right scale-x-0 transition-transform duration-300 group-hover:scale-x-100',
                        scrolled ? 'bg-[#231112]' : 'bg-white',
                        isActive && 'scale-x-100'
                      )}
                    />
                  </button>
                );
              })}
            </nav>
          </div>

          {/* Center: Transparent Logo (no white background box) */}
          <div className="flex items-center justify-center">
            <a
              href="#home"
              onClick={(e) => {
                e.preventDefault();
                handleNavClick('home');
              }}
              className="inline-flex items-center justify-center focus:outline-none transition-transform duration-300 hover:scale-[1.03]"
            >
              <BrandMark
                size="md"
                className={cn(
                  !scrolled && 'drop-shadow-[0_2px_10px_rgba(255,255,255,0.65)]'
                )}
              />
            </a>
          </div>

          {/* Right: Share + Sage-Green Contact Us CTA (Desktop) & MENU Trigger (Mobile) */}
          <div className="flex items-center justify-end gap-5">
            <button
              type="button"
              onClick={handleShare}
              title={copied ? 'Link copied!' : 'Share Baby Clicks Studio'}
              aria-label="Share studio link"
              className={cn(
                'hidden lg:inline-flex items-center justify-center p-1.5 transition-opacity hover:opacity-75 cursor-pointer',
                scrolled ? 'text-[#231112]' : 'text-white drop-shadow-[0_1px_3px_rgba(0,0,0,0.4)]'
              )}
            >
              <Share2 className="h-4 w-4" />
            </button>

            <button
              type="button"
              onClick={onBookClick}
              className="hidden lg:inline-flex items-center justify-center rounded-[6px] bg-[#567E72] px-6 py-3 text-[13px] font-medium tracking-[0.02em] text-white shadow-[0_6px_18px_rgba(0,0,0,0.16)] transition-all duration-200 hover:bg-[#496D62] active:scale-[0.98] cursor-pointer"
            >
              Contact Us
            </button>

            {/* Mobile Hamburger + MENU label matching thekidsphotos */}
            <button
              type="button"
              onClick={() => setMobileOpen((v) => !v)}
              aria-label="Toggle navigation menu"
              className={cn(
                'inline-flex items-center gap-2 py-1.5 text-[14px] tracking-[0.06em] lg:hidden cursor-pointer',
                scrolled
                  ? 'text-[#231112]'
                  : 'text-white drop-shadow-[0_1px_4px_rgba(0,0,0,0.6)]'
              )}
            >
              {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
              <span className="font-serif text-[13.5px]">MENU</span>
            </button>
          </div>
        </div>

        {/* Mobile Dropdown Drawer */}
        {mobileOpen && (
          <div className="mx-5 mt-3 rounded-2xl border border-black/10 bg-white/95 p-4 text-[#231112] backdrop-blur-xl shadow-2xl lg:hidden">
            <div className="flex flex-col gap-1">
              {NAV_ITEMS.map((item) => (
                <button
                  key={item.id}
                  onClick={() => handleNavClick(item.id)}
                  className={cn(
                    'flex items-center justify-between rounded-xl px-4 py-2.5 text-left text-xs font-medium tracking-[0.08em] transition-colors',
                    activeId === item.id ? 'bg-[#F4F2F2] text-[#231112]' : 'text-[#5A4E50]'
                  )}
                >
                  <span>{item.label}</span>
                  {item.hasChevron && <ChevronDown className="h-3.5 w-3.5 opacity-60" />}
                </button>
              ))}
              <button
                type="button"
                onClick={() => {
                  setMobileOpen(false);
                  onBookClick();
                }}
                className="mt-2 w-full rounded-[6px] bg-[#567E72] py-3 text-center text-xs font-medium tracking-[0.04em] text-white"
              >
                Contact Us
              </button>
            </div>
          </div>
        )}
      </header>

      {/* Mobile Fixed Bottom Action Bar (CALL / EMAIL / GALLERY / BOOK) matching thekidsphotos */}
      <div className="fixed inset-x-0 bottom-0 z-30 grid grid-cols-4 border-t border-white/10 bg-[#1F2222]/95 py-2 text-white backdrop-blur-md md:hidden">
        <a
          href="tel:9963081244"
          className="flex flex-col items-center justify-center gap-1 text-[9.5px] font-medium tracking-[0.08em] text-white/90 hover:text-white"
        >
          <Phone className="h-3.5 w-3.5" />
          <span>CALL</span>
        </a>
        <a
          href="mailto:hello@babyclicksstudio.com"
          className="flex flex-col items-center justify-center gap-1 text-[9.5px] font-medium tracking-[0.08em] text-white/90 hover:text-white"
        >
          <Mail className="h-3.5 w-3.5" />
          <span>EMAIL</span>
        </a>
        <button
          type="button"
          onClick={onGalleryClick}
          className="flex flex-col items-center justify-center gap-1 text-[9.5px] font-medium tracking-[0.08em] text-white/90 hover:text-white cursor-pointer"
        >
          <MapPin className="h-3.5 w-3.5" />
          <span>GALLERY</span>
        </button>
        <button
          type="button"
          onClick={onBookClick}
          className="flex flex-col items-center justify-center gap-1 text-[9.5px] font-medium tracking-[0.08em] text-white/90 hover:text-white cursor-pointer"
        >
          <Share2 className="h-3.5 w-3.5" />
          <span>BOOK</span>
        </button>
      </div>
    </>
  );
};
