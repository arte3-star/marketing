import { create } from 'zustand';
import type { User, UserStats, VehicleType, PlanType } from '@/types';

interface AuthState {
  user: User | null;
  stats: UserStats | null;
  isAuthenticated: boolean;
  isLoading: boolean;
  setUser: (user: User | null) => void;
  setStats: (stats: UserStats | null) => void;
  updateVehicle: (vehicle: VehicleType) => void;
  updatePlan: (plan: PlanType) => void;
  logout: () => void;
  // Demo mode
  loginDemo: () => void;
}

export const useAuthStore = create<AuthState>((set) => ({
  user: null,
  stats: null,
  isAuthenticated: false,
  isLoading: true,

  setUser: (user) => set({ user, isAuthenticated: !!user, isLoading: false }),

  setStats: (stats) => set({ stats }),

  updateVehicle: (vehicle) =>
    set((state) => ({
      user: state.user ? { ...state.user, vehicle_type: vehicle } : null,
    })),

  updatePlan: (plan) =>
    set((state) => ({
      user: state.user ? { ...state.user, plan } : null,
    })),

  logout: () => set({ user: null, stats: null, isAuthenticated: false }),

  loginDemo: () => {
    const demoUser: User = {
      id: 'demo-user-001',
      email: 'rider@zoneride.app',
      username: 'DemoRider',
      avatar_url: null,
      vehicle_type: 'e_bike',
      plan: 'pro',
      plan_expires_at: null,
      created_at: new Date().toISOString(),
    };
    const demoStats: UserStats = {
      user_id: 'demo-user-001',
      total_territories: 24,
      total_points: 12450,
      total_distance: 87.3,
      total_rides: 31,
      streak_days: 5,
      rank: 7,
      updated_at: new Date().toISOString(),
    };
    set({ user: demoUser, stats: demoStats, isAuthenticated: true, isLoading: false });
  },
}));
