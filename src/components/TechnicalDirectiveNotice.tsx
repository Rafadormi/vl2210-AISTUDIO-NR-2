import React from 'react';
import {
  OFFICIAL_TECHNICAL_NOTE_VL,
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
 * Nota Técnica Oficial Padronizada — Diretriz VL (ABNT NBR 7199:2025 · CDC Art. 39, VIII)
 * Posicionada imediatamente antes dos CTAs de solicitação de orçamento e no rodapé.
 */
export const TechnicalDirectiveNotice: React.FC<TechnicalDirectiveNoticeProps> = ({
  variant = 'light',
  specialtySlug,
  extraNotes = [],
  className = '',
}) => {
  const isDark = variant === 'dark';
  const specialtyNorm = specialtySlug ? SPECIALTY_ABNT_NORMS[specialtySlug] : undefined;
  const specialtyNote = specialtySlug ? SPECIALTY_EXTRA_FOOTNOTES[specialtySlug] : undefined;

  const additionalNotes = [
    ...(specialtyNote
      ? [
          specialtyNorm
            ? `Especificidade Técnica (${specialtyNorm}): ${specialtyNote}`
            : specialtyNote,
        ]
      : []),
    ...extraNotes.filter(Boolean),
  ];

  const baseTextClass = isDark ? 'text-white/70' : 'text-[#64748B]';

  return (
    <div
      role="note"
      aria-label="Nota Técnica Obrigatória — Diretriz VL"
      className={`space-y-1.5 text-[10px] sm:text-[11px] leading-snug ${baseTextClass} ${className}`}
    >
      <p>{OFFICIAL_TECHNICAL_NOTE_VL}</p>
      {additionalNotes.map((note, idx) => {
        const stars = '*'.repeat(2 + idx);
        return (
          <p key={idx}>
            {stars} {note}
          </p>
        );
      })}
    </div>
  );
};
