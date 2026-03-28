interface ProgressBarProps {
  value: number; // 0-100
  color?: 'coral' | 'turquoise' | 'accent';
  showLabel?: boolean;
}

export function ProgressBar({ value, color = 'coral', showLabel = false }: ProgressBarProps) {
  const colors = {
    coral: 'from-coral to-coral-light',
    turquoise: 'from-turquoise to-turquoise-light',
    accent: 'from-accent to-yellow-300',
  };

  return (
    <div className="w-full">
      <div className="h-2 bg-neutral rounded-full overflow-hidden">
        <div
          className={`h-full bg-gradient-to-r ${colors[color]} rounded-full transition-all duration-500 relative`}
          style={{ width: `${Math.min(100, Math.max(0, value))}%` }}
        >
          <div className="absolute inset-0 animate-shimmer" />
        </div>
      </div>
      {showLabel && (
        <span className="text-xs text-text-tertiary mt-1 block text-right">{Math.round(value)}%</span>
      )}
    </div>
  );
}
