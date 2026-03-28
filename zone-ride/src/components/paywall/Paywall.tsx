import { X, Check, Crown, Zap, Shield } from 'lucide-react';
import { Button } from '@/components/ui';

interface PaywallProps {
  isOpen: boolean;
  onClose: () => void;
}

const plans = [
  {
    name: 'PREMIUM',
    price: '$5',
    period: '/mes',
    annual: '$50/ano',
    color: 'coral',
    icon: Zap,
    features: [
      'Capturas ilimitadas',
      'Crews ate 20 membros',
      'Ranking global',
      'Fotos ilimitadas',
      'Sem anuncios',
      'Territorios expiram em 30 dias',
      'Stats detalhadas',
    ],
  },
  {
    name: 'PRO',
    price: '$7',
    period: '/mes',
    annual: '$70/ano',
    color: 'accent',
    icon: Crown,
    recommended: true,
    features: [
      'Tudo do Premium',
      'Criar crews (ser lider)',
      'Mapas offline',
      'Territorios NUNCA expiram',
      'Chat crew ilimitado',
      'Suporte prioritario',
      'Early access a features',
      'Nome dourado no ranking',
    ],
  },
];

export function Paywall({ isOpen, onClose }: PaywallProps) {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-end sm:items-center justify-center">
      <div className="absolute inset-0 bg-bg-primary/90" onClick={onClose} />
      <div className="relative w-full max-w-lg bg-bg-card border border-white/5 rounded-t-3xl sm:rounded-3xl max-h-[90vh] overflow-y-auto">
        <div className="flex justify-center pt-3 sm:hidden">
          <div className="w-10 h-1 bg-text-tertiary rounded-full" />
        </div>
        <div className="p-6">
          <div className="flex items-center justify-between mb-2">
            <h2 className="text-xl font-bold">Upgrade seu plano</h2>
            <button onClick={onClose} className="p-2 text-text-tertiary hover:text-text-primary" aria-label="Fechar">
              <X size={20} />
            </button>
          </div>
          <p className="text-sm text-text-secondary mb-6">Desbloqueie todo o potencial do ZoneRide</p>

          <div className="space-y-4">
            {plans.map((plan) => {
              const Icon = plan.icon;
              const borderColor = plan.color === 'accent' ? 'border-accent/40' : 'border-coral/40';
              const bgColor = plan.color === 'accent' ? 'bg-accent/5' : 'bg-coral/5';
              const textColor = plan.color === 'accent' ? 'text-accent' : 'text-coral';

              return (
                <div
                  key={plan.name}
                  className={`relative rounded-2xl border p-5 ${borderColor} ${bgColor}`}
                >
                  {plan.recommended && (
                    <div className="absolute -top-3 left-1/2 -translate-x-1/2 bg-accent text-black text-[10px] font-bold uppercase tracking-wider px-3 py-1 rounded-full">
                      Recomendado
                    </div>
                  )}

                  <div className="flex items-center gap-3 mb-4">
                    <Icon size={24} className={textColor} />
                    <div>
                      <h3 className={`font-bold text-lg ${textColor}`}>{plan.name}</h3>
                      <div className="flex items-baseline gap-1">
                        <span className="font-mono text-2xl font-bold">{plan.price}</span>
                        <span className="text-xs text-text-tertiary">{plan.period}</span>
                        <span className="text-xs text-text-tertiary ml-2">ou {plan.annual}</span>
                      </div>
                    </div>
                  </div>

                  <ul className="space-y-2 mb-4">
                    {plan.features.map((feature) => (
                      <li key={feature} className="flex items-center gap-2 text-sm text-text-secondary">
                        <Check size={14} className={textColor} />
                        {feature}
                      </li>
                    ))}
                  </ul>

                  <Button
                    variant={plan.recommended ? 'primary' : 'secondary'}
                    size="md"
                    fullWidth
                  >
                    7 dias gratis
                  </Button>
                </div>
              );
            })}
          </div>

          <div className="flex items-center justify-center gap-2 mt-4 text-xs text-text-tertiary">
            <Shield size={12} />
            <span>Cancele quando quiser. Sem compromisso.</span>
          </div>
        </div>
      </div>
    </div>
  );
}
