import type { ReactNode } from 'react';

interface StatBoxProps {
  icon: ReactNode;
  label: string;
  value: string | number;
  iconColor?: string;
}

export function StatBox({ icon, label, value, iconColor = 'text-coral' }: StatBoxProps) {
  return (
    <div className="flex flex-col items-center gap-1 p-3 bg-bg-secondary rounded-xl border border-white/5">
      <span className={iconColor}>{icon}</span>
      <span className="font-mono text-lg font-bold text-text-primary">{value}</span>
      <span className="text-[11px] text-text-tertiary uppercase tracking-wider">{label}</span>
    </div>
  );
}
