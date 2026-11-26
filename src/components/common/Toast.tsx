import React from 'react';
import { Sparkles, CheckCircle2 } from 'lucide-react';
import { useShop } from '../../context/ShopContext';

export const Toast: React.FC = () => {
  const { toastMessage } = useShop();

  if (!toastMessage) return null;

  return (
    <div className="fixed bottom-6 right-6 z-50 animate-bounce-subtle pointer-events-none">
      <div className="bg-charcoal text-white px-5 py-3.5 rounded-xl shadow-2xl border border-gold/40 flex items-center gap-3 backdrop-blur-md bg-opacity-95 max-w-md">
        <div className="w-8 h-8 rounded-full bg-gold/20 flex items-center justify-center text-gold shrink-0">
          <Sparkles className="w-4 h-4" />
        </div>
        <div className="flex-1 text-sm font-medium pr-2">
          {toastMessage}
        </div>
        <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
      </div>
    </div>
  );
};
