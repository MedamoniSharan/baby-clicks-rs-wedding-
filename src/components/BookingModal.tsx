import React, { useEffect, useState } from 'react';
import { Calendar, CheckCircle2, MapPin, MessageCircle, Sparkles, X } from 'lucide-react';
import { EspressoShimmerButton, SoftGlassButton, cn } from './ui/Buttons';

const WHATSAPP_NUMBER = '919963081244';
const LOCATION_URL = 'https://maps.app.goo.gl/1eRiMqivaDg6QkXSA?g_st=ic';

export interface BookingModalProps {
  open: boolean;
  initialPackage?: string;
  onClose: () => void;
}

const PACKAGES = [
  { id: 'consultation', label: 'Free Studio Consultation', price: '$0' },
  { id: 'mini', label: 'Mini Milestone Session', price: '$249' },
  { id: 'maternity', label: 'Maternity Glow Session', price: '$449' },
  { id: 'newborn', label: 'Newborn & Family Heirloom', price: '$699' },
];

export const BookingModal: React.FC<BookingModalProps> = ({
  open,
  initialPackage = 'consultation',
  onClose,
}) => {
  const [selectedPkg, setSelectedPkg] = useState(initialPackage);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [dueDate, setDueDate] = useState('');
  const [notes, setNotes] = useState('');
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    setSelectedPkg(initialPackage);
    setSubmitted(false);
  }, [initialPackage, open]);

  if (!open) return null;

  const buildWhatsAppUrl = () => {
    const pkg = PACKAGES.find((p) => p.id === selectedPkg);
    const lines = [
      'Hi Baby Clicks Studio! I would like to book a session:',
      `• Session: ${pkg ? `${pkg.label} (${pkg.price})` : selectedPkg}`,
      name ? `• Name: ${name}` : '',
      email ? `• Email: ${email}` : '',
      dueDate ? `• Due Date / Baby Age: ${dueDate}` : '',
      notes ? `• Notes: ${notes}` : '',
    ].filter(Boolean);
    return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(lines.join('\n'))}`;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const url = buildWhatsAppUrl();
    window.open(url, '_blank', 'noopener,noreferrer');
    setSubmitted(true);
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#231112]/40 p-4 backdrop-blur-md"
      onClick={onClose}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-label="Reserve your photography session"
        className="relative w-full max-w-lg overflow-hidden rounded-[28px] border border-white/80 bg-gradient-to-b from-white via-[#FFF9FA] to-[#FDF1F4] p-7 shadow-[0_32px_80px_-20px_rgba(35,17,18,0.38)]"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          onClick={onClose}
          aria-label="Close modal"
          className="absolute right-5 top-5 flex h-8 w-8 items-center justify-center rounded-full bg-[#F5EBEE] text-[#231112] transition hover:bg-[#ECD8DE] cursor-pointer"
        >
          <X className="h-4 w-4" />
        </button>

        {submitted ? (
          <div className="py-8 text-center">
            <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-full bg-[#FCE6EC] text-[#B85B75]">
              <CheckCircle2 className="h-7 w-7" />
            </div>
            <h3 className="text-2xl font-semibold tracking-tight text-[#231112]">
              Redirecting to WhatsApp (9963081244)
            </h3>
            <p className="mx-auto mt-2.5 max-w-sm text-sm leading-relaxed text-[#7A696B]">
              Thank you{name ? `, ${name}` : ''}. Your session details are pre-filled for{' '}
              <span className="font-medium text-[#231112]">9963081244</span>. If WhatsApp did not
              open automatically, tap below:
            </p>
            <div className="mt-7 flex flex-wrap justify-center gap-3">
              <a
                href={buildWhatsAppUrl()}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full bg-[#25D366] px-6 py-3 text-[13.5px] font-medium text-white shadow-[0_10px_24px_-8px_rgba(37,211,102,0.5)] transition hover:brightness-95"
              >
                <MessageCircle className="h-4 w-4" />
                Chat on WhatsApp · 9963081244
              </a>
              <SoftGlassButton onClick={onClose}>
                Close
              </SoftGlassButton>
            </div>
          </div>
        ) : (
          <div>
            <div className="inline-flex items-center gap-1.5 rounded-full bg-[#FCEAF0] px-3 py-1 text-[11px] font-medium uppercase tracking-[0.12em] text-[#9E5268]">
              <Sparkles className="h-3 w-3" />
              Studio Reservation
            </div>
            <h3 className="mt-3 text-2xl font-semibold tracking-tight text-[#231112]">
              Reserve your session <span className="text-[#988789]">with Baby Clicks</span>
            </h3>
            <p className="mt-1.5 text-[13.5px] text-[#7D6C6E]">
              Warm 26°C studio, organic linen wraps, and unhurried golden-hour sessions.
            </p>

            <form onSubmit={handleSubmit} className="mt-5 space-y-4">
              <div>
                <label className="mb-1.5 block text-xs font-medium text-[#5D4C4E]">
                  Select Session
                </label>
                <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
                  {PACKAGES.map((pkg) => {
                    const active = selectedPkg === pkg.id;
                    return (
                      <button
                        type="button"
                        key={pkg.id}
                        onClick={() => setSelectedPkg(pkg.id)}
                        className={cn(
                          'flex items-center justify-between rounded-2xl border px-3.5 py-2.5 text-left text-xs transition-all cursor-pointer',
                          active
                            ? 'border-[#231112] bg-[#231112] text-white shadow-sm'
                            : 'border-[#EDE1E5] bg-white/80 text-[#231112] hover:border-[#DCA6B6]'
                        )}
                      >
                        <span className="font-medium pr-2">{pkg.label}</span>
                        <span className={active ? 'text-[#F5C5D2]' : 'text-[#988789]'}>
                          {pkg.price}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                <div>
                  <label className="mb-1 block text-xs font-medium text-[#5D4C4E]">
                    Parent Name
                  </label>
                  <input
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Sarah Jenkins"
                    className="w-full rounded-xl border border-[#EAE0E3] bg-white px-3.5 py-2.5 text-sm text-[#231112] placeholder:text-[#B3A4A6] focus:border-[#D68BA0] focus:outline-none"
                  />
                </div>
                <div>
                  <label className="mb-1 block text-xs font-medium text-[#5D4C4E]">
                    Email Address
                  </label>
                  <input
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="sarah@example.com"
                    className="w-full rounded-xl border border-[#EAE0E3] bg-white px-3.5 py-2.5 text-sm text-[#231112] placeholder:text-[#B3A4A6] focus:border-[#D68BA0] focus:outline-none"
                  />
                </div>
              </div>

              <div>
                <label className="mb-1 block text-xs font-medium text-[#5D4C4E]">
                  Estimated Due Date or Baby&apos;s Age
                </label>
                <div className="relative">
                  <Calendar className="pointer-events-none absolute left-3.5 top-3 h-4 w-4 text-[#A29193]" />
                  <input
                    value={dueDate}
                    onChange={(e) => setDueDate(e.target.value)}
                    placeholder="Due May 18 or Baby 7 days old"
                    className="w-full rounded-xl border border-[#EAE0E3] bg-white py-2.5 pl-10 pr-3.5 text-sm text-[#231112] placeholder:text-[#B3A4A6] focus:border-[#D68BA0] focus:outline-none"
                  />
                </div>
              </div>

              <div>
                <label className="mb-1 block text-xs font-medium text-[#5D4C4E]">
                  Notes or Wardrobe Wishes (Optional)
                </label>
                <textarea
                  rows={2}
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  placeholder="Blush silk gown, sibling portraits, natural window light..."
                  className="w-full resize-none rounded-xl border border-[#EAE0E3] bg-white px-3.5 py-2 text-sm text-[#231112] placeholder:text-[#B3A4A6] focus:border-[#D68BA0] focus:outline-none"
                />
              </div>

              <div className="flex flex-wrap items-center justify-between gap-3 pt-2">
                <div className="flex flex-wrap items-center gap-3">
                  <a
                    href={`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent('Hi Baby Clicks Studio! I would like to inquire about booking a photoshoot.')}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-xs font-medium text-[#1E8E49] hover:underline"
                  >
                    <MessageCircle className="h-3.5 w-3.5" />
                    Direct WhatsApp: 9963081244
                  </a>
                  <a
                    href={LOCATION_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 text-xs font-medium text-[#7D6C6E] hover:text-[#231112] hover:underline"
                  >
                    <MapPin className="h-3.5 w-3.5 text-[#B85B75]" />
                    Studio Map
                  </a>
                </div>
                <div className="flex items-center gap-2.5">
                  <SoftGlassButton type="button" onClick={onClose}>
                    Cancel
                  </SoftGlassButton>
                  <EspressoShimmerButton type="submit">
                    <MessageCircle className="h-3.5 w-3.5 text-[#7AE5A4]" />
                    Send on WhatsApp
                  </EspressoShimmerButton>
                </div>
              </div>
            </form>
          </div>
        )}
      </div>
    </div>
  );
};
