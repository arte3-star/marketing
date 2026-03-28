import { create } from 'zustand';
import type { Crew, CrewMember, CrewMessage } from '@/types';

interface CrewState {
  crews: Crew[];
  currentCrew: Crew | null;
  members: CrewMember[];
  messages: CrewMessage[];

  setCrews: (crews: Crew[]) => void;
  setCurrentCrew: (crew: Crew | null) => void;
  setMembers: (members: CrewMember[]) => void;
  addMessage: (message: CrewMessage) => void;
  setMessages: (messages: CrewMessage[]) => void;
}

export const useCrewStore = create<CrewState>((set) => ({
  crews: [
    {
      id: 'crew-001',
      name: 'Elite Riders SP',
      description: 'Dominando São Paulo de e-bike',
      color: '#FF6B6B',
      logo_url: null,
      created_by: 'demo-user-001',
      created_at: new Date().toISOString(),
      member_count: 8,
      total_territories: 45,
    },
    {
      id: 'crew-002',
      name: 'Night Hawks',
      description: 'Riders noturnos, conquistando a cidade depois das 22h',
      color: '#4ECDC4',
      logo_url: null,
      created_by: 'user-002',
      created_at: new Date().toISOString(),
      member_count: 12,
      total_territories: 67,
    },
    {
      id: 'crew-003',
      name: 'Dirt Devils',
      description: 'Electric dirt bikes only. Off-road warriors.',
      color: '#FFE66D',
      logo_url: null,
      created_by: 'user-003',
      created_at: new Date().toISOString(),
      member_count: 5,
      total_territories: 23,
    },
  ],
  currentCrew: null,
  members: [],
  messages: [],

  setCrews: (crews) => set({ crews }),
  setCurrentCrew: (crew) => set({ currentCrew: crew }),
  setMembers: (members) => set({ members }),
  addMessage: (message) => set((s) => ({ messages: [...s.messages, message] })),
  setMessages: (messages) => set({ messages }),
}));
