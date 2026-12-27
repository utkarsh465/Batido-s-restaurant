import { CheckCircle2 } from 'lucide-react';

export function Toast({ message }) {
  return (
    <div
      role="status"
      aria-live="polite"
      className={`fixed bottom-6 left-1/2 -translate-x-1/2 z-[120] bg-inverse-surface text-inverse-on-surface px-6 py-3.5 rounded-full shadow-xl flex items-center gap-3 transition-all duration-300 max-w-[92vw] ${
        message
          ? 'translate-y-0 opacity-100 pointer-events-auto'
          : 'translate-y-24 opacity-0 pointer-events-none'
      }`}
    >
      <CheckCircle2 className="w-5 h-5 text-primary-fixed shrink-0" />
      <span className="text-xs sm:text-sm font-semibold truncate">{message ?? ''}</span>
    </div>
  );
}
