import React from 'react';
import { cn } from './ui/Buttons';

interface BrandMarkProps {
  className?: string;
  size?: 'sm' | 'md' | 'lg';
}

export const BrandMark: React.FC<BrandMarkProps> = ({
  className,
  size = 'md',
}) => {
  const heightClasses = {
    sm: 'h-9',
    md: 'h-11 sm:h-12',
    lg: 'h-14 sm:h-16',
  };

  return (
    <div className={cn('inline-flex items-center select-none', className)}>
      <img
        src="/images/baby-clicks-logo.png"
        alt="Baby Clicks Studio — Newborn & Maternity Photography"
        className={cn(
          'w-auto object-contain drop-shadow-[0_2px_8px_rgba(35,17,18,0.06)]',
          heightClasses[size]
        )}
      />
    </div>
  );
};
