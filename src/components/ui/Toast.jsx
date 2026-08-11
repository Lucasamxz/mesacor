import React from 'react';
import { CheckCircle2 } from 'lucide-react';

export function Toast({ message, isVisible }) {
  if (!isVisible) return null;

  return (
    <div
      role="status"
      aria-live="polite"
      className="fixed bottom-6 right-6 z-50 bg-brandGold text-brandDark font-bold px-6 py-3 rounded-xl shadow-2xl flex items-center gap-3 modal-animate"
    >
      <CheckCircle2 className="w-5 h-5 flex-shrink-0" />
      <span>{message}</span>
    </div>
  );
}