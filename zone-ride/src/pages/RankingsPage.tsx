import { useState } from 'react';
import { Trophy, Crown, Hexagon, Zap, ChevronRight } from 'lucide-react';
import { Card, Badge } from '@/components/ui';
import type { RankingEntry, PlanType } from '@/types';
import { formatPoints } from '@/lib/format';

// Demo data
const demoRankings: RankingEntry[] = [
  { rank: 1, user_id: 'u1', username: 'ThunderRider', avatar_url: null, total_points: 48500, total_territories: 89, plan: 'pro' },
  { rank: 2, user_id: 'u2', username: 'NeonDrift', avatar_url: null, total_points: 42300, total_territories: 72, plan: 'pro' },
  { rank: 3, user_id: 'u3', username: 'VoltageKing', avatar_url: null, total_points: 38100, total_territories: 65, plan: 'premium' },
  { rank: 4, user_id: 'u4', username: 'ShadowCruiser', avatar_url: null, total_points: 31200, total_territories: 54, plan: 'premium' },
  { rank: 5, user_id: 'u5', username: 'StormChaser', avatar_url: null, total_points: 27800, total_territories: 48, plan: 'free' },
  { rank: 6, user_id: 'u6', username: 'GhostRider_SP', avatar_url: null, total_points: 19400, total_territories: 35, plan: 'premium' },
  { rank: 7, user_id: 'demo-user-001', username: 'DemoRider', avatar_url: null, total_points: 12450, total_territories: 24, plan: 'pro', is_current_user: true },
  { rank: 8, user_id: 'u8', username: 'PixelRacer', avatar_url: null, total_points: 10200, total_territories: 19, plan: 'free' },
  { rank: 9, user_id: 'u9', username: 'TurboLane', avatar_url: null, total_points: 8900, total_territories: 16, plan: 'free' },
  { rank: 10, user_id: 'u10', username: 'CyberWheels', avatar_url: null, total_points: 7100, total_territories: 12, plan: 'premium' },
];

const crewRankings = [
  { rank: 1, name: 'Night Hawks', color: '#4ECDC4', members: 12, territories: 67, points: 89400 },
  { rank: 2, name: 'Elite Riders SP', color: '#FF6B6B', members: 8, territories: 45, points: 62100 },
  { rank: 3, name: 'Dirt Devils', color: '#FFE66D', members: 5, territories: 23, points: 31200 },
  { rank: 4, name: 'Urban Wolves', color: '#9B59B6', members: 15, territories: 38, points: 28900 },
  { rank: 5, name: 'Speed Demons', color: '#E74C3C', members: 7, territories: 21, points: 19800 },
];

type Tab = 'local' | 'global' | 'crews';

function getRankColor(rank: number): string {
  if (rank === 1) return 'text-accent';
  if (rank === 2) return 'text-text-secondary';
  if (rank === 3) return 'text-[#CD7F32]';
  return 'text-text-tertiary';
}

function getPlanBadge(plan: PlanType) {
  if (plan === 'pro') return <Badge label="PRO" variant="accent" />;
  if (plan === 'premium') return <Badge label="PREMIUM" variant="coral" />;
  return null;
}

export function RankingsPage() {
  const [activeTab, setActiveTab] = useState<Tab>('local');

  return (
    <div className="h-full overflow-y-auto bg-bg-primary">
      <div className="p-4 pt-6 safe-area-pt">
        <div className="flex items-center gap-3 mb-6">
          <Trophy size={24} className="text-accent" />
          <h1 className="text-2xl font-bold">Rankings</h1>
        </div>

        {/* Tabs */}
        <div className="flex gap-2 mb-6">
          {(['local', 'global', 'crews'] as Tab[]).map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`px-4 py-2 rounded-xl text-sm font-semibold uppercase tracking-wide transition-all ${
                activeTab === tab
                  ? 'bg-coral text-white'
                  : 'bg-bg-secondary text-text-tertiary hover:text-text-secondary'
              }`}
            >
              {tab === 'local' ? 'Local' : tab === 'global' ? 'Global' : 'Crews'}
            </button>
          ))}
        </div>

        {/* Player Rankings */}
        {(activeTab === 'local' || activeTab === 'global') && (
          <div className="space-y-2">
            {demoRankings.map((entry) => (
              <Card
                key={entry.user_id}
                padding="sm"
                glow={entry.is_current_user ? 'coral' : 'none'}
                className={entry.is_current_user ? 'border-coral/30' : ''}
              >
                <div className="flex items-center gap-3">
                  <span className={`font-mono text-lg font-bold w-8 text-center ${getRankColor(entry.rank)}`}>
                    {entry.rank === 1 ? <Crown size={20} className="text-accent mx-auto" /> : `#${entry.rank}`}
                  </span>

                  <div className="w-10 h-10 rounded-full bg-bg-secondary border border-white/10 flex items-center justify-center text-sm font-bold text-text-secondary">
                    {entry.username.charAt(0)}
                  </div>

                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2">
                      <span className={`font-semibold text-sm truncate ${entry.plan === 'pro' ? 'text-accent' : ''}`}>
                        {entry.username}
                      </span>
                      {getPlanBadge(entry.plan)}
                    </div>
                    <div className="flex items-center gap-3 mt-0.5">
                      <span className="flex items-center gap-1 text-xs text-text-tertiary">
                        <Hexagon size={12} className="text-turquoise" /> {entry.total_territories}
                      </span>
                    </div>
                  </div>

                  <div className="text-right">
                    <div className="flex items-center gap-1">
                      <Zap size={14} className="text-accent" />
                      <span className="font-mono text-sm font-bold">{formatPoints(entry.total_points)}</span>
                    </div>
                  </div>
                </div>
              </Card>
            ))}
          </div>
        )}

        {/* Crew Rankings */}
        {activeTab === 'crews' && (
          <div className="space-y-2">
            {crewRankings.map((crew) => (
              <Card key={crew.rank} padding="sm">
                <div className="flex items-center gap-3">
                  <span className={`font-mono text-lg font-bold w-8 text-center ${getRankColor(crew.rank)}`}>
                    {crew.rank === 1 ? <Crown size={20} className="text-accent mx-auto" /> : `#${crew.rank}`}
                  </span>

                  <div
                    className="w-10 h-10 rounded-xl flex items-center justify-center text-sm font-bold text-white"
                    style={{ backgroundColor: crew.color + '33', border: `2px solid ${crew.color}` }}
                  >
                    {crew.name.charAt(0)}
                  </div>

                  <div className="flex-1 min-w-0">
                    <span className="font-semibold text-sm">{crew.name}</span>
                    <div className="flex items-center gap-3 mt-0.5">
                      <span className="text-xs text-text-tertiary">{crew.members} membros</span>
                      <span className="flex items-center gap-1 text-xs text-text-tertiary">
                        <Hexagon size={12} className="text-turquoise" /> {crew.territories}
                      </span>
                    </div>
                  </div>

                  <div className="flex items-center gap-2">
                    <div className="text-right">
                      <div className="flex items-center gap-1">
                        <Zap size={14} className="text-accent" />
                        <span className="font-mono text-sm font-bold">{formatPoints(crew.points)}</span>
                      </div>
                    </div>
                    <ChevronRight size={16} className="text-text-tertiary" />
                  </div>
                </div>
              </Card>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
