import React, { useEffect, useState } from 'react';
import { Camera, Menu, X } from 'lucide-react';
import { BrandMark } from './BrandMark';
import { BadgePillButton, cn } from './ui/Buttons';

interface NavbarProps {
  onBookClick: () => void;
}

const NAV_ITEMS = [
  { id: 'home', label: 'Home' },
  { id: 'features', label: 'Sessions' },
  { id: 'pricing', label: 'Packages' },
  { id: 'contact', label: 'Contacts' },
];

export const Navbar: React.FC<NavbarProps> = ({ onBookClick }) => {
  const [activeId, setActiveId] = useState('home');
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 24);
      const offsets = NAV_ITEMS.map((item) => {
        const el = document.getElementById(item.id);
        if (!el) return { id: item.id, top: Infinity };
        return { id: item.id, top: Math.abs(el.getBoundingClientRect().top - 140) };
      });
      offsets.sort((a, b) => a.top - b.top);
      if (offsets[0] && offsets[0].top < 600) {
        setActiveId(offsets[0].id);
      }
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const scrollTo = (id: string) => {
    setActiveId(id);
    setMobileOpen(false);
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <header
      className={cn(
        'fixed inset-x-0 top-0 z-50 transition-all duration-300',
        scrolled
          ? 'bg-white/85 backdrop-blur-xl border-b border-[#F2E6EA]/70 py-2 shadow-[0_6px_30px_-14px_rgba(35,17,18,0.08)]'
          : 'bg-transparent py-3'
      )}
    >
      <div className="mx-auto flex max-w-[1140px] items-center justify-between px-5 sm:px-8">
        <a
          href="#home"
          onClick={(e) => {
            e.preventDefault();
            scrollTo('home');
          }}
          className="focus:outline-none"
        >
          <BrandMark />
        </a>

        {/* Desktop segmented pill navigation */}
        <nav
          aria-label="Primary navigation"
          className="hidden md:flex items-center rounded-full bg-[#F4F1F2]/95 p-1 border border-black/[0.04] shadow-[inset_0_1px_2px_rgba(0,0,0,0.03)]"
        >
          {NAV_ITEMS.map((item) => {
            const isActive = activeId === item.id;
            return (
              <button
                key={item.id}
                onClick={() => scrollTo(item.id)}
                className={cn(
                  'relative rounded-full px-4 py-1.5 text-[12.5px] font-medium transition-all duration-250 cursor-pointer',
                  isActive
                    ? 'bg-white text-[#231112] shadow-[0_2px_8px_-2px_rgba(35,17,18,0.12)]'
                    : 'text-[#8C7B7D] hover:text-[#231112]'
                )}
              >
                {item.label}
              </button>
            );
          })}
        </nav>

        <div className="flex items-center gap-3">
          <BadgePillButton
            onClick={onBookClick}
            icon={<Camera className="h-3.5 w-3.5" />}
            className="hidden sm:inline-flex"
          >
            Book Now
          </BadgePillButton>

          <button
            type="button"
            onClick={() => setMobileOpen((v) => !v)}
            aria-label="Toggle menu"
            className="inline-flex h-9 w-9 items-center justify-center rounded-full bg-[#F4F1F2] text-[#231112] md:hidden cursor-pointer"
          >
            {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </div>

      {/* Mobile Dropdown */}
      {mobileOpen && (
        <div className="mx-5 mt-3 rounded-2xl border border-[#F0E2E6] bg-white/95 p-4 backdrop-blur-xl shadow-xl md:hidden">
          <div className="flex flex-col gap-1.5">
            {NAV_ITEMS.map((item) => (
              <button
                key={item.id}
                onClick={() => scrollTo(item.id)}
                className={cn(
                  'rounded-xl px-4 py-2.5 text-left text-sm font-medium transition-colors',
                  activeId === item.id
                    ? 'bg-[#FDF4F6] text-[#231112]'
                    : 'text-[#7F6E70] hover:bg-[#FAF5F6]'
                )}
              >
                {item.label}
              </button>
            ))}
            <div className="pt-2">
              <BadgePillButton
                onClick={() => {
                  setMobileOpen(false);
                  onBookClick();
                }}
                icon={<Camera className="h-3.5 w-3.5" />}
                className="w-full justify-between"
              >
                Book Now
              </BadgePillButton>
            </div>
          </div>
        </div>
      )}
    </header>
  );
};
