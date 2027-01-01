import React, { useEffect, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Camera, ChevronDown, Instagram, MapPin, Menu, Share2, X } from 'lucide-react';
import { BrandMark } from './BrandMark';
import { BadgePillButton, cn } from './ui/Buttons';
import { NAV_STRUCTURE } from '../data/routesData';

const INSTAGRAM_URL = 'https://www.instagram.com/babyclicksstudio?evlk=d3FjNGJ4dTNwYWdk';
const LOCATION_URL = 'https://maps.app.goo.gl/1eRiMqivaDg6QkXSA?g_st=ic';

interface NavbarProps {
  onBookClick: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({ onBookClick }) => {
  const location = useLocation();
  const isHomePage = location.pathname === '/';
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [openDropdown, setOpenDropdown] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 40);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // Close mobile menu and dropdowns whenever route changes
  useEffect(() => {
    setMobileOpen(false);
    setOpenDropdown(null);
  }, [location.pathname]);

  const useLightText = isHomePage && !scrolled;

  const isPathActive = (path: string, children?: { path: string }[]) => {
    if (location.pathname === path) return true;
    return children?.some((c) => location.pathname === c.path) ?? false;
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
      // Ignore cancelled share
    }
  };

  return (
    <>
      <header
        className={cn(
          'fixed inset-x-0 top-0 z-50 transition-all duration-300',
          useLightText
            ? 'bg-gradient-to-b from-black/45 via-black/20 to-transparent py-3'
            : 'bg-white/95 backdrop-blur-xl border-b border-[#F1E4E8] py-2.5 shadow-[0_6px_30px_-14px_rgba(35,17,18,0.1)]'
        )}
      >
        <div className="mx-auto max-w-[1360px] px-4 sm:px-8">
          {/* Top Row: Centered Transparent Logo + Right Actions */}
          <div className="grid grid-cols-[1fr_auto_1fr] items-center">
            <div aria-hidden="true" />

            {/* Centered Transparent Logo (feathered light halo on hero, zero box) */}
            <div className="flex items-center justify-center">
              <Link
                to="/"
                className={cn(
                  'inline-flex items-center justify-center px-5 py-1 focus:outline-none transition-transform duration-300 hover:scale-[1.03]',
                  useLightText &&
                    'bg-[radial-gradient(closest-side,rgba(255,255,255,0.86)_0%,rgba(255,255,255,0.48)_58%,transparent_100%)]'
                )}
              >
                <BrandMark
                  size="md"
                  className={cn(
                    useLightText &&
                      '[filter:drop-shadow(0_0_5px_rgba(255,255,255,0.95))_drop-shadow(0_2px_12px_rgba(255,255,255,0.85))]'
                  )}
                />
              </Link>
            </div>

            {/* Right: Location + Instagram + Share + 21st.dev Book Now Pill (Desktop) & MENU Trigger (Mobile) */}
            <div className="flex items-center justify-end gap-3 sm:gap-4">
              <a
                href={LOCATION_URL}
                target="_blank"
                rel="noopener noreferrer"
                title="Studio Location on Google Maps"
                aria-label="Baby Clicks Studio Location"
                className={cn(
                  'hidden lg:inline-flex items-center justify-center p-1.5 transition-opacity hover:opacity-75',
                  useLightText
                    ? 'text-white drop-shadow-[0_1px_3px_rgba(0,0,0,0.4)]'
                    : 'text-[#231112]'
                )}
              >
                <MapPin className="h-4 w-4" />
              </a>

              <a
                href={INSTAGRAM_URL}
                target="_blank"
                rel="noopener noreferrer"
                title="@babyclicksstudio on Instagram"
                aria-label="Baby Clicks Studio on Instagram"
                className={cn(
                  'hidden lg:inline-flex items-center justify-center p-1.5 transition-opacity hover:opacity-75',
                  useLightText
                    ? 'text-white drop-shadow-[0_1px_3px_rgba(0,0,0,0.4)]'
                    : 'text-[#231112]'
                )}
              >
                <Instagram className="h-4 w-4" />
              </a>

              <button
                type="button"
                onClick={handleShare}
                title={copied ? 'Link copied!' : 'Share Baby Clicks Studio'}
                aria-label="Share studio link"
                className={cn(
                  'hidden lg:inline-flex items-center justify-center p-1.5 transition-opacity hover:opacity-75 cursor-pointer',
                  useLightText
                    ? 'text-white drop-shadow-[0_1px_3px_rgba(0,0,0,0.4)]'
                    : 'text-[#231112]'
                )}
              >
                <Share2 className="h-4 w-4" />
              </button>

              <BadgePillButton
                onClick={onBookClick}
                icon={<Camera className="h-3.5 w-3.5" />}
                className="hidden lg:inline-flex"
              >
                Book Now
              </BadgePillButton>

              <button
                type="button"
                onClick={() => setMobileOpen((v) => !v)}
                aria-label="Toggle navigation menu"
                className={cn(
                  'inline-flex items-center gap-2 py-1.5 text-[14px] tracking-[0.06em] lg:hidden cursor-pointer',
                  useLightText
                    ? 'text-white drop-shadow-[0_1px_4px_rgba(0,0,0,0.6)]'
                    : 'text-[#231112]'
                )}
              >
                {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
                <span className="font-serif text-[13.5px]">MENU</span>
              </button>
            </div>
          </div>

          {/* Second Row (Desktop): Sketch-Matched Divided Route Bar */}
          <nav
            aria-label="Primary photography categories"
            className={cn(
              'mt-2 hidden lg:flex items-center justify-center gap-1 pt-1.5 border-t',
              useLightText ? 'border-white/20' : 'border-[#F1E4E8]'
            )}
          >
            {NAV_STRUCTURE.map((item, idx) => {
              const active = isPathActive(item.path, item.children);
              const hasChildren = Boolean(item.children?.length);

              return (
                <React.Fragment key={item.path}>
                  {idx > 0 && (
                    <span
                      aria-hidden="true"
                      className={cn(
                        'mx-2.5 h-3.5 w-px',
                        useLightText ? 'bg-white/35' : 'bg-[#DECED3]'
                      )}
                    />
                  )}

                  <div
                    className="relative"
                    onMouseEnter={() => hasChildren && setOpenDropdown(item.path)}
                    onMouseLeave={() => hasChildren && setOpenDropdown(null)}
                  >
                    <Link
                      to={item.path}
                      className={cn(
                        'group relative inline-flex items-center gap-1.5 px-2 py-1.5 text-[12.5px] font-medium tracking-[0.02em] transition-colors',
                        useLightText
                          ? 'text-white/95 hover:text-white drop-shadow-[0_1px_3px_rgba(0,0,0,0.5)]'
                          : 'text-[#5A494B] hover:text-[#231112]',
                        active &&
                          (useLightText ? 'text-white font-semibold' : 'text-[#231112] font-semibold')
                      )}
                    >
                      <span>{item.label}</span>
                      {hasChildren && (
                        <ChevronDown
                          className={cn(
                            'h-3.5 w-3.5 transition-transform duration-200',
                            openDropdown === item.path && 'rotate-180'
                          )}
                        />
                      )}
                      {/* Crisp underline indicator */}
                      <span
                        aria-hidden="true"
                        className={cn(
                          'pointer-events-none absolute inset-x-2 bottom-0 h-[1.5px] origin-left transition-transform duration-250',
                          useLightText ? 'bg-white' : 'bg-[#C46B84]',
                          active ? 'scale-x-100' : 'scale-x-0 group-hover:scale-x-100'
                        )}
                      />
                    </Link>

                    {/* Frosted Sub-Route Dropdown */}
                    {hasChildren && openDropdown === item.path && (
                      <div className="absolute left-1/2 top-full z-50 w-[265px] -translate-x-1/2 pt-2">
                        <div className="rounded-2xl border border-[#F1E2E6] bg-white/96 p-2 shadow-[0_20px_48px_-14px_rgba(35,17,18,0.22)] backdrop-blur-xl">
                          {item.children!.map((sub) => {
                            const subActive = location.pathname === sub.path;
                            return (
                              <Link
                                key={sub.path}
                                to={sub.path}
                                className={cn(
                                  'block rounded-xl px-3.5 py-2.5 transition-colors',
                                  subActive
                                    ? 'bg-[#FDF0F4] text-[#231112]'
                                    : 'text-[#3A2B2D] hover:bg-[#FAF4F6]'
                                )}
                              >
                                <p className="text-[13px] font-semibold">{sub.label}</p>
                                <p className="mt-0.5 text-[11px] text-[#8B7A7C]">
                                  {sub.tagline}
                                </p>
                              </Link>
                            );
                          })}
                        </div>
                      </div>
                    )}
                  </div>
                </React.Fragment>
              );
            })}
          </nav>
        </div>

        {/* Mobile Drawer with Accordion Sub-Routes */}
        {mobileOpen && (
          <div className="mx-4 mt-3 max-h-[75vh] overflow-y-auto rounded-2xl border border-black/10 bg-white/96 p-4 text-[#231112] backdrop-blur-xl shadow-2xl lg:hidden">
            <div className="flex flex-col gap-1.5">
              {NAV_STRUCTURE.map((item) => {
                const active = isPathActive(item.path, item.children);
                return (
                  <div key={item.path} className="rounded-xl border border-transparent">
                    <Link
                      to={item.path}
                      className={cn(
                        'flex items-center justify-between rounded-xl px-3.5 py-2.5 text-[13px] font-semibold transition-colors',
                        active
                          ? 'bg-[#FDF0F4] text-[#231112]'
                          : 'text-[#4A3A3C] hover:bg-[#FAF4F6]'
                      )}
                    >
                      <span>{item.label}</span>
                      {item.children && (
                        <ChevronDown className="h-3.5 w-3.5 text-[#9E5268]" />
                      )}
                    </Link>

                    {item.children && (
                      <div className="ml-4 mt-1 flex flex-col gap-1 border-l border-[#EED9E0] pl-3">
                        {item.children.map((sub) => (
                          <Link
                            key={sub.path}
                            to={sub.path}
                            className={cn(
                              'rounded-lg px-3 py-2 text-[12.5px] font-medium transition-colors',
                              location.pathname === sub.path
                                ? 'bg-[#FBE6EC] text-[#231112]'
                                : 'text-[#7A686A] hover:bg-[#FAF4F6]'
                            )}
                          >
                            ↳ {sub.label}
                          </Link>
                        ))}
                      </div>
                    )}
                  </div>
                );
              })}

              <div className="flex items-center justify-between gap-2 px-3.5 pt-2 text-[12px] font-medium text-[#6E5D5F]">
                <a
                  href={LOCATION_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 hover:text-[#231112]"
                >
                  <MapPin className="h-3.5 w-3.5 text-[#B85B75]" />
                  <span>Studio Location</span>
                </a>
                <a
                  href={INSTAGRAM_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 hover:text-[#231112]"
                >
                  <Instagram className="h-3.5 w-3.5" />
                  <span>@babyclicksstudio</span>
                </a>
              </div>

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
    </>
  );
};
