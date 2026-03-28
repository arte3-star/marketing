import { useState, useEffect } from 'react';
import { GameMap } from '@/components/map/GameMap';
import { MapHeader } from '@/components/map/MapHeader';
import { StartRideButton } from '@/components/ride/StartRideButton';
import { RidePanel } from '@/components/ride/RidePanel';
import { SimulateButton } from '@/components/ride/SimulateButton';
import { RideSummary } from '@/components/ride/RideSummary';
import { useRideStore } from '@/stores/rideStore';
import type { Ride } from '@/types';

export function MapPage() {
  const { isRiding } = useRideStore();
  const [completedRide, setCompletedRide] = useState<Ride | null>(null);

  // Watch for ride completion
  const rideHistory = useRideStore((s) => s.rideHistory);
  useEffect(() => {
    if (rideHistory.length > 0 && !isRiding) {
      setCompletedRide(rideHistory[0]);
    }
  }, [rideHistory.length, isRiding]);

  return (
    <div className="relative w-full h-full">
      <GameMap />
      <MapHeader />
      <SimulateButton />
      {!isRiding && <StartRideButton />}
      {isRiding && <RidePanel />}
      {completedRide && (
        <RideSummary ride={completedRide} onClose={() => setCompletedRide(null)} />
      )}
    </div>
  );
}
