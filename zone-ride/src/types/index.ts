export type VehicleType = 'electric_dirt_bike' | 'e_moto' | 'e_bike' | 'bike' | 'escooter';
export type PlanType = 'free' | 'premium' | 'pro';
export type CrewRole = 'leader' | 'officer' | 'member';
export type ChallengeType = 'daily' | 'weekly' | 'monthly' | 'crew' | 'special';
export type MessageType = 'text' | 'system' | 'conquest';

export interface GeoPoint {
  lat: number;
  lng: number;
  timestamp: number;
  accuracy?: number;
  speed?: number;
}

export interface User {
  id: string;
  email: string;
  username: string;
  avatar_url: string | null;
  vehicle_type: VehicleType;
  plan: PlanType;
  plan_expires_at: string | null;
  created_at: string;
}

export interface UserStats {
  user_id: string;
  total_territories: number;
  total_points: number;
  total_distance: number;
  total_rides: number;
  streak_days: number;
  rank: number | null;
  updated_at: string;
}

export interface Ride {
  id: string;
  user_id: string;
  path: GeoPoint[];
  distance_km: number;
  duration_seconds: number;
  avg_speed: number;
  max_speed: number;
  territories_captured: number;
  points_earned: number;
  started_at: string;
  ended_at: string | null;
  created_at: string;
}

export interface Territory {
  id: string;
  user_id: string;
  crew_id: string | null;
  polygon: GeoPoint[];
  area_m2: number;
  points: number;
  captured_at: string;
  last_visit: string;
  visit_count: number;
  expires_at: string | null;
  owner_username?: string;
  owner_color?: string;
}

export interface Crew {
  id: string;
  name: string;
  description: string | null;
  color: string;
  logo_url: string | null;
  created_by: string;
  created_at: string;
  member_count?: number;
  total_territories?: number;
}

export interface CrewMember {
  id: string;
  crew_id: string;
  user_id: string;
  role: CrewRole;
  joined_at: string;
  last_active: string;
  username?: string;
  avatar_url?: string;
}

export interface CrewMessage {
  id: string;
  crew_id: string;
  user_id: string;
  message: string;
  type: MessageType;
  metadata: Record<string, unknown> | null;
  created_at: string;
  username?: string;
}

export interface Challenge {
  id: string;
  title: string;
  description: string;
  type: ChallengeType;
  target_value: number;
  target_metric: string;
  reward_points: number;
  starts_at: string;
  ends_at: string;
  is_premium: boolean;
}

export interface UserChallenge {
  id: string;
  user_id: string;
  challenge_id: string;
  current_value: number;
  completed: boolean;
  completed_at: string | null;
  challenge?: Challenge;
}

export interface RankingEntry {
  rank: number;
  user_id: string;
  username: string;
  avatar_url: string | null;
  total_points: number;
  total_territories: number;
  plan: PlanType;
  is_current_user?: boolean;
}

export interface SpeedLimits {
  min: number;
  max: number;
  optimal: { min: number; max: number };
}

export const VEHICLE_SPEED_LIMITS: Record<VehicleType, SpeedLimits> = {
  electric_dirt_bike: { min: 10, max: 60, optimal: { min: 15, max: 45 } },
  e_moto: { min: 10, max: 55, optimal: { min: 15, max: 40 } },
  e_bike: { min: 8, max: 45, optimal: { min: 12, max: 35 } },
  bike: { min: 5, max: 40, optimal: { min: 10, max: 30 } },
  escooter: { min: 5, max: 35, optimal: { min: 10, max: 25 } },
};

export const PLAN_LIMITS = {
  free: {
    territories_per_week: 5,
    crews_join: 1,
    crew_max_members: 5,
    can_create_crew: false,
    photos_per_week: 1,
    territory_expiry_days: 7,
    has_ads: true,
  },
  premium: {
    territories_per_week: Infinity,
    crews_join: 3,
    crew_max_members: 20,
    can_create_crew: false,
    photos_per_week: Infinity,
    territory_expiry_days: 30,
    has_ads: false,
  },
  pro: {
    territories_per_week: Infinity,
    crews_join: 10,
    crew_max_members: 20,
    can_create_crew: true,
    photos_per_week: Infinity,
    territory_expiry_days: null, // never expires
    has_ads: false,
  },
} as const;
