import { useState } from 'react';
import { Crosshair } from 'lucide-react';
import { useRideStore } from '@/stores/rideStore';
import { useMapStore } from '@/stores/mapStore';
import { generateSimulatedPath, calculatePolygonArea, calculateCapturePoints } from '@/lib/geo';
import { showToast } from '@/components/ui/Toast';
import type { GeoPoint, Territory } from '@/types';

export function SimulateButton() {
  const { isRiding, startRide, addPoint } = useRideStore();
  const { center, addTerritory, setUserLocation } = useMapStore();
  const [simulating, setSimulating] = useState(false);

  const handleSimulate = async () => {
    if (simulating) return;
    setSimulating(true);

    // Start a ride if not riding
    if (!isRiding) {
      startRide();
    }

    const centerPoint: GeoPoint = { lat: center[0], lng: center[1], timestamp: Date.now() };
    const path = generateSimulatedPath(centerPoint, 16, 150);

    // Add points one by one with delay
    for (let i = 0; i < path.length; i++) {
      const point = { ...path[i], speed: 15 + Math.random() * 10 };
      addPoint(point);
      setUserLocation(point);
      await new Promise((r) => setTimeout(r, 200));
    }

    // Calculate area and capture
    const area = calculatePolygonArea(path);
    if (area >= 2500 && area <= 50000) {
      const { total } = calculateCapturePoints(2.0, area);
      const territory: Territory = {
        id: crypto.randomUUID(),
        user_id: 'demo-user-001',
        crew_id: null,
        polygon: path,
        area_m2: area,
        points: total,
        captured_at: new Date().toISOString(),
        last_visit: new Date().toISOString(),
        visit_count: 1,
        expires_at: null,
      };
      addTerritory(territory);

      // Also add to ride store captured territories
      useRideStore.getState().checkPolygonClosure();

      showToast(`Territorio capturado! +${total} pts (${Math.round(area)}m2)`, 'conquest');
    } else {
      showToast(`Area: ${Math.round(area)}m2 - Fora dos limites (2.500-50.000m2)`, 'error');
    }

    setSimulating(false);
  };

  return (
    <button
      onClick={handleSimulate}
      disabled={simulating}
      className="absolute top-24 right-4 z-30 p-3 glass rounded-xl text-turquoise hover:text-turquoise-light transition-colors disabled:opacity-50"
      aria-label="Simular GPS"
      title="Simular ride (DEV)"
    >
      <Crosshair size={20} className={simulating ? 'animate-spin' : ''} />
    </button>
  );
}
