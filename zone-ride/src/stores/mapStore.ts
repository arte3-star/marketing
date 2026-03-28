import { create } from 'zustand';
import type { Territory, GeoPoint } from '@/types';

interface MapState {
  center: [number, number];
  zoom: number;
  territories: Territory[];
  selectedTerritory: Territory | null;
  userLocation: GeoPoint | null;
  isFollowingUser: boolean;

  setCenter: (center: [number, number]) => void;
  setZoom: (zoom: number) => void;
  setTerritories: (territories: Territory[]) => void;
  addTerritory: (territory: Territory) => void;
  selectTerritory: (territory: Territory | null) => void;
  setUserLocation: (location: GeoPoint | null) => void;
  setFollowingUser: (following: boolean) => void;
}

// Default to São Paulo
const DEFAULT_CENTER: [number, number] = [-23.5505, -46.6333];

export const useMapStore = create<MapState>((set) => ({
  center: DEFAULT_CENTER,
  zoom: 15,
  territories: [],
  selectedTerritory: null,
  userLocation: null,
  isFollowingUser: true,

  setCenter: (center) => set({ center }),
  setZoom: (zoom) => set({ zoom }),
  setTerritories: (territories) => set({ territories }),
  addTerritory: (territory) => set((s) => ({ territories: [...s.territories, territory] })),
  selectTerritory: (territory) => set({ selectedTerritory: territory }),
  setUserLocation: (location) => set({ userLocation: location }),
  setFollowingUser: (following) => set({ isFollowingUser: following }),
}));
