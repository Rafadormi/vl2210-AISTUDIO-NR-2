import React from 'react';
import {
  TECHNICAL_DIRECTIVE_VL,
  ILLUSTRATIVE_IMAGES_NOTE,
  SPECIALTY_ABNT_NORMS,
  SPECIALTY_EXTRA_FOOTNOTES,
} from '../domain/companyData';

interface TechnicalDirectiveNoticeProps {
  variant?: 'light' | 'dark';
  compact?: boolean;
  includeImageNote?: boolean;
  specialtySlug?: string;
  extraNotes?: string[];
  className?: string;
}

/**
 * Notas de Rodapé Comerciais com Asteriscos Progressivos (*, **, ***)
 * Padrão limpo: sem caixas, sem fundos, sem bordas e sem ícones.
 */
export const TechnicalDirectiveNotice: React.FC<TechnicalDirectiveNoticeProps> = ({
  variant = 'light',
  includeImageNote = true,
  specialtySlug,
  extraNotes = [],
  className = '',
}) => {
  const isDark = variant === 'dark';
  const specialtyNorm =
    (specialtySlug && SPECIALTY_ABNT_NORMS[specialtySlug]) || 'ABNT NBR 7199:2025 · NBR 14207';
  const specialtyNote = specialtySlug ? SPECIALTY_EXTRA_FOOTNOTES[specialtySlug] : undefined;

  const additionalNotes = [
    ...(specialtyNote ? [specialtyNote] : []),
    ...extraNotes.filter(Boolean),
  ];

  const baseTextClass = isDark ? 'text-white/55' : 'text-[#64748B]';

  return (
    <div
      role="note"
      aria-label="Notas técnicas e comerciais"
      className={`space-y-1 text-[10px] leading-snug ${baseTextClass} ${className}`}
    >
      <p>
        * Nota Técnica · Diretriz VL ({specialtyNorm}): {TECHNICAL_DIRECTIVE_VL}
      </p>
      {includeImageNote && <p>** {ILLUSTRATIVE_IMAGES_NOTE}</p>}
      {additionalNotes.map((note, idx) => {
        const stars = '*'.repeat((includeImageNote ? 3 : 2) + idx);
        return (
          <p key={idx}>
            {stars} {note}
          </p>
        );
      })}
    </div>
  );
};

