import React from 'react';
import { Clock, ExternalLink, MapPin, MessageCircle, Phone } from 'lucide-react';
import { EspressoShimmerButton, SoftGlassButton } from './ui/Buttons';

const LOCATION_URL = 'https://maps.app.goo.gl/1eRiMqivaDg6QkXSA?g_st=ic';
const EMBED_MAP_URL =
  'https://maps.google.com/maps?q=Baby+Clicks+Studio+Vijayawada+Enikepadu+Prasadampadu+Andhra+Pradesh+521108&t=&z=16&ie=UTF8&iwloc=&output=embed';
const WHATSAPP_URL =
  'https://wa.me/919963081244?text=Hi%20Baby%20Clicks%20Studio!%20I%20would%20like%20directions%20or%20to%20book%20a%20studio%20visit.';

export const LocationMapSection: React.FC = () => {
  return (
    <section
      aria-label="Studio Location Map"
      className="relative bg-gradient-to-b from-white via-[#F6F3F2] to-[#EDECEB] py-14 sm:py-20 text-[#231112]"
    >
      <div className="mx-auto max-w-[1200px] px-5 sm:px-8">
        <div className="grid grid-cols-1 items-center gap-8 rounded-[30px] border border-black/[0.05] bg-white/80 p-6 backdrop-blur-md shadow-[0_24px_60px_-24px_rgba(35,17,18,0.12)] sm:p-10 lg:grid-cols-12 lg:gap-10">
          {/* Left: Studio Address & Directions */}
          <div className="lg:col-span-5">
            <p className="text-[10.5px] font-semibold uppercase tracking-[0.2em] text-[#9A898B]">
              Visit Our Studio
            </p>
            <h2 className="mt-2.5 font-serif text-[30px] sm:text-[38px] font-normal leading-[1.1] tracking-[-0.02em] text-[#231112]">
              Find us in <span className="text-[#9A898B]">Vijayawada</span>
            </h2>

            <div className="mt-5 space-y-3.5 text-[13.5px] leading-relaxed text-[#5A494B]">
              <div className="flex items-start gap-2.5">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#B85B75]" />
                <p>
                  <strong className="font-semibold text-[#231112]">
                    Baby Clicks Studio — Maternity &amp; Baby Photoshoot
                  </strong>
                  <br />
                  NH-16, near Alankar Sweets &amp; Bakers, Enikepadu, Prasadampadu, Vijayawada,
                  Andhra Pradesh 521108
                </p>
              </div>

              <div className="flex items-center gap-2.5">
                <Clock className="h-4 w-4 shrink-0 text-[#B85B75]" />
                <span>Open Daily · 10:00 AM – 8:00 PM (By Appointment)</span>
              </div>

              <div className="flex items-center gap-2.5">
                <Phone className="h-4 w-4 shrink-0 text-[#B85B75]" />
                <a href="tel:9963081244" className="font-medium text-[#231112] hover:underline">
                  +91 99630 81244
                </a>
              </div>
            </div>

            <div className="mt-7 flex flex-wrap items-center gap-3">
              <a href={LOCATION_URL} target="_blank" rel="noopener noreferrer">
                <EspressoShimmerButton type="button">
                  <span>Get Directions</span>
                  <ExternalLink className="h-3.5 w-3.5" />
                </EspressoShimmerButton>
              </a>
              <a href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer">
                <SoftGlassButton type="button">
                  <MessageCircle className="h-3.5 w-3.5 text-[#1E9E51]" />
                  <span>WhatsApp Studio</span>
                </SoftGlassButton>
              </a>
            </div>
          </div>

          {/* Right: Embedded Interactive Google Map */}
          <div className="lg:col-span-7">
            <div className="overflow-hidden rounded-[22px] border-[4px] border-white bg-[#EAE6E8] shadow-[0_18px_46px_-14px_rgba(35,17,18,0.2)]">
              <iframe
                title="Baby Clicks Studio Vijayawada Location Map"
                src={EMBED_MAP_URL}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="block h-[300px] w-full border-0 sm:h-[360px]"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
