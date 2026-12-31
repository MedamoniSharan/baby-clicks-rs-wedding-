import React from 'react';
import { cn } from './ui/Buttons';

interface BrandMarkProps {
  className?: string;
  size?: 'sm' | 'md' | 'lg' | 'xl';
}

export const BrandMark: React.FC<BrandMarkProps> = ({
  className,
  size = 'md',
}) => {
  const heightClasses = {
    sm: 'h-14 sm:h-16',
    md: 'h-[64px] sm:h-[82px]',
    lg: 'h-20 sm:h-24',
    xl: 'h-28 sm:h-36 md:h-40',
  };

  return (
    <div className={cn('inline-flex items-center shrink-0 select-none', className)}>
      <img
        src="/images/baby-clicks-logo.png"
        alt="Baby Clicks Studio — Newborn & Maternity Photography"
        className={cn(
          'w-auto max-w-none object-contain drop-shadow-[0_2px_10px_rgba(35,17,18,0.08)]',
          heightClasses[size]
        )}
      />
    </div>
  );
};
