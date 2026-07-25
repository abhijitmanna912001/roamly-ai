import React from 'react';
import { clsx } from 'clsx';
import { twMerge } from 'tailwind-merge';

export interface BadgeProps extends React.HTMLAttributes<HTMLSpanElement> {
  variant?: 'primary' | 'secondary' | 'tertiary' | 'outline' | 'surface';
  icon?: string;
}

export const Badge: React.FC<BadgeProps> = ({
  children,
  variant = 'secondary',
  icon,
  className,
  ...props
}) => {
  const baseStyles = 'inline-flex items-center gap-1.5 px-3 py-1 rounded-full font-label-sm text-xs font-medium tracking-wide';

  const variantStyles = {
    primary: 'bg-primary-container text-on-primary-container',
    secondary: 'bg-secondary-fixed text-on-secondary-fixed',
    tertiary: 'bg-tertiary-fixed text-on-tertiary-fixed',
    outline: 'border border-outline-variant text-on-surface-variant bg-surface-container-lowest',
    surface: 'bg-surface-container text-on-surface',
  };

  return (
    <span className={twMerge(clsx(baseStyles, variantStyles[variant], className))} {...props}>
      {icon && <span className="material-symbols-outlined text-[14px]">{icon}</span>}
      {children}
    </span>
  );
};
