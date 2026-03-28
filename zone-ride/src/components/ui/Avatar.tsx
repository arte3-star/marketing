interface AvatarProps {
  url?: string | null;
  name: string;
  size?: 'sm' | 'md' | 'lg';
  borderColor?: string;
}

export function Avatar({ url, name, size = 'md', borderColor }: AvatarProps) {
  const sizes = {
    sm: 'w-8 h-8 text-xs',
    md: 'w-10 h-10 text-sm',
    lg: 'w-16 h-16 text-xl',
  };

  const initials = name.split(' ').map(w => w[0]).join('').toUpperCase().slice(0, 2);

  if (url) {
    return (
      <img
        src={url}
        alt={name}
        className={`${sizes[size]} rounded-full object-cover ${borderColor ? `ring-2 ring-${borderColor}` : ''}`}
      />
    );
  }

  return (
    <div className={`${sizes[size]} rounded-full bg-gradient-to-br from-coral to-coral-light flex items-center justify-center font-bold text-white ${borderColor ? `ring-2` : ''}`}
      style={borderColor ? { boxShadow: `0 0 0 2px ${borderColor}` } : undefined}
    >
      {initials}
    </div>
  );
}
