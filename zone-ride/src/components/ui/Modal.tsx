import type { ReactNode } from 'react';
import { X } from 'lucide-react';

interface ModalProps {
  isOpen: boolean;
  onClose: () => void;
  title?: string;
  children: ReactNode;
}

export function Modal({ isOpen, onClose, title, children }: ModalProps) {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-end sm:items-center justify-center">
      <div className="absolute inset-0 bg-bg-primary/80" onClick={onClose} />
      <div className="relative w-full max-w-lg bg-bg-card border border-white/5 rounded-t-3xl sm:rounded-3xl max-h-[85vh] overflow-y-auto">
        <div className="flex justify-center pt-3 sm:hidden">
          <div className="w-10 h-1 bg-text-tertiary rounded-full" />
        </div>
        <div className="p-6">
          {title && (
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-lg font-bold">{title}</h2>
              <button onClick={onClose} className="p-2 text-text-tertiary hover:text-text-primary transition-colors" aria-label="Fechar">
                <X size={20} />
              </button>
            </div>
          )}
          {children}
        </div>
      </div>
    </div>
  );
}
