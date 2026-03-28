import { Settings, User } from 'lucide-react';
import { Hexagon, Zap } from 'lucide-react';
import { useAuthStore } from '@/stores/authStore';
import { formatPoints } from '@/lib/format';
import { useNavigate } from 'react-router-dom';

export function MapHeader() {
  const { stats } = useAuthStore();
  const navigate = useNavigate();

  return (
    <div className="absolute top-0 left-0 right-0 z-30 p-4 safe-area-pt">
      <div className="glass rounded-2xl px-4 py-3 flex items-center justify-between">
        <div className="flex items-center gap-4">
          <div className="flex items-center gap-1.5">
            <Hexagon size={16} className="text-turquoise" />
            <span className="font-mono text-sm font-bold">{stats?.total_territories || 0}</span>
          </div>
          <div className="flex items-center gap-1.5">
            <Zap size={16} className="text-accent" />
            <span className="font-mono text-sm font-bold">{formatPoints(stats?.total_points || 0)}</span>
          </div>
        </div>
        <div className="flex items-center gap-2">
          <button onClick={() => navigate('/profile')} className="p-2 text-text-tertiary hover:text-text-primary transition-colors" aria-label="Perfil">
            <User size={20} />
          </button>
          <button className="p-2 text-text-tertiary hover:text-text-primary transition-colors" aria-label="Configuracoes">
            <Settings size={20} />
          </button>
        </div>
      </div>
    </div>
  );
}
