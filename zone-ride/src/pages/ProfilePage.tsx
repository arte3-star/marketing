import { Flame, Route, Hexagon, Calendar, Crown, ClipboardList, Settings, ChevronRight, Zap, LogOut } from 'lucide-react';
import { useAuthStore } from '@/stores/authStore';
import { useRideStore } from '@/stores/rideStore';
import { Card, StatBox, Badge, Button } from '@/components/ui';
import { formatDistance, formatPoints } from '@/lib/format';

export function ProfilePage() {
  const { user, stats, logout } = useAuthStore();
  const { rideHistory } = useRideStore();

  if (!user || !stats) return null;

  const planBadge = user.plan === 'pro' ? 'PRO' : user.plan === 'premium' ? 'PREMIUM' : 'FREE';
  const planVariant = user.plan === 'pro' ? 'accent' : user.plan === 'premium' ? 'coral' : 'neutral';

  return (
    <div className="h-full overflow-y-auto bg-bg-primary">
      <div className="p-4 pt-6 safe-area-pt">
        {/* Profile Header */}
        <div className="flex items-center gap-4 mb-6">
          <div className="w-16 h-16 rounded-full bg-gradient-to-br from-coral to-coral-light flex items-center justify-center text-2xl font-bold text-white">
            {user.username.charAt(0)}
          </div>
          <div className="flex-1">
            <div className="flex items-center gap-2">
              <h1 className={`text-xl font-bold ${user.plan === 'pro' ? 'text-accent' : ''}`}>{user.username}</h1>
              <Badge label={planBadge} variant={planVariant as 'accent' | 'coral' | 'neutral'} />
            </div>
            <p className="text-sm text-text-secondary mt-0.5">{user.email}</p>
            <p className="text-xs text-text-tertiary mt-0.5 capitalize">{user.vehicle_type.replace(/_/g, ' ')}</p>
          </div>
          <button className="p-2 text-text-tertiary hover:text-text-primary transition-colors" aria-label="Configuracoes">
            <Settings size={22} />
          </button>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-3 gap-2 mb-6">
          <StatBox icon={<Zap size={20} />} label="Pontos" value={formatPoints(stats.total_points)} iconColor="text-accent" />
          <StatBox icon={<Hexagon size={20} />} label="Territorios" value={stats.total_territories} iconColor="text-turquoise" />
          <StatBox icon={<Flame size={20} />} label="Streak" value={`${stats.streak_days}d`} iconColor="text-coral" />
        </div>
        <div className="grid grid-cols-3 gap-2 mb-6">
          <StatBox icon={<Route size={20} />} label="KM Total" value={formatDistance(stats.total_distance)} iconColor="text-coral" />
          <StatBox icon={<Calendar size={20} />} label="Rides" value={stats.total_rides} iconColor="text-text-secondary" />
          <StatBox icon={<Crown size={20} />} label="Rank" value={stats.rank ? `#${stats.rank}` : '-'} iconColor="text-accent" />
        </div>

        {/* Upgrade CTA (only if not PRO) */}
        {user.plan !== 'pro' && (
          <Card glow="accent" className="mb-6">
            <div className="flex items-center gap-3">
              <Crown size={24} className="text-accent" />
              <div className="flex-1">
                <p className="font-semibold text-sm">Upgrade para PRO</p>
                <p className="text-xs text-text-secondary">Territorios que nunca expiram, crews ilimitadas</p>
              </div>
              <ChevronRight size={18} className="text-text-tertiary" />
            </div>
          </Card>
        )}

        {/* Ride History */}
        <div className="mb-6">
          <div className="flex items-center gap-2 mb-3">
            <ClipboardList size={18} className="text-text-secondary" />
            <h2 className="font-semibold">Historico de Rides</h2>
          </div>
          {rideHistory.length === 0 ? (
            <Card padding="lg" className="text-center">
              <p className="text-text-tertiary text-sm">Nenhum ride registrado ainda.</p>
              <p className="text-text-tertiary text-xs mt-1">Comece seu primeiro ride no mapa!</p>
            </Card>
          ) : (
            <div className="space-y-2">
              {rideHistory.slice(0, 10).map((ride) => (
                <Card key={ride.id} padding="sm">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm font-semibold">{formatDistance(ride.distance_km)} em {Math.round(ride.duration_seconds / 60)}min</p>
                      <p className="text-xs text-text-tertiary">
                        {ride.territories_captured} territorios | {new Date(ride.started_at).toLocaleDateString('pt-BR')}
                      </p>
                    </div>
                    <div className="flex items-center gap-1">
                      <Zap size={14} className="text-accent" />
                      <span className="font-mono text-sm font-bold">{formatPoints(ride.points_earned)}</span>
                    </div>
                  </div>
                </Card>
              ))}
            </div>
          )}
        </div>

        {/* Logout */}
        <Button variant="ghost" fullWidth onClick={logout}>
          <span className="flex items-center justify-center gap-2"><LogOut size={18} /> Sair</span>
        </Button>

        <div className="h-8" />
      </div>
    </div>
  );
}
