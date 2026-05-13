import type { ReactNode } from 'react';

interface CardProps {
  children: ReactNode;
  className?: string;
}

export function Card({ children, className = '' }: CardProps) {
  return (
    <section className={`rounded-[2rem] border border-white/70 bg-white/85 shadow-2xl shadow-slate-200/70 backdrop-blur ${className}`}>
      {children}
    </section>
  );
}
