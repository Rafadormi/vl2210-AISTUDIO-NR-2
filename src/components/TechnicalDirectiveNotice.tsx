import React from 'react';
import { ShieldCheck } from 'lucide-react';
import { TECHNICAL_DIRECTIVE_VL } from '../domain/companyData';

interface TechnicalDirectiveNoticeProps {
  variant?: 'light' | 'dark';
  compact?: boolean;
  className?: string;
}

/**
 * Aviso Técnico Obrigatório — Diretriz VL
 * Exibido imediatamente antes de botões de solicitação de orçamento e geração de protocolo.
 * Borda uniforme hairline (#ADB8C2) sem barra lateral grossa, 100% na paleta azul v1.0.
 */
export const TechnicalDirectiveNotice: React.FC<TechnicalDirectiveNoticeProps> = ({
  variant = 'light',
  compact = false,
  className = '',
}) => {
  const isDark = variant === 'dark';

  return (
    <aside
      role="note"
      aria-label="Nota Técnica — Diretriz Vidraçaria Liderança"
      className={`rounded-lg border ${
        isDark
          ? 'bg-[#123B60]/80 border-[#45B8E8]/40 text-[#F5F8FA]'
          : 'bg-[#F5F8FA] border-[#ADB8C2] text-[#343D46]'
      } ${compact ? 'p-3 text-[11px]' : 'p-4 text-xs'} leading-relaxed ${className}`}
    >
      <div className="flex items-start gap-2.5">
        <ShieldCheck
          className={`w-4 h-4 shrink-0 mt-0.5 ${
            isDark ? 'text-[#45B8E8]' : 'text-[#123B60]'
          }`}
        />
        <div className="space-y-1">
          <div
            className={`font-bold uppercase tracking-[0.06em] text-[10px] ${
              isDark ? 'text-[#45B8E8]' : 'text-[#123B60]'
            }`}
          >
            Nota Técnica · Diretriz VL (ABNT NBR 7199 &amp; NBR 14207)
          </div>
          <p className={isDark ? 'text-[#F5F8FA]/90' : 'text-[#343D46]'}>
            {TECHNICAL_DIRECTIVE_VL}
          </p>
        </div>
      </div>
    </aside>
  );
};
