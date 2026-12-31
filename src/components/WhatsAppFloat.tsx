import React, { useEffect, useState } from 'react';
import { useLocation } from 'react-router-dom';
import { cn } from './ui/Buttons';

const WHATSAPP_URL =
  'https://wa.me/919963081244?text=Hi%20Baby%20Clicks%20Studio%2C%20I%20would%20like%20to%20inquire%20about%20a%20newborn%20%2F%20maternity%20session.';

export const WhatsAppFloat: React.FC = () => {
  const location = useLocation();
  const isHome = location.pathname === '/';
  const [visible, setVisible] = useState(!isHome);

  useEffect(() => {
    const checkVisibility = () => {
      if (!isHome) {
        setVisible(true);
        return;
      }
      // Hide while inside the 100svh Home hero section; show once scrolled into other sections
      const threshold = Math.max(window.innerHeight * 0.72, 420);
      setVisible(window.scrollY >= threshold);
    };

    checkVisibility();
    window.addEventListener('scroll', checkVisibility, { passive: true });
    window.addEventListener('resize', checkVisibility);
    return () => {
      window.removeEventListener('scroll', checkVisibility);
      window.removeEventListener('resize', checkVisibility);
    };
  }, [isHome]);

  return (
    <a
      href={WHATSAPP_URL}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with Baby Clicks Studio on WhatsApp"
      aria-hidden={!visible}
      tabIndex={visible ? 0 : -1}
      className={cn(
        'group fixed bottom-[64px] right-3 z-40 flex h-12 w-12 items-center justify-center rounded-full bg-[#25D366] text-white shadow-[0_8px_24px_rgba(37,211,102,0.45)] transition-all duration-300 hover:scale-110 active:scale-95 md:bottom-5 md:right-5',
        visible
          ? 'translate-y-0 scale-100 opacity-100 pointer-events-auto'
          : 'translate-y-4 scale-90 opacity-0 pointer-events-none'
      )}
    >
      {/* Subtle ambient pulse */}
      <span
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 animate-ping rounded-full bg-[#25D366]/45"
        style={{ animationDuration: '2.8s' }}
      />

      {/* Crisp WhatsApp Phone-in-Bubble SVG */}
      <svg
        viewBox="0 0 32 32"
        fill="currentColor"
        className="relative z-10 h-6 w-6"
        aria-hidden="true"
      >
        <path d="M16.04 3C8.86 3 3.04 8.82 3.04 16c0 2.3.6 4.54 1.74 6.52L3 29l6.66-1.74A12.94 12.94 0 0 0 16.04 29c7.18 0 13-5.82 13-13S23.22 3 16.04 3Zm7.57 18.43c-.32.9-1.85 1.72-2.55 1.82-.65.1-1.48.14-2.38-.15-.55-.18-1.26-.41-2.16-.8-3.8-1.64-6.28-5.48-6.47-5.73-.19-.25-1.55-2.06-1.55-3.93 0-1.87.98-2.79 1.33-3.17.35-.38.76-.48 1.01-.48.25 0 .5 0 .72.01.23.01.54-.09.84.64.32.76 1.07 2.63 1.17 2.82.09.19.16.41.03.66-.13.25-.19.41-.38.63-.19.22-.4.49-.57.66-.19.19-.39.4-.17.78.22.38.99 1.63 2.13 2.64 1.46 1.3 2.7 1.7 3.08 1.89.38.19.6.16.82-.1.22-.25.95-1.1 1.2-1.48.25-.38.51-.32.85-.19.35.13 2.21 1.04 2.59 1.23.38.19.63.28.72.44.09.16.09.91-.23 1.81Z" />
      </svg>

      {/* Hover Tooltip on Desktop */}
      <span className="pointer-events-none absolute right-full mr-3 hidden whitespace-nowrap rounded-full bg-[#1F2222] px-3 py-1.5 text-[11.5px] font-medium text-white opacity-0 shadow-md transition-opacity duration-200 group-hover:opacity-100 md:block">
        WhatsApp · +91 99630 81244
      </span>
    </a>
  );
};
