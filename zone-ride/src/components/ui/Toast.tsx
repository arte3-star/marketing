import { useEffect, useState } from 'react';
import { CheckCircle, Trophy, AlertCircle, X } from 'lucide-react';

export type ToastType = 'success' | 'conquest' | 'error' | 'info';

interface ToastData {
  id: string;
  message: string;
  type: ToastType;
}

let addToastFn: ((message: string, type: ToastType) => void) | null = null;

export function showToast(message: string, type: ToastType = 'info') {
  addToastFn?.(message, type);
}

export function ToastContainer() {
  const [toasts, setToasts] = useState<ToastData[]>([]);

  useEffect(() => {
    addToastFn = (message, type) => {
      const id = crypto.randomUUID();
      setToasts((prev) => [...prev, { id, message, type }]);
      setTimeout(() => {
        setToasts((prev) => prev.filter((t) => t.id !== id));
      }, 4000);
    };
    return () => { addToastFn = null; };
  }, []);

  const icons = {
    success: <CheckCircle size={18} className="text-turquoise" />,
    conquest: <Trophy size={18} className="text-accent" />,
    error: <AlertCircle size={18} className="text-coral" />,
    info: <CheckCircle size={18} className="text-text-secondary" />,
  };

  const borders = {
    success: 'border-turquoise/30 bg-turquoise/10',
    conquest: 'border-accent/30 bg-accent/10',
    error: 'border-coral/30 bg-coral/10',
    info: 'border-white/10 bg-white/5',
  };

  return (
    <div className="fixed top-4 left-4 right-4 z-[100] flex flex-col gap-2 pointer-events-none">
      {toasts.map((toast) => (
        <div
          key={toast.id}
          className={`pointer-events-auto flex items-center gap-3 px-4 py-3 rounded-xl border backdrop-blur-xl ${borders[toast.type]} animate-[float-up_4s_ease-out_3s_forwards]`}
        >
          {icons[toast.type]}
          <span className="text-sm text-text-primary flex-1">{toast.message}</span>
          <button
            onClick={() => setToasts((prev) => prev.filter((t) => t.id !== toast.id))}
            className="text-text-tertiary hover:text-text-primary"
            aria-label="Fechar"
          >
            <X size={14} />
          </button>
        </div>
      ))}
    </div>
  );
}
