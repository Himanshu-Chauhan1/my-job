import type { ReactNode } from 'react';
import { useEffect } from 'react';

interface Props {
  open:     boolean;
  onClose:  () => void;
  children: ReactNode;
}

export function ModalOverlay({ open, onClose, children }: Props) {
  useEffect(() => {
    if (!open) { return; }
    const handler = (e: KeyboardEvent) => { if (e.key === 'Escape') { onClose(); } };
    document.addEventListener('keydown', handler);
    return () => document.removeEventListener('keydown', handler);
  }, [open, onClose]);

  if (!open) { return null; }

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm animate-fade-in"
      onClick={e => { if (e.target === e.currentTarget) { onClose(); } }}
    >
      {children}
    </div>
  );
}
