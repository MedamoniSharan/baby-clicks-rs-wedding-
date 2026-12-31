import React, { useEffect, useState } from 'react';
import { Calendar, CheckCircle2, Heart, Sparkles, X } from 'lucide-react';
import { EspressoShimmerButton, SoftGlassButton, cn } from './ui/Buttons';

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

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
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
              Your studio request is reserved
            </h3>
            <p className="mx-auto mt-2.5 max-w-sm text-sm leading-relaxed text-[#7A696B]">
              Thank you{name ? `, ${name}` : ''}. Our lead newborn &amp; maternity photographer will
              send our warm studio prep guide and available dates to{' '}
              <span className="font-medium text-[#231112]">{email || 'your email'}</span> within 24
              hours.
            </p>
            <div className="mt-7 flex justify-center">
              <EspressoShimmerButton onClick={onClose}>
                Back to Baby Clicks Studio
              </EspressoShimmerButton>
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
                    placeholder="e.g., Due May 18 or Baby is 7 days old"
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

              <div className="flex items-center justify-end gap-3 pt-2">
                <SoftGlassButton type="button" onClick={onClose}>
                  Cancel
                </SoftGlassButton>
                <EspressoShimmerButton type="submit">
                  <Heart className="h-3.5 w-3.5 text-[#F4B9C9]" />
                  Confirm Request
                </EspressoShimmerButton>
              </div>
            </form>
          </div>
        )}
      </div>
    </div>
  );
};
