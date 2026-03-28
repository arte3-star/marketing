import { Play } from 'lucide-react';
import { useRideStore } from '@/stores/rideStore';

export function StartRideButton() {
  const { isRiding, startRide } = useRideStore();

  if (isRiding) return null;

  return (
    <div className="absolute bottom-6 left-1/2 -translate-x-1/2 z-30">
      <button
        onClick={startRide}
        className="flex items-center gap-3 px-8 py-4 bg-gradient-to-br from-coral to-coral-light text-white font-bold uppercase tracking-wider text-lg rounded-2xl shadow-[0_4px_25px_rgba(255,107,107,0.5)] animate-pulse-glow hover:scale-105 transition-transform active:scale-[0.98]"
      >
        <Play size={24} fill="currentColor" />
        Start Ride
      </button>
    </div>
  );
}
