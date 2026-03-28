import { useEffect, useRef } from 'react';
import { MapContainer, TileLayer, Polygon, Polyline, Circle, useMap } from 'react-leaflet';
import type { Map as LeafletMap } from 'leaflet';
import 'leaflet/dist/leaflet.css';
import { useMapStore } from '@/stores/mapStore';
import { useRideStore } from '@/stores/rideStore';

function MapController() {
  const map = useMap();
  const { center, zoom, isFollowingUser, userLocation } = useMapStore();

  useEffect(() => {
    if (isFollowingUser && userLocation) {
      map.setView([userLocation.lat, userLocation.lng], zoom, { animate: true });
    }
  }, [userLocation, isFollowingUser, map, zoom]);

  useEffect(() => {
    map.setView(center, zoom, { animate: true });
  }, [center, zoom, map]);

  return null;
}

export function GameMap() {
  const mapRef = useRef<LeafletMap | null>(null);
  const { center, zoom, territories, userLocation } = useMapStore();
  const { currentPath, isRiding, capturedTerritories } = useRideStore();

  const tileUrl = 'https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png';

  return (
    <MapContainer
      center={center}
      zoom={zoom}
      className="w-full h-full"
      zoomControl={false}
      ref={mapRef}
    >
      <TileLayer url={tileUrl} />
      <MapController />

      {/* Existing territories */}
      {territories.map((t) => (
        <Polygon
          key={t.id}
          positions={t.polygon.map((p) => [p.lat, p.lng] as [number, number])}
          pathOptions={{
            color: t.user_id === 'demo-user-001' ? '#FF6B6B' : '#4ECDC4',
            fillColor: t.user_id === 'demo-user-001' ? '#FF6B6B' : '#4ECDC4',
            fillOpacity: 0.3,
            weight: 2,
          }}
        />
      ))}

      {/* Captured territories during current ride */}
      {capturedTerritories.map((t, i) => (
        <Polygon
          key={`captured-${i}`}
          positions={t.polygon.map((p) => [p.lat, p.lng] as [number, number])}
          pathOptions={{
            color: '#FF6B6B',
            fillColor: '#FF6B6B',
            fillOpacity: 0.5,
            weight: 3,
          }}
        />
      ))}

      {/* Current ride path */}
      {isRiding && currentPath.length > 1 && (
        <Polyline
          positions={currentPath.map((p) => [p.lat, p.lng] as [number, number])}
          pathOptions={{
            color: '#FF6B6B',
            weight: 4,
            opacity: 0.9,
          }}
        />
      )}

      {/* User location */}
      {userLocation && (
        <Circle
          center={[userLocation.lat, userLocation.lng]}
          radius={8}
          pathOptions={{
            color: '#4ECDC4',
            fillColor: '#4ECDC4',
            fillOpacity: 1,
            weight: 3,
          }}
        />
      )}
    </MapContainer>
  );
}
