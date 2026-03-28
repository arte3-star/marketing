import { create } from 'zustand';
import type { GeoPoint, Ride } from '@/types';
import { getPathDistance, calculatePolygonArea, isPolygonClosed, isSelfIntersecting, calculateCapturePoints } from '@/lib/geo';

interface CapturedTerritory {
  polygon: GeoPoint[];
  area_m2: number;
  points: number;
}

interface RideState {
  isRiding: boolean;
  isPaused: boolean;
  currentPath: GeoPoint[];
  currentSpeed: number;
  elapsedSeconds: number;
  totalDistance: number;
  currentPoints: number;
  capturedTerritories: CapturedTerritory[];
  rideHistory: Ride[];

  startRide: () => void;
  stopRide: () => Ride | null;
  pauseRide: () => void;
  resumeRide: () => void;
  addPoint: (point: GeoPoint) => void;
  tick: () => void;
  checkPolygonClosure: () => CapturedTerritory | null;
  reset: () => void;
}

export const useRideStore = create<RideState>((set, get) => ({
  isRiding: false,
  isPaused: false,
  currentPath: [],
  currentSpeed: 0,
  elapsedSeconds: 0,
  totalDistance: 0,
  currentPoints: 0,
  capturedTerritories: [],
  rideHistory: [],

  startRide: () => set({
    isRiding: true,
    isPaused: false,
    currentPath: [],
    currentSpeed: 0,
    elapsedSeconds: 0,
    totalDistance: 0,
    currentPoints: 0,
    capturedTerritories: [],
  }),

  stopRide: () => {
    const state = get();
    if (!state.isRiding) return null;

    const ride: Ride = {
      id: crypto.randomUUID(),
      user_id: 'demo-user-001',
      path: state.currentPath,
      distance_km: state.totalDistance,
      duration_seconds: state.elapsedSeconds,
      avg_speed: state.elapsedSeconds > 0 ? (state.totalDistance / (state.elapsedSeconds / 3600)) : 0,
      max_speed: Math.max(...state.currentPath.map(p => p.speed || 0), 0),
      territories_captured: state.capturedTerritories.length,
      points_earned: state.currentPoints,
      started_at: state.currentPath[0]?.timestamp ? new Date(state.currentPath[0].timestamp).toISOString() : new Date().toISOString(),
      ended_at: new Date().toISOString(),
      created_at: new Date().toISOString(),
    };

    set((s) => ({
      isRiding: false,
      isPaused: false,
      rideHistory: [ride, ...s.rideHistory],
    }));

    return ride;
  },

  pauseRide: () => set({ isPaused: true }),
  resumeRide: () => set({ isPaused: false }),

  addPoint: (point) => {
    set((state) => {
      const newPath = [...state.currentPath, point];
      const distance = getPathDistance(newPath);
      const linePoints = Math.round(distance * 5); // 5 pts per km
      const territoryPoints = state.capturedTerritories.reduce((sum, t) => sum + t.points, 0);

      return {
        currentPath: newPath,
        currentSpeed: point.speed || 0,
        totalDistance: distance,
        currentPoints: linePoints + territoryPoints,
      };
    });
  },

  tick: () => set((state) => ({
    elapsedSeconds: state.isPaused ? state.elapsedSeconds : state.elapsedSeconds + 1,
  })),

  checkPolygonClosure: () => {
    const state = get();
    const path = state.currentPath;

    if (!isPolygonClosed(path, 50)) return null;

    const area = calculatePolygonArea(path);
    if (area < 2500 || area > 50000) return null;
    if (isSelfIntersecting(path)) return null;

    const { total } = calculateCapturePoints(state.totalDistance, area);

    const territory: CapturedTerritory = {
      polygon: [...path],
      area_m2: area,
      points: total,
    };

    set((s) => ({
      capturedTerritories: [...s.capturedTerritories, territory],
      currentPoints: s.currentPoints + total,
      currentPath: [], // Reset path after capture
    }));

    return territory;
  },

  reset: () => set({
    isRiding: false,
    isPaused: false,
    currentPath: [],
    currentSpeed: 0,
    elapsedSeconds: 0,
    totalDistance: 0,
    currentPoints: 0,
    capturedTerritories: [],
  }),
}));
