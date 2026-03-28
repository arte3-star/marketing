interface BadgeProps {
  label: string;
  variant?: 'coral' | 'turquoise' | 'accent' | 'neutral';
}

export function Badge({ label, variant = 'coral' }: BadgeProps) {
  const styles = {
    coral: 'bg-coral/20 text-coral border-coral/30',
    turquoise: 'bg-turquoise/20 text-turquoise border-turquoise/30',
    accent: 'bg-accent/20 text-accent border-accent/30',
    neutral: 'bg-neutral/50 text-text-secondary border-white/10',
  };

  return (
    <span className={`inline-flex items-center px-2.5 py-0.5 text-xs font-semibold rounded-full border ${styles[variant]}`}>
      {label}
    </span>
  );
}
