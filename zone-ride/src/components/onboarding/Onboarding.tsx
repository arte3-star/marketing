import { useState } from 'react';
import { Bike, Zap, Map, Hexagon, ChevronRight, Crown } from 'lucide-react';
import { Button } from '@/components/ui';
import { useAuthStore } from '@/stores/authStore';
import type { VehicleType } from '@/types';

const vehicles: { type: VehicleType; label: string; icon: typeof Bike }[] = [
  { type: 'electric_dirt_bike', label: 'Electric Dirt Bike', icon: Zap },
  { type: 'e_moto', label: 'E-Moto', icon: Zap },
  { type: 'e_bike', label: 'E-Bike', icon: Bike },
  { type: 'bike', label: 'Bike', icon: Bike },
  { type: 'escooter', label: 'Scooter', icon: Bike },
];

const tutorialSlides = [
  {
    icon: Map,
    color: 'text-coral',
    title: 'Explore a cidade',
    description: 'Ande pelas ruas com seu veiculo eletrico. O GPS traca seu caminho em tempo real no mapa.',
  },
  {
    icon: Hexagon,
    color: 'text-turquoise',
    title: 'Feche poligonos',
    description: 'Ao voltar ao ponto inicial, voce fecha um poligono e captura o territorio dentro dele.',
  },
  {
    icon: Crown,
    color: 'text-accent',
    title: 'Domine territorios',
    description: 'Ganhe pontos, suba no ranking, forme crews e compita pela dominacao da cidade.',
  },
];

export function Onboarding() {
  const [step, setStep] = useState(0); // 0=vehicle, 1-3=tutorial, 4=login
  const [selectedVehicle, setSelectedVehicle] = useState<VehicleType>('e_bike');
  const { loginDemo, updateVehicle } = useAuthStore();

  const handleFinish = () => {
    updateVehicle(selectedVehicle);
    loginDemo();
  };

  // Step 0: Vehicle Selection
  if (step === 0) {
    return (
      <div className="h-full flex flex-col bg-bg-primary p-6 safe-area-pt">
        <div className="flex-1 flex flex-col justify-center">
          <h1 className="text-3xl font-bold mb-2">ZoneRide</h1>
          <p className="text-text-secondary mb-8">Escolha seu veiculo principal</p>

          <div className="space-y-2 mb-8">
            {vehicles.map(({ type, label, icon: Icon }) => (
              <button
                key={type}
                onClick={() => setSelectedVehicle(type)}
                className={`w-full flex items-center gap-4 p-4 rounded-2xl border transition-all ${
                  selectedVehicle === type
                    ? 'bg-coral/10 border-coral/40 text-coral'
                    : 'bg-bg-secondary border-white/5 text-text-secondary hover:border-white/10'
                }`}
              >
                <Icon size={24} />
                <span className="font-semibold">{label}</span>
                {selectedVehicle === type && (
                  <div className="ml-auto w-5 h-5 rounded-full bg-coral flex items-center justify-center">
                    <div className="w-2 h-2 rounded-full bg-white" />
                  </div>
                )}
              </button>
            ))}
          </div>
        </div>

        <Button variant="primary" size="lg" fullWidth onClick={() => setStep(1)}>
          <span className="flex items-center justify-center gap-2">Continuar <ChevronRight size={20} /></span>
        </Button>
      </div>
    );
  }

  // Steps 1-3: Tutorial slides
  if (step >= 1 && step <= 3) {
    const slide = tutorialSlides[step - 1];
    const Icon = slide.icon;

    return (
      <div className="h-full flex flex-col bg-bg-primary p-6 safe-area-pt">
        <div className="flex-1 flex flex-col items-center justify-center text-center">
          <div className={`w-24 h-24 rounded-3xl bg-bg-secondary flex items-center justify-center mb-8 ${slide.color}`}>
            <Icon size={48} />
          </div>
          <h2 className="text-2xl font-bold mb-3">{slide.title}</h2>
          <p className="text-text-secondary max-w-xs">{slide.description}</p>

          {/* Dots */}
          <div className="flex gap-2 mt-8">
            {[1, 2, 3].map((i) => (
              <div
                key={i}
                className={`h-2 rounded-full transition-all ${
                  i === step ? 'w-8 bg-coral' : 'w-2 bg-neutral'
                }`}
              />
            ))}
          </div>
        </div>

        <div className="flex gap-3">
          <Button variant="ghost" size="lg" onClick={() => setStep(4)}>
            Pular
          </Button>
          <Button variant="primary" size="lg" fullWidth onClick={() => setStep(step + 1 > 3 ? 4 : step + 1)}>
            <span className="flex items-center justify-center gap-2">
              {step === 3 ? 'Comecar' : 'Proximo'} <ChevronRight size={20} />
            </span>
          </Button>
        </div>
      </div>
    );
  }

  // Step 4: Login
  return (
    <div className="h-full flex flex-col bg-bg-primary p-6 safe-area-pt">
      <div className="flex-1 flex flex-col justify-center">
        <h1 className="text-3xl font-bold mb-2">Entrar no ZoneRide</h1>
        <p className="text-text-secondary mb-8">Crie sua conta ou entre para comecar a conquistar</p>

        <div className="space-y-3 mb-8">
          <button
            onClick={handleFinish}
            className="w-full flex items-center justify-center gap-3 p-4 bg-white text-black font-semibold rounded-2xl hover:bg-gray-100 transition-colors"
          >
            Continuar com Google
          </button>
          <button
            onClick={handleFinish}
            className="w-full flex items-center justify-center gap-3 p-4 bg-white text-black font-semibold rounded-2xl hover:bg-gray-100 transition-colors"
          >
            Continuar com Apple
          </button>
        </div>

        <div className="flex items-center gap-4 mb-8">
          <div className="flex-1 h-px bg-neutral" />
          <span className="text-xs text-text-tertiary uppercase">ou</span>
          <div className="flex-1 h-px bg-neutral" />
        </div>

        <div className="space-y-3">
          <input
            type="email"
            placeholder="Email"
            className="w-full bg-bg-secondary border border-neutral rounded-xl px-4 py-4 text-sm text-text-primary placeholder:text-text-tertiary focus:outline-none focus:border-coral"
          />
          <input
            type="password"
            placeholder="Senha"
            className="w-full bg-bg-secondary border border-neutral rounded-xl px-4 py-4 text-sm text-text-primary placeholder:text-text-tertiary focus:outline-none focus:border-coral"
          />
        </div>
      </div>

      <div className="space-y-3">
        <Button variant="primary" size="lg" fullWidth onClick={handleFinish}>
          Criar Conta e Comecar
        </Button>
        <button onClick={handleFinish} className="w-full text-center text-sm text-text-tertiary hover:text-text-secondary transition-colors">
          Entrar no modo demo
        </button>
      </div>
    </div>
  );
}
