import type { GeoPoint } from '@/types';

// Haversine distance between two points in meters
export function getDistance(p1: GeoPoint, p2: GeoPoint): number {
  const R = 6371000;
  const dLat = toRad(p2.lat - p1.lat);
  const dLng = toRad(p2.lng - p1.lng);
  const a =
    Math.sin(dLat / 2) * Math.sin(dLat / 2) +
    Math.cos(toRad(p1.lat)) * Math.cos(toRad(p2.lat)) *
    Math.sin(dLng / 2) * Math.sin(dLng / 2);
  const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
  return R * c;
}

function toRad(deg: number): number {
  return deg * (Math.PI / 180);
}

// Total path distance in km
export function getPathDistance(path: GeoPoint[]): number {
  let total = 0;
  for (let i = 1; i < path.length; i++) {
    total += getDistance(path[i - 1], path[i]);
  }
  return total / 1000;
}

// Shoelace formula for polygon area in m²
export function calculatePolygonArea(coords: GeoPoint[]): number {
  if (coords.length < 3) return 0;

  // Convert to meters using local projection
  const centerLat = coords.reduce((s, c) => s + c.lat, 0) / coords.length;
  const metersPerDegreeLat = 111319.9;
  const metersPerDegreeLng = 111319.9 * Math.cos(toRad(centerLat));

  const projected = coords.map(c => ({
    x: (c.lng - coords[0].lng) * metersPerDegreeLng,
    y: (c.lat - coords[0].lat) * metersPerDegreeLat,
  }));

  let area = 0;
  for (let i = 0; i < projected.length; i++) {
    const j = (i + 1) % projected.length;
    area += projected[i].x * projected[j].y;
    area -= projected[j].x * projected[i].y;
  }
  return Math.abs(area / 2);
}

// Check if polygon is self-intersecting
export function isSelfIntersecting(coords: GeoPoint[]): boolean {
  const n = coords.length;
  if (n < 4) return false;

  for (let i = 0; i < n - 1; i++) {
    for (let j = i + 2; j < n - 1; j++) {
      if (i === 0 && j === n - 2) continue;
      if (segmentsIntersect(coords[i], coords[i + 1], coords[j], coords[j + 1])) {
        return true;
      }
    }
  }
  return false;
}

function segmentsIntersect(a: GeoPoint, b: GeoPoint, c: GeoPoint, d: GeoPoint): boolean {
  const det = (b.lng - a.lng) * (d.lat - c.lat) - (b.lat - a.lat) * (d.lng - c.lng);
  if (Math.abs(det) < 1e-10) return false;

  const t = ((c.lng - a.lng) * (d.lat - c.lat) - (c.lat - a.lat) * (d.lng - c.lng)) / det;
  const u = ((c.lng - a.lng) * (b.lat - a.lat) - (c.lat - a.lat) * (b.lng - a.lng)) / det;

  return t > 0 && t < 1 && u > 0 && u < 1;
}

// Check if a polygon is closed (endpoint near start)
export function isPolygonClosed(path: GeoPoint[], toleranceMeters: number = 50): boolean {
  if (path.length < 10) return false;
  return getDistance(path[0], path[path.length - 1]) < toleranceMeters;
}

// Calculate points for a capture
export function calculateCapturePoints(distanceKm: number, areaM2: number): {
  base_points: number;
  efficiency_bonus: number;
  total: number;
} {
  const base_points = (distanceKm * 100) + (areaM2 * 0.1);
  const efficiency_bonus = (distanceKm > 2 && areaM2 < 10000) ? 0.25 : 0;
  const total = Math.round(base_points * (1 + efficiency_bonus));
  return { base_points: Math.round(base_points), efficiency_bonus, total };
}

// Validate speed for vehicle type
export function validateSpeed(
  speed: number,
  vehicleLimits: { min: number; max: number; optimal: { min: number; max: number } }
): { valid: boolean; multiplier: number } {
  if (speed < vehicleLimits.min || speed > vehicleLimits.max) {
    return { valid: false, multiplier: 0 };
  }
  if (speed >= vehicleLimits.optimal.min && speed <= vehicleLimits.optimal.max) {
    return { valid: true, multiplier: 1.0 };
  }
  return { valid: true, multiplier: 0.5 };
}

// Generate a random point near a given point (for simulation)
export function randomNearbyPoint(center: GeoPoint, radiusMeters: number = 100): GeoPoint {
  const angle = Math.random() * 2 * Math.PI;
  const distance = Math.random() * radiusMeters;
  const dLat = (distance * Math.cos(angle)) / 111319.9;
  const dLng = (distance * Math.sin(angle)) / (111319.9 * Math.cos(toRad(center.lat)));
  return {
    lat: center.lat + dLat,
    lng: center.lng + dLng,
    timestamp: Date.now(),
  };
}

// Generate a simulated ride path that forms a closed polygon
export function generateSimulatedPath(center: GeoPoint, numPoints: number = 12, radiusMeters: number = 200): GeoPoint[] {
  const path: GeoPoint[] = [];
  for (let i = 0; i <= numPoints; i++) {
    const angle = (i / numPoints) * 2 * Math.PI;
    const jitter = 0.7 + Math.random() * 0.6; // 70-130% of radius
    const r = radiusMeters * jitter;
    const dLat = (r * Math.cos(angle)) / 111319.9;
    const dLng = (r * Math.sin(angle)) / (111319.9 * Math.cos(toRad(center.lat)));
    path.push({
      lat: center.lat + dLat,
      lng: center.lng + dLng,
      timestamp: Date.now() + i * 3000,
    });
  }
  // Close the polygon
  path[path.length - 1] = { ...path[0], timestamp: Date.now() + numPoints * 3000 };
  return path;
}
