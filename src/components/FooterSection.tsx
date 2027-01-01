import React from 'react';
import { Link } from 'react-router-dom';
import { Instagram, MapPin, MessageCircle } from 'lucide-react';
import { BrandMark } from './BrandMark';

const INSTAGRAM_URL = 'https://www.instagram.com/babyclicksstudio?evlk=d3FjNGJ4dTNwYWdk';
const WHATSAPP_URL =
  'https://wa.me/919963081244?text=Hi%20Baby%20Clicks%20Studio%2C%20I%20would%20like%20to%20book%20a%20photoshoot.';
const LOCATION_URL = 'https://maps.app.goo.gl/1eRiMqivaDg6QkXSA?g_st=ic';

interface FooterSectionProps {
  onOpenBooking: () => void;
  onOpenGallery: () => void;
}

export const FooterSection: React.FC<FooterSectionProps> = ({
  onOpenBooking,
  onOpenGallery,
}) => {
  return (
    <footer
      id="contact"
      aria-label="Baby Clicks Studio footer"
      className="relative flex w-full flex-col items-center justify-center overflow-hidden bg-[#EDECEB] p-0 text-black"
    >
      {/* Upper 6-Column Content Grid matching CoolDock */}
      <div className="relative z-[1] grid w-full max-w-[1200px] grid-cols-2 items-start gap-x-6 gap-y-9 px-6 pt-16 pb-[130px] sm:px-10 md:grid-cols-3 md:gap-8 md:pt-24 md:pb-[110px] lg:grid-cols-[2fr_repeat(4,1fr)_1.45fr] lg:pb-20">
        {/* Column 1: Brand, Heading, Summary, CTA, Copyright & Credit */}
        <div className="col-span-2 flex min-w-0 flex-col items-start justify-start gap-4 sm:gap-5 md:col-span-full lg:col-span-1">
          <a
            href="#home"
            className="inline-flex items-center gap-2.5 overflow-visible text-black no-underline transition-opacity hover:opacity-80"
          >
            <BrandMark size="lg" />
          </a>

          <h2 className="m-0 w-full text-[20px] font-bold leading-[20px] tracking-[-1px] text-black">
            Timeless newborn &amp; maternity
          </h2>

          <p className="m-0 w-full text-[14px] leading-[19.6px] tracking-[-0.14px] text-black">
            Baby Clicks Studio brings soft natural window light, organic cashmere wraps, and calm
            storytelling into one unhurried space for your family.
          </p>

          <button
            type="button"
            onClick={onOpenBooking}
            className="inline-flex h-[33px] w-max cursor-pointer items-center justify-center gap-1.5 overflow-clip rounded-[8px] bg-black px-4 py-2 text-white transition-all duration-200 hover:bg-black/80 active:rounded-[40px]"
          >
            <span className="text-[12px] font-semibold leading-[16.8px]">
              Book Free Consult
            </span>
          </button>

          <p className="m-0 w-full text-[12px] leading-[19.2px] text-black">
            © 2026 Baby Clicks Studio — All rights reserved
          </p>

          <div className="flex h-6 w-max items-center justify-center gap-2 overflow-hidden">
            <p className="m-0 text-[12px] font-medium leading-[19.2px] text-black">
              Crafted with 🩷 by
            </p>
            <a
              href="tel:9963081244"
              className="flex h-6 items-center gap-1.5 text-black no-underline transition-opacity hover:opacity-75"
            >
              <img
                src="/images/hero-newborn.jpg"
                alt="Baby Clicks Studio"
                className="h-6 w-6 flex-none rounded-[30px] object-cover"
              />
              <span className="text-[12px] font-medium leading-[19.2px]">
                Baby Clicks
              </span>
            </a>
          </div>
        </div>

        {/* Column 2: Quick Links */}
        <div className="flex min-w-0 flex-col items-start justify-start gap-5">
          <h2 className="m-0 text-[16px] font-bold leading-[16px] tracking-[-0.8px] text-black">
            Quick Links
          </h2>
          <ul className="m-0 flex w-full list-none flex-col gap-[15px] p-0 text-[14px] leading-[22.4px]">
            <li>
              <Link to="/" className="text-black no-underline transition-opacity hover:opacity-65">
                Home
              </Link>
            </li>
            <li>
              <Link
                to="/maternity-photoshoot"
                className="text-black no-underline transition-opacity hover:opacity-65"
              >
                Maternity Photoshoot
              </Link>
            </li>
            <li>
              <Link
                to="/newborn-photoshoot"
                className="text-black no-underline transition-opacity hover:opacity-65"
              >
                Newborn Baby Photoshoot
              </Link>
            </li>
            <li>
              <Link
                to="/pre-birthday-photoshoot"
                className="text-black no-underline transition-opacity hover:opacity-65"
              >
                Pre-Birthday Photoshoot
              </Link>
            </li>
            <li>
              <Link
                to="/birthday-shoots"
                className="text-black no-underline transition-opacity hover:opacity-65"
              >
                Birthday Shoots
              </Link>
            </li>
          </ul>
        </div>

        {/* Column 3: Ceremonies & Themes */}
        <div className="flex min-w-0 flex-col items-start justify-start gap-5">
          <h2 className="m-0 text-[16px] font-bold leading-[16px] tracking-[-0.8px] text-black">
            Sessions
          </h2>
          <ul className="m-0 flex w-full list-none flex-col gap-[15px] p-0 text-[14px] leading-[16.8px] tracking-[-0.28px]">
            <li>
              <Link
                to="/maternity-photoshoot/sreemantham"
                className="text-black no-underline transition-opacity hover:opacity-65"
              >
                Sreemantham
              </Link>
            </li>
            <li>
              <Link
                to="/newborn-photoshoot/annaprasana"
                className="text-black no-underline transition-opacity hover:opacity-65"
              >
                Annaprasana
              </Link>
            </li>
            <li>
              <Link
                to="/pre-birthday-photoshoot/baby-boy"
                className="text-black no-underline transition-opacity hover:opacity-65"
              >
                Pre-Birthday · Baby Boy
              </Link>
            </li>
            <li>
              <Link
                to="/pre-birthday-photoshoot/baby-girl"
                className="text-black no-underline transition-opacity hover:opacity-65"
              >
                Pre-Birthday · Baby Girl
              </Link>
            </li>
            <li>
              <button
                type="button"
                onClick={onOpenGallery}
                className="cursor-pointer border-0 bg-transparent p-0 text-left text-[14px] leading-[16.8px] tracking-[-0.28px] text-black transition-opacity hover:opacity-65"
              >
                Client Galleries
              </button>
            </li>
          </ul>
        </div>

        {/* Column 4: Studio */}
        <div className="flex min-w-0 flex-col items-start justify-start gap-5">
          <h2 className="m-0 text-[16px] font-bold leading-[16px] tracking-[-0.8px] text-black">
            Studio
          </h2>
          <ul className="m-0 flex w-full list-none flex-col gap-[15px] p-0 text-[14px] leading-[22.4px]">
            <li>
              <a
                href="#features"
                className="text-black no-underline transition-opacity hover:opacity-65"
              >
                About Studio
              </a>
            </li>
            <li>
              <a
                href="#features"
                className="text-black no-underline transition-opacity hover:opacity-65"
              >
                Safety &amp; Warmth
              </a>
            </li>
            <li>
              <a
                href="#pricing"
                className="text-black no-underline transition-opacity hover:opacity-65"
              >
                Linen Albums
              </a>
            </li>
            <li>
              <button
                type="button"
                onClick={onOpenBooking}
                className="cursor-pointer border-0 bg-transparent p-0 text-left text-[14px] leading-[22.4px] text-black transition-opacity hover:opacity-65"
              >
                Gift Vouchers
              </button>
            </li>
          </ul>
        </div>

        {/* Column 5: Legal */}
        <div className="flex min-w-0 flex-col items-start justify-start gap-5">
          <h2 className="m-0 text-[16px] font-bold leading-[16px] tracking-[-0.8px] text-black">
            Legal
          </h2>
          <ul className="m-0 flex w-full list-none flex-col gap-[15px] p-0 text-[14px] leading-[16.8px] tracking-[-0.28px]">
            <li>
              <a
                href="#contact"
                className="text-black no-underline transition-opacity hover:opacity-65"
              >
                Privacy Policy
              </a>
            </li>
            <li>
              <a
                href="#contact"
                className="text-black no-underline transition-opacity hover:opacity-65"
              >
                Terms &amp; Care
              </a>
            </li>
            <li>
              <a
                href="#contact"
                className="text-black no-underline transition-opacity hover:opacity-65"
              >
                Rescheduling
              </a>
            </li>
          </ul>
        </div>

        {/* Column 6: Get in touch */}
        <div className="col-span-2 flex min-w-0 flex-col items-start justify-start gap-4 sm:col-span-1 sm:gap-5">
          <h2 className="m-0 text-[16px] font-bold leading-[16px] tracking-[-0.8px] text-black">
            Get in touch
          </h2>
          <ul className="m-0 flex w-full list-none flex-col gap-[15px] p-0 text-[14px] leading-[16.8px] tracking-[-0.28px]">
            <li>
              <a
                href={WHATSAPP_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 font-medium text-black no-underline transition-opacity hover:opacity-65"
              >
                <MessageCircle className="h-4 w-4 text-[#1E9E51]" />
                <span>WhatsApp · 9963081244</span>
              </a>
            </li>
            <li>
              <a
                href="tel:9963081244"
                className="text-black no-underline transition-opacity hover:opacity-65"
              >
                +91 9963081244
              </a>
            </li>
            <li>
              <a
                href="mailto:hello@babyclicksstudio.com"
                className="whitespace-nowrap text-[13px] text-black no-underline transition-opacity hover:opacity-65"
              >
                hello@babyclicksstudio.com
              </a>
            </li>
            <li>
              <a
                href={INSTAGRAM_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-[13.5px] text-black no-underline transition-opacity hover:opacity-65"
              >
                <Instagram className="h-4 w-4" />
                <span>@babyclicksstudio</span>
              </a>
            </li>
            <li>
              <a
                href={LOCATION_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-[13.5px] text-black no-underline transition-opacity hover:opacity-65"
              >
                <MapPin className="h-4 w-4 text-[#B85B75]" />
                <span>Studio Location</span>
              </a>
            </li>
          </ul>
        </div>
      </div>

      {/* Oversized Edge-to-Edge Translucent Wordmark layered above the video (CoolDock style) */}
      <div
        aria-hidden="true"
        className="relative z-[1] flex h-[96px] w-full max-w-[1200px] flex-none items-center justify-center overflow-visible px-3 sm:px-6 md:h-[180px] lg:h-[260px]"
      >
        <svg
          viewBox="0 0 1320 340"
          preserveAspectRatio="xMidYMid meet"
          role="presentation"
          className="relative flex h-auto w-full flex-none overflow-hidden"
        >
          <foreignObject width="1320" height="340">
            <div className="flex h-[320px] w-[1320px] items-center justify-center pb-5">
              <p className="m-0 whitespace-nowrap font-sans text-[216px] font-semibold leading-[230px] tracking-[-10px] text-[#EDECEB]">
                Baby Clicks
              </p>
            </div>
          </foreignObject>
        </svg>
      </div>

      {/* Full-bleed Bottom Newborn Video + Top & Bottom Canvas Gradient Fades */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 z-0 h-[300px] overflow-clip md:h-[439px] lg:h-[536px]"
      >
        {/* Bottom Gradient Fade */}
        <span className="pointer-events-none absolute inset-x-0 bottom-0 z-[2] block h-[146px] bg-gradient-to-b from-transparent to-[#EDECEB] md:h-[226px] lg:h-[260px]" />
        {/* Top Gradient Fade */}
        <span className="pointer-events-none absolute inset-x-0 top-0 z-[2] block h-[206px] bg-gradient-to-b from-[#EDECEB] to-transparent lg:h-[225px]" />

        <video
          autoPlay
          muted
          loop
          playsInline
          preload="auto"
          poster="/images/footer-video-poster.jpg"
          src="/videos/newborn-footer.mp4"
          className="absolute inset-0 z-[1] block h-full w-full object-cover object-[50%_32%]"
        />
      </div>
    </footer>
  );
};
