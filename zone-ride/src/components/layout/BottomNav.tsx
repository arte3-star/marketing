import { useLocation, useNavigate } from 'react-router-dom';
import { Map, Trophy, Users, Calendar, User } from 'lucide-react';

const tabs = [
  { path: '/', icon: Map, label: 'Mapa' },
  { path: '/rankings', icon: Trophy, label: 'Ranking' },
  { path: '/crews', icon: Users, label: 'Crews' },
  { path: '/events', icon: Calendar, label: 'Eventos' },
  { path: '/profile', icon: User, label: 'Perfil' },
];

export function BottomNav() {
  const location = useLocation();
  const navigate = useNavigate();

  return (
    <nav className="fixed bottom-0 left-0 right-0 z-40 h-[72px] bg-bg-secondary/95 backdrop-blur-xl border-t border-white/5 safe-area-pb">
      <div className="flex items-center justify-around h-full max-w-lg mx-auto px-2">
        {tabs.map(({ path, icon: Icon, label }) => {
          const isActive = location.pathname === path;
          return (
            <button
              key={path}
              onClick={() => navigate(path)}
              className={`flex flex-col items-center gap-1 min-w-[56px] py-2 transition-colors ${
                isActive ? 'text-coral' : 'text-text-tertiary'
              }`}
              aria-label={label}
            >
              <div className="relative">
                <Icon size={24} strokeWidth={isActive ? 2.5 : 2} />
                {isActive && (
                  <div className="absolute -bottom-1.5 left-1/2 -translate-x-1/2 w-4 h-1 bg-coral rounded-full" />
                )}
              </div>
              {isActive && (
                <span className="text-[10px] font-semibold tracking-wide">{label}</span>
              )}
            </button>
          );
        })}
      </div>
    </nav>
  );
}
