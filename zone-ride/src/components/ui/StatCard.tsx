import type { ReactNode } from 'react';

interface StatCardProps {
  icon: ReactNode;
  label: string;
  value: string | number;
  iconColor?: string;
}

export function StatCard({ icon, label, value, iconColor = 'text-coral' }: StatCardProps) {
  return (
    <div className="bg-bg-card/80 backdrop-blur-xl border border-white/5 rounded-xl p-3 flex flex-col items-center gap-1">
      <div className={iconColor}>{icon}</div>
      <span className="font-mono text-lg font-bold text-text-primary">{value}</span>
      <span className="text-[10px] text-text-tertiary uppercase tracking-wider">{label}</span>
    </div>
  );
}
