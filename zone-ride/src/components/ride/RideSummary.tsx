import { X, Share, Camera, Route, Clock, Zap, Hexagon, Gauge } from 'lucide-react';
import type { Ride } from '@/types';
import { formatDistance, formatDuration, formatSpeed, formatPoints } from '@/lib/format';
import { Card, StatBox, Button } from '@/components/ui';

interface RideSummaryProps {
  ride: Ride;
  onClose: () => void;
}

export function RideSummary({ ride, onClose }: RideSummaryProps) {
  return (
    <div className="fixed inset-0 z-50 flex items-end sm:items-center justify-center">
      <div className="absolute inset-0 bg-bg-primary/80" onClick={onClose} />
      <div className="relative w-full max-w-lg bg-bg-card border border-white/5 rounded-t-3xl sm:rounded-3xl max-h-[85vh] overflow-y-auto">
        <div className="flex justify-center pt-3 sm:hidden">
          <div className="w-10 h-1 bg-text-tertiary rounded-full" />
        </div>
        <div className="p-6">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-xl font-bold">Resumo do Ride</h2>
            <button onClick={onClose} className="p-2 text-text-tertiary hover:text-text-primary" aria-label="Fechar">
              <X size={20} />
            </button>
          </div>

          <div className="grid grid-cols-2 gap-3 mb-6">
            <StatBox icon={<Route size={20} />} label="Distancia" value={formatDistance(ride.distance_km)} iconColor="text-coral" />
            <StatBox icon={<Clock size={20} />} label="Tempo" value={formatDuration(ride.duration_seconds)} iconColor="text-turquoise" />
            <StatBox icon={<Gauge size={20} />} label="Vel. Media" value={formatSpeed(ride.avg_speed)} iconColor="text-text-secondary" />
            <StatBox icon={<Hexagon size={20} />} label="Territorios" value={ride.territories_captured} iconColor="text-turquoise" />
          </div>

          <Card glow="accent" className="mb-6 text-center">
            <div className="flex items-center justify-center gap-2 mb-1">
              <Zap size={24} className="text-accent" />
              <span className="font-mono text-3xl font-bold text-accent">{formatPoints(ride.points_earned)}</span>
            </div>
            <p className="text-sm text-text-secondary">pontos ganhos</p>
          </Card>

          <div className="flex gap-3">
            <Button variant="secondary" size="md" fullWidth>
              <span className="flex items-center justify-center gap-2"><Camera size={18} /> Foto</span>
            </Button>
            <Button variant="primary" size="md" fullWidth>
              <span className="flex items-center justify-center gap-2"><Share size={18} /> Compartilhar</span>
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}
