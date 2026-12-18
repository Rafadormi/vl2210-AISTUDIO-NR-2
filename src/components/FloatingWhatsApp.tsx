import React from 'react';
import { SlidersHorizontal } from 'lucide-react';

interface FloatingWhatsAppProps {
  onOpenBot?: () => void;
}

export const FloatingWhatsApp: React.FC<FloatingWhatsAppProps> = ({ onOpenBot }) => {
  const handleClick = () => {
    if (onOpenBot) {
      onOpenBot();
      return;
    }
    const el =
      document.querySelector('[id^="orcador-"]') ||
      document.querySelector('[id^="simulador-"]');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <button
      type="button"
      onClick={handleClick}
      aria-label="Abrir Simulador e Orçamento na página"
      className="fixed bottom-5 right-5 z-40 inline-flex items-center gap-2.5 bg-[#123B60] hover:bg-[#45B8E8] text-[#FFFFFF] hover:text-[#123B60] px-4 py-3 rounded-full shadow-[0_8px_24px_rgba(18,59,96,0.32)] border border-[#45B8E8]/60 transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#45B8E8] cursor-pointer group"
    >
      <SlidersHorizontal className="w-5 h-5 text-[#45B8E8] group-hover:text-[#123B60] shrink-0 transition-colors" />
      <span className="text-xs sm:text-sm font-bold whitespace-nowrap">
        Simular / Orçar
      </span>
    </button>
  );
};

