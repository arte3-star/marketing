import { useEffect, useRef } from 'react';
import { Square } from 'lucide-react';
import { useRideStore } from '@/stores/rideStore';
import { formatDistance, formatDuration, formatSpeed, formatPoints } from '@/lib/format';

export function RidePanel() {
  const { isRiding, currentSpeed, elapsedSeconds, totalDistance, currentPoints, tick } = useRideStore();
  const intervalRef = useRef<ReturnType<typeof setInterval> | null>(null);

  useEffect(() => {
    if (isRiding) {
      intervalRef.current = setInterval(() => tick(), 1000);
    }
    return () => {
      if (intervalRef.current) clearInterval(intervalRef.current);
    };
  }, [isRiding, tick]);

  if (!isRiding) return null;

  return (
    <div className="absolute bottom-0 left-0 right-0 z-30 p-4">
      <div className="glass rounded-2xl p-4">
        <div className="grid grid-cols-2 gap-4 mb-4">
          <div className="text-center">
            <p className="text-[11px] text-text-tertiary uppercase tracking-wider">Distancia</p>
            <p className="font-mono text-2xl font-bold">{formatDistance(totalDistance)}</p>
          </div>
          <div className="text-center">
            <p className="text-[11px] text-text-tertiary uppercase tracking-wider">Tempo</p>
            <p className="font-mono text-2xl font-bold">{formatDuration(elapsedSeconds)}</p>
          </div>
          <div className="text-center">
            <p className="text-[11px] text-text-tertiary uppercase tracking-wider">Velocidade</p>
            <p className="font-mono text-2xl font-bold">{formatSpeed(currentSpeed)}</p>
          </div>
          <div className="text-center">
            <p className="text-[11px] text-text-tertiary uppercase tracking-wider">Pontos</p>
            <p className="font-mono text-2xl font-bold text-accent">{formatPoints(currentPoints)}</p>
          </div>
        </div>
        <button
          onClick={() => useRideStore.getState().stopRide()}
          className="w-full flex items-center justify-center gap-2 py-3 border border-turquoise text-turquoise font-semibold uppercase tracking-wide rounded-xl hover:bg-turquoise/10 transition-all active:scale-[0.98]"
        >
          <Square size={18} fill="currentColor" />
          Parar Ride
        </button>
      </div>
    </div>
  );
}
