import React from 'react';
import { clsx } from 'clsx';
import { twMerge } from 'tailwind-merge';

export interface CardProps extends React.HTMLAttributes<HTMLDivElement> {
  glass?: boolean;
  hoverEffect?: boolean;
}

export const Card: React.FC<CardProps> = ({
  children,
  glass = false,
  hoverEffect = true,
  className,
  ...props
}) => {
  const baseStyles = 'rounded-3xl border transition-all duration-300 overflow-hidden';
  
  const glassStyles = glass 
    ? 'glass-panel' 
    : 'bg-surface-container-lowest border-outline-variant/40 shadow-sm';

  const hoverStyles = hoverEffect 
    ? 'hover:shadow-xl hover:border-primary/30 hover:-translate-y-0.5' 
    : '';

  return (
    <div className={twMerge(clsx(baseStyles, glassStyles, hoverStyles, className))} {...props}>
      {children}
    </div>
  );
};
