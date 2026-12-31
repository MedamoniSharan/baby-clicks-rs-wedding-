import React, { useRef, useState } from 'react';
import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';
import { ArrowUpRight } from 'lucide-react';

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

interface ButtonBaseProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  children: React.ReactNode;
  className?: string;
}

/**
 * 21st.dev-inspired Dark Espresso Shimmer Button with subtle cursor spotlight & sweep sheen
 */
export function EspressoShimmerButton({
  children,
  className,
  onClick,
  ...props
}: ButtonBaseProps) {
  const btnRef = useRef<HTMLButtonElement>(null);
  const [spot, setSpot] = useState({ x: 50, y: 50, active: false });

  const handleMouseMove = (e: React.MouseEvent<HTMLButtonElement>) => {
    const rect = btnRef.current?.getBoundingClientRect();
    if (!rect) return;
    setSpot({
      x: ((e.clientX - rect.left) / rect.width) * 100,
      y: ((e.clientY - rect.top) / rect.height) * 100,
      active: true,
    });
  };

  return (
    <button
      ref={btnRef}
      onClick={onClick}
      onMouseMove={handleMouseMove}
      onMouseLeave={() => setSpot((s) => ({ ...s, active: false }))}
      className={cn(
        'group relative inline-flex items-center justify-center gap-2 overflow-hidden rounded-full',
        'bg-gradient-to-b from-[#2E181A] to-[#1D0D0E] px-6 py-3 text-[13.5px] font-medium tracking-[-0.01em] text-white',
        'shadow-[0_10px_24px_-8px_rgba(35,17,18,0.48),inset_0_1px_0_rgba(255,255,255,0.18)]',
        'transition-all duration-300 ease-out hover:-translate-y-0.5 hover:shadow-[0_16px_30px_-8px_rgba(35,17,18,0.55),inset_0_1px_0_rgba(255,255,255,0.28)]',
        'active:translate-y-0 active:scale-[0.98] cursor-pointer select-none',
        className
      )}
      {...props}
    >
      {/* Interactive cursor rose-gold spotlight */}
      <span
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 transition-opacity duration-300"
        style={{
          opacity: spot.active ? 1 : 0,
          background: `radial-gradient(120px circle at ${spot.x}% ${spot.y}%, rgba(244, 194, 208, 0.28), transparent 70%)`,
        }}
      />
      {/* Periodic subtle shimmer beam */}
      <span
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-0 left-0 w-1/3 bg-gradient-to-r from-transparent via-white/15 to-transparent opacity-0 group-hover:opacity-100 animate-shimmer-sweep"
      />
      <span className="relative z-10 flex items-center gap-2">{children}</span>
    </button>
  );
}

/**
 * 21st.dev-inspired Interactive Spotlight Outline Button (White/Frosted Pill)
 */
export function SoftGlassButton({
  children,
  className,
  onClick,
  ...props
}: ButtonBaseProps) {
  const btnRef = useRef<HTMLButtonElement>(null);
  const [spot, setSpot] = useState({ x: 50, y: 50, active: false });

  const handleMouseMove = (e: React.MouseEvent<HTMLButtonElement>) => {
    const rect = btnRef.current?.getBoundingClientRect();
    if (!rect) return;
    setSpot({
      x: ((e.clientX - rect.left) / rect.width) * 100,
      y: ((e.clientY - rect.top) / rect.height) * 100,
      active: true,
    });
  };

  return (
    <button
      ref={btnRef}
      onClick={onClick}
      onMouseMove={handleMouseMove}
      onMouseLeave={() => setSpot((s) => ({ ...s, active: false }))}
      className={cn(
        'group relative inline-flex items-center justify-center gap-2 overflow-hidden rounded-full',
        'bg-white/95 px-6 py-3 text-[13.5px] font-medium tracking-[-0.01em] text-[#231112]',
        'border border-[#ECE3E6] shadow-[0_6px_18px_-6px_rgba(35,17,18,0.08)]',
        'transition-all duration-300 ease-out hover:-translate-y-0.5 hover:border-[#E3B8C5] hover:shadow-[0_12px_26px_-8px_rgba(180,108,128,0.2)]',
        'active:translate-y-0 active:scale-[0.98] cursor-pointer select-none',
        className
      )}
      {...props}
    >
      <span
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 transition-opacity duration-300"
        style={{
          opacity: spot.active ? 1 : 0,
          background: `radial-gradient(110px circle at ${spot.x}% ${spot.y}%, rgba(242, 198, 211, 0.35), transparent 70%)`,
        }}
      />
      <span className="relative z-10 flex items-center gap-1.5">{children}</span>
    </button>
  );
}

/**
 * 21st.dev-inspired Blush Pill CTA with sliding dark circular icon badge (Header & Footer)
 */
interface BadgePillButtonProps extends ButtonBaseProps {
  icon?: React.ReactNode;
}

export function BadgePillButton({
  children,
  icon,
  className,
  onClick,
  ...props
}: BadgePillButtonProps) {
  return (
    <button
      onClick={onClick}
      className={cn(
        'group relative inline-flex items-center gap-2.5 rounded-full',
        'bg-gradient-to-r from-[#F9E3E9] via-[#F4CDD8] to-[#EBB7C6] p-1 pl-4 pr-1',
        'text-[13px] font-medium text-[#231112] border border-[#F2CAD6]/70',
        'shadow-[0_6px_20px_-6px_rgba(209,134,155,0.45),inset_0_1px_0_rgba(255,255,255,0.75)]',
        'transition-all duration-300 ease-out hover:-translate-y-0.5 hover:shadow-[0_12px_26px_-6px_rgba(209,134,155,0.6)]',
        'active:translate-y-0 active:scale-[0.98] cursor-pointer select-none',
        className
      )}
      {...props}
    >
      <span className="tracking-[-0.01em]">{children}</span>
      <span className="relative flex h-7 w-7 items-center justify-center overflow-hidden rounded-full bg-[#241213] text-white shadow-sm transition-transform duration-300 group-hover:scale-105">
        <span className="flex items-center justify-center transition-transform duration-300 group-hover:-translate-y-5 group-hover:translate-x-5">
          {icon ?? <ArrowUpRight className="h-3.5 w-3.5" />}
        </span>
        <span
          aria-hidden="true"
          className="absolute flex items-center justify-center translate-y-5 -translate-x-5 transition-transform duration-300 group-hover:translate-y-0 group-hover:translate-x-0"
        >
          {icon ?? <ArrowUpRight className="h-3.5 w-3.5" />}
        </span>
      </span>
    </button>
  );
}

/**
 * Soft Rose Pill Button (Footer Newsletter & Card 1 white pill)
 */
export function RosePillButton({
  children,
  className,
  onClick,
  ...props
}: ButtonBaseProps) {
  return (
    <button
      onClick={onClick}
      className={cn(
        'group relative inline-flex items-center justify-center gap-2 overflow-hidden rounded-full',
        'bg-gradient-to-r from-[#F3C5D1] to-[#E6AAB9] px-5 py-2.5 text-[13px] font-medium text-[#231112]',
        'shadow-[0_8px_20px_-6px_rgba(212,138,158,0.5),inset_0_1px_0_rgba(255,255,255,0.65)]',
        'transition-all duration-300 hover:-translate-y-0.5 hover:brightness-[1.03] active:scale-[0.98] cursor-pointer',
        className
      )}
      {...props}
    >
      <span
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-0 left-0 w-1/3 bg-gradient-to-r from-transparent via-white/35 to-transparent opacity-0 group-hover:opacity-100 animate-shimmer-sweep"
      />
      <span className="relative z-10 flex items-center gap-1.5">{children}</span>
    </button>
  );
}
