import type { ReactNode, HTMLAttributes } from 'react';

interface CardProps extends HTMLAttributes<HTMLDivElement> {
  children: ReactNode;
  glow?: 'coral' | 'turquoise' | 'accent' | 'none';
  padding?: 'sm' | 'md' | 'lg';
}

export function Card({ children, glow = 'none', padding = 'md', className = '', ...props }: CardProps) {
  const glowStyles = {
    none: '',
    coral: 'shadow-[0_0_15px_rgba(255,107,107,0.15)]',
    turquoise: 'shadow-[0_0_15px_rgba(78,205,196,0.15)]',
    accent: 'shadow-[0_0_15px_rgba(255,230,109,0.15)]',
  };

  const paddings = {
    sm: 'p-3',
    md: 'p-4',
    lg: 'p-6',
  };

  return (
    <div
      className={`bg-bg-card/80 backdrop-blur-xl border border-white/5 rounded-2xl ${paddings[padding]} ${glowStyles[glow]} ${className}`}
      {...props}
    >
      {children}
    </div>
  );
}
