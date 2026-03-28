import { Calendar, Clock, Zap, Lock } from 'lucide-react';
import { Card, Badge, ProgressBar } from '@/components/ui';

const demoEvents = [
  {
    id: '1',
    title: 'Desafio Semanal: Explorador',
    description: 'Capture 5 territorios novos esta semana',
    type: 'weekly',
    target: 5,
    current: 2,
    reward: 1000,
    endsIn: '3 dias',
    isPremium: false,
  },
  {
    id: '2',
    title: 'Desafio Diario: Maratonista',
    description: 'Percorra 10km em um unico ride',
    type: 'daily',
    target: 10,
    current: 0,
    reward: 500,
    endsIn: '8 horas',
    isPremium: false,
  },
  {
    id: '3',
    title: 'Mega Evento: Dominio Total',
    description: 'Capture 20 territorios em 24 horas. Pontos em dobro!',
    type: 'special',
    target: 20,
    current: 0,
    reward: 5000,
    endsIn: '5 dias',
    isPremium: true,
  },
  {
    id: '4',
    title: 'Crew Battle: Centro vs Zona Sul',
    description: 'Crew com mais territorios no Centro ganha bonus de 2x pontos',
    type: 'crew',
    target: 50,
    current: 12,
    reward: 3000,
    endsIn: '2 dias',
    isPremium: false,
  },
];

function getTypeColor(type: string) {
  switch (type) {
    case 'daily': return 'turquoise';
    case 'weekly': return 'coral';
    case 'special': return 'accent';
    case 'crew': return 'turquoise';
    default: return 'neutral';
  }
}

function getTypeLabel(type: string) {
  switch (type) {
    case 'daily': return 'DIARIO';
    case 'weekly': return 'SEMANAL';
    case 'special': return 'ESPECIAL';
    case 'crew': return 'CREW';
    default: return type;
  }
}

export function EventsPage() {
  return (
    <div className="h-full overflow-y-auto bg-bg-primary">
      <div className="p-4 pt-6 safe-area-pt">
        <div className="flex items-center gap-3 mb-6">
          <Calendar size={24} className="text-coral" />
          <h1 className="text-2xl font-bold">Desafios</h1>
        </div>

        <div className="space-y-3">
          {demoEvents.map((event) => {
            const progress = (event.current / event.target) * 100;
            return (
              <Card key={event.id} padding="md" glow={event.type === 'special' ? 'accent' : 'none'}>
                <div className="flex items-start justify-between mb-2">
                  <div className="flex items-center gap-2">
                    <Badge label={getTypeLabel(event.type)} variant={getTypeColor(event.type) as 'coral' | 'turquoise' | 'accent' | 'neutral'} />
                    {event.isPremium && (
                      <span className="flex items-center gap-0.5 text-[10px] text-accent">
                        <Lock size={10} /> PREMIUM
                      </span>
                    )}
                  </div>
                  <div className="flex items-center gap-1 text-xs text-text-tertiary">
                    <Clock size={12} />
                    <span>{event.endsIn}</span>
                  </div>
                </div>

                <h3 className="font-semibold text-sm mb-1">{event.title}</h3>
                <p className="text-xs text-text-secondary mb-3">{event.description}</p>

                <ProgressBar value={progress} color={getTypeColor(event.type) as 'coral' | 'turquoise' | 'accent'} />
                <div className="flex items-center justify-between mt-2">
                  <span className="text-xs text-text-tertiary">
                    {event.current}/{event.target}
                  </span>
                  <div className="flex items-center gap-1">
                    <Zap size={12} className="text-accent" />
                    <span className="font-mono text-xs font-bold text-accent">+{event.reward} pts</span>
                  </div>
                </div>
              </Card>
            );
          })}
        </div>
      </div>
    </div>
  );
}
