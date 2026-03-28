import { useState } from 'react';
import { Users, Hexagon, Zap, ChevronRight, Plus, ArrowLeft, Send } from 'lucide-react';
import { useCrewStore } from '@/stores/crewStore';
import { Card, Badge, Button } from '@/components/ui';
import { formatPoints, timeAgo } from '@/lib/format';
import type { Crew, CrewMessage } from '@/types';

// Demo messages
const demoMessages: CrewMessage[] = [
  { id: '1', crew_id: 'crew-001', user_id: 'u1', message: 'Bora conquistar a Vila Mariana hoje!', type: 'text', metadata: null, created_at: new Date(Date.now() - 120000).toISOString(), username: 'ThunderRider' },
  { id: '2', crew_id: 'crew-001', user_id: 'system', message: '@NeonDrift capturou o Parque Ibirapuera!', type: 'conquest', metadata: null, created_at: new Date(Date.now() - 60000).toISOString(), username: 'Sistema' },
  { id: '3', crew_id: 'crew-001', user_id: 'demo-user-001', message: 'To saindo agora, encontro voces la!', type: 'text', metadata: null, created_at: new Date(Date.now() - 30000).toISOString(), username: 'DemoRider' },
];

const demoMembers = [
  { username: 'ThunderRider', role: 'leader', points: 48500 },
  { username: 'DemoRider', role: 'officer', points: 12450 },
  { username: 'NeonDrift', role: 'member', points: 42300 },
  { username: 'VoltageKing', role: 'member', points: 38100 },
  { username: 'ShadowCruiser', role: 'member', points: 31200 },
];

function CrewList({ onSelect }: { onSelect: (crew: Crew) => void }) {
  const { crews } = useCrewStore();

  return (
    <div className="h-full overflow-y-auto bg-bg-primary">
      <div className="p-4 pt-6 safe-area-pt">
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center gap-3">
            <Users size={24} className="text-turquoise" />
            <h1 className="text-2xl font-bold">Crews</h1>
          </div>
          <Button variant="primary" size="sm">
            <span className="flex items-center gap-1"><Plus size={16} /> Criar</span>
          </Button>
        </div>

        <div className="space-y-2">
          {crews.map((crew) => (
            <Card key={crew.id} padding="sm" className="cursor-pointer hover:border-white/10 transition-colors" onClick={() => onSelect(crew)}>
              <div className="flex items-center gap-3">
                <div
                  className="w-12 h-12 rounded-xl flex items-center justify-center text-lg font-bold text-white"
                  style={{ backgroundColor: crew.color + '33', border: `2px solid ${crew.color}` }}
                >
                  {crew.name.charAt(0)}
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2">
                    <span className="font-semibold truncate">{crew.name}</span>
                  </div>
                  <p className="text-xs text-text-tertiary mt-0.5 truncate">{crew.description}</p>
                  <div className="flex items-center gap-3 mt-1">
                    <span className="text-xs text-text-tertiary">{crew.member_count} membros</span>
                    <span className="flex items-center gap-1 text-xs text-text-tertiary">
                      <Hexagon size={10} className="text-turquoise" /> {crew.total_territories}
                    </span>
                  </div>
                </div>
                <ChevronRight size={18} className="text-text-tertiary" />
              </div>
            </Card>
          ))}
        </div>
      </div>
    </div>
  );
}

function CrewDetail({ crew, onBack }: { crew: Crew; onBack: () => void }) {
  const [tab, setTab] = useState<'chat' | 'members'>('chat');
  const [message, setMessage] = useState('');
  const [messages, setMessages] = useState(demoMessages);

  const sendMessage = () => {
    if (!message.trim()) return;
    const newMsg: CrewMessage = {
      id: crypto.randomUUID(),
      crew_id: crew.id,
      user_id: 'demo-user-001',
      message: message.trim(),
      type: 'text',
      metadata: null,
      created_at: new Date().toISOString(),
      username: 'DemoRider',
    };
    setMessages((prev) => [...prev, newMsg]);
    setMessage('');
  };

  return (
    <div className="h-full flex flex-col bg-bg-primary">
      {/* Header */}
      <div className="p-4 pt-6 safe-area-pt border-b border-white/5">
        <div className="flex items-center gap-3">
          <button onClick={onBack} className="p-2 text-text-tertiary hover:text-text-primary" aria-label="Voltar">
            <ArrowLeft size={20} />
          </button>
          <div
            className="w-10 h-10 rounded-xl flex items-center justify-center font-bold text-white"
            style={{ backgroundColor: crew.color + '33', border: `2px solid ${crew.color}` }}
          >
            {crew.name.charAt(0)}
          </div>
          <div className="flex-1">
            <h2 className="font-bold">{crew.name}</h2>
            <p className="text-xs text-text-tertiary">{crew.member_count} membros</p>
          </div>
        </div>

        <div className="flex gap-2 mt-4">
          <button
            onClick={() => setTab('chat')}
            className={`flex-1 py-2 text-sm font-semibold rounded-xl transition-all ${
              tab === 'chat' ? 'bg-coral text-white' : 'bg-bg-secondary text-text-tertiary'
            }`}
          >
            Chat
          </button>
          <button
            onClick={() => setTab('members')}
            className={`flex-1 py-2 text-sm font-semibold rounded-xl transition-all ${
              tab === 'members' ? 'bg-coral text-white' : 'bg-bg-secondary text-text-tertiary'
            }`}
          >
            Membros
          </button>
        </div>
      </div>

      {/* Content */}
      {tab === 'chat' ? (
        <>
          <div className="flex-1 overflow-y-auto p-4 space-y-3">
            {messages.map((msg) => (
              <div key={msg.id} className={`flex flex-col ${msg.user_id === 'demo-user-001' ? 'items-end' : 'items-start'}`}>
                {msg.type === 'conquest' ? (
                  <div className="bg-accent/10 border border-accent/20 rounded-xl px-3 py-2 max-w-[85%]">
                    <p className="text-xs text-accent">{msg.message}</p>
                  </div>
                ) : (
                  <>
                    {msg.user_id !== 'demo-user-001' && (
                      <span className="text-[10px] text-text-tertiary mb-0.5 ml-1">{msg.username}</span>
                    )}
                    <div className={`rounded-2xl px-3 py-2 max-w-[85%] ${
                      msg.user_id === 'demo-user-001'
                        ? 'bg-coral/20 border border-coral/20'
                        : 'bg-bg-card border border-white/5'
                    }`}>
                      <p className="text-sm">{msg.message}</p>
                    </div>
                    <span className="text-[10px] text-text-tertiary mt-0.5 mx-1">{timeAgo(msg.created_at)}</span>
                  </>
                )}
              </div>
            ))}
          </div>
          <div className="p-4 border-t border-white/5">
            <div className="flex gap-2">
              <input
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                onKeyDown={(e) => e.key === 'Enter' && sendMessage()}
                placeholder="Mensagem..."
                maxLength={500}
                className="flex-1 bg-bg-secondary border border-neutral rounded-xl px-4 py-3 text-sm text-text-primary placeholder:text-text-tertiary focus:outline-none focus:border-coral"
              />
              <button
                onClick={sendMessage}
                disabled={!message.trim()}
                className="p-3 bg-coral rounded-xl text-white disabled:opacity-30 transition-opacity"
                aria-label="Enviar"
              >
                <Send size={20} />
              </button>
            </div>
          </div>
        </>
      ) : (
        <div className="flex-1 overflow-y-auto p-4 space-y-2">
          {demoMembers.map((member) => (
            <Card key={member.username} padding="sm">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-bg-secondary border border-white/10 flex items-center justify-center text-sm font-bold text-text-secondary">
                  {member.username.charAt(0)}
                </div>
                <div className="flex-1">
                  <div className="flex items-center gap-2">
                    <span className="font-semibold text-sm">{member.username}</span>
                    {member.role === 'leader' && <Badge label="LIDER" variant="accent" />}
                    {member.role === 'officer' && <Badge label="OFICIAL" variant="coral" />}
                  </div>
                </div>
                <div className="flex items-center gap-1">
                  <Zap size={14} className="text-accent" />
                  <span className="font-mono text-xs font-bold">{formatPoints(member.points)}</span>
                </div>
              </div>
            </Card>
          ))}
        </div>
      )}
    </div>
  );
}

export function CrewsPage() {
  const [selectedCrew, setSelectedCrew] = useState<Crew | null>(null);

  if (selectedCrew) {
    return <CrewDetail crew={selectedCrew} onBack={() => setSelectedCrew(null)} />;
  }

  return <CrewList onSelect={setSelectedCrew} />;
}
