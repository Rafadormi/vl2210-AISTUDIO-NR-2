import React, { useState, useEffect } from 'react';
import {
  ChevronLeft,
  ChevronRight,
  Sliders,
  CheckCircle2,
  Copy,
  Check,
  RotateCcw,
  Bot,
  AlertCircle,
  Sparkles,
} from 'lucide-react';
import {
  SimulatorFamily,
  SpecialtyAnatomyTab,
  SpecialtyHardwareSlide,
  SpecialtyModelCard,
  SpecialtyPageConfig,
} from '../domain/specialtyConfigs';
import { getServiceBySlug } from '../domain/catalogData';
import { useQuoteCart } from '../context/QuoteCartContext';
import { TechnicalDirectiveNotice } from './TechnicalDirectiveNotice';

const CITIES_41_REGION = [
  'Umuarama',
  'Umuarama — Zona I',
  'Umuarama — Zona II',
  'Umuarama — Zona III',
  'Umuarama — Zona IV',
  'Umuarama — Zona V',
  'Umuarama — Zona VI / VII',
  'Umuarama — Parque Industrial',
  'Umuarama — Serra dos Dourados',
  'Umuarama — Lovat',
  'Umuarama — Santa Eliza',
  'Umuarama — Roberto Silveira',
  'Cruzeiro do Oeste',
  'Maria Helena',
  'Xambrê',
  'Perobal',
  'Douradina',
  'Ivaté',
  'Icaraíma',
  'Alto Piquiri',
  'Altônia',
  'Tapejara',
  'Tuneiras do Oeste',
  'Mariluz',
  'Pérola',
  'Cafezal do Sul',
  'Esperança Nova',
  'Francisco Alves',
  'Iporã',
  'São Jorge do Patrocínio',
  'Tapira',
  'Cidade Gaúcha',
  'Nova Olímpia',
  'Brasilândia do Sul',
  'Alto Paraíso',
  'Porto Camargo',
  'Porto Figueira',
  'Vila Yara',
  'Porto Caiuá (MS)',
  'Porto Santo Antônio',
  'Prainha da Amizade',
];

function formatPhoneBR(raw: string): string {
  const digits = raw.replace(/\D/g, '').slice(0, 11);
  if (digits.length <= 2) return digits;
  if (digits.length <= 7) return `(${digits.slice(0, 2)}) ${digits.slice(2)}`;
  return `(${digits.slice(0, 2)}) ${digits.slice(2, 7)}-${digits.slice(7)}`;
}

function generateProtocolVL(): string {
  const now = new Date();
  const yyyy = now.getFullYear();
  const mm = String(now.getMonth() + 1).padStart(2, '0');
  const dd = String(now.getDate()).padStart(2, '0');
  const rand = String(Math.floor(1000 + Math.random() * 9000));
  return `VL-${yyyy}${mm}${dd}-${rand}`;
}

function resolveGlassVisual(finishId: string): { fill: string; stroke: string; opacity: number } {
  switch (finishId) {
    case 'fume':
      return { fill: '#334155', stroke: '#1E293B', opacity: 0.62 };
    case 'verde':
      return { fill: '#6EE7B7', stroke: '#047857', opacity: 0.34 };
    case 'refletivo':
    case 'prata':
      return { fill: '#94A3B8', stroke: '#475569', opacity: 0.55 };
    case 'champanhe':
    case 'controle-solar':
      return { fill: '#C5B091', stroke: '#78664E', opacity: 0.48 };
    case 'bronze':
      return { fill: '#B08968', stroke: '#6B4C35', opacity: 0.52 };
    case 'jateado':
    case 'mini-boreal':
      return { fill: '#E2E8F0', stroke: '#94A3B8', opacity: 0.78 };
    case 'extra-clear':
      return { fill: '#F0F9FF', stroke: '#38BDF8', opacity: 0.24 };
    case 'neutro-azul':
      return { fill: '#60A5FA', stroke: '#1D4ED8', opacity: 0.36 };
    default:
      return { fill: '#BAE6FD', stroke: '#0284C7', opacity: 0.32 };
  }
}

function resolveFrameColor(secondaryId: string): string {
  if (secondaryId.includes('branco')) return '#F1F5F9';
  if (secondaryId.includes('inox') || secondaryId.includes('anodizado')) return '#94A3B8';
  if (secondaryId.includes('bronze') || secondaryId.includes('amadeirado')) return '#7C4F2B';
  if (secondaryId.includes('champanhe')) return '#C5B091';
  return '#1C2026';
}

/* ============================================================================
   1. CARROSSEL DE 3 SISTEMAS DE FERRAGENS / PERFIS
   ============================================================================ */
export const SpecialtyHardwareCarousel: React.FC<{
  title: string;
  slides: SpecialtyHardwareSlide[];
}> = ({ title, slides }) => {
  const [activeIdx, setActiveIdx] = useState(0);
  const current = slides[activeIdx] || slides[0];

  const handlePrev = () => setActiveIdx((prev) => (prev === 0 ? slides.length - 1 : prev - 1));
  const handleNext = () => setActiveIdx((prev) => (prev === slides.length - 1 ? 0 : prev + 1));

  return (
    <div className="bg-[#123B60] text-white rounded-2xl overflow-hidden shadow-[0_14px_36px_-6px_rgba(18,59,96,0.28)] border border-[#ADB8C2]/25">
      <div className="px-6 pt-5 pb-3 flex items-center justify-between gap-3 border-b border-[#ADB8C2]/20">
        <div>
          <span className="text-[11px] font-bold uppercase tracking-[0.08em] text-[#45B8E8]">
            {title}
          </span>
          <div className="text-xs text-[#ADB8C2] mt-0.5 tabular-nums">
            Sistema {activeIdx + 1} de {slides.length}
          </div>
        </div>
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={handlePrev}
            aria-label="Sistema anterior"
            className="w-9 h-9 rounded-lg bg-white/10 hover:bg-[#45B8E8] hover:text-[#123B60] flex items-center justify-center transition-colors cursor-pointer"
          >
            <ChevronLeft className="w-4 h-4" />
          </button>
          <button
            type="button"
            onClick={handleNext}
            aria-label="Próximo sistema"
            className="w-9 h-9 rounded-lg bg-white/10 hover:bg-[#45B8E8] hover:text-[#123B60] flex items-center justify-center transition-colors cursor-pointer"
          >
            <ChevronRight className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Ilustração Técnica SVG do Componente */}
      <div className="relative bg-gradient-to-br from-[#0D2B47] to-[#123B60] p-6 border-b border-[#ADB8C2]/20">
        <svg viewBox="0 0 360 155" className="w-full h-36" role="img" aria-label={current.title}>
          <defs>
            <pattern id="techGridSm" width="18" height="18" patternUnits="userSpaceOnUse">
              <path d="M 18 0 L 0 0 0 18" fill="none" stroke="rgba(255,255,255,0.06)" strokeWidth="0.8" />
            </pattern>
          </defs>
          <rect width="360" height="155" fill="url(#techGridSm)" rx="8" />

          {current.visualKey === 'acm-tray' && (
            <g>
              <rect x="45" y="28" width="110" height="98" rx="3" fill="#343D46" stroke="#ADB8C2" strokeWidth="1.5" />
              <rect x="169" y="28" width="146" height="98" rx="3" fill="#ADB8C2" stroke="#F5F8FA" strokeWidth="1.5" />
              <rect x="155" y="28" width="14" height="98" fill="#123B60" />
              <line x1="162" y1="22" x2="162" y2="132" stroke="#45B8E8" strokeDasharray="3 3" strokeWidth="1.5" />
              <text x="162" y="146" textAnchor="middle" fill="#45B8E8" fontSize="10" fontWeight="700">
                JUNTA ESTRUTURAL 12mm + TARUCEL
              </text>
              <text x="100" y="82" textAnchor="middle" fill="#F5F8FA" fontSize="11" fontWeight="700">
                BANDEJA ACM
              </text>
              <text x="242" y="82" textAnchor="middle" fill="#123B60" fontSize="11" fontWeight="700">
                PVDF 4mm
              </text>
            </g>
          )}

          {current.visualKey === 'pillar' && (
            <g>
              <rect x="28" y="114" width="304" height="24" fill="#343D46" rx="2" />
              <rect x="65" y="24" width="16" height="96" fill="#0D2B47" stroke="#45B8E8" strokeWidth="1.2" />
              <rect x="279" y="24" width="16" height="96" fill="#0D2B47" stroke="#45B8E8" strokeWidth="1.2" />
              <rect x="81" y="30" width="198" height="84" fill="#45B8E8" fillOpacity="0.22" stroke="#45B8E8" strokeWidth="1.5" />
              <line x1="115" y1="44" x2="145" y2="96" stroke="#FFFFFF" strokeOpacity="0.35" strokeWidth="2" />
              <text x="180" y="130" textAnchor="middle" fill="#F5F8FA" fontSize="10" fontWeight="700">
                MURETA CONCRETO + CHUMBAMENTO ESTRUTURAL
              </text>
            </g>
          )}

          {current.visualKey === 'inox' && (
            <g>
              <line x1="35" y1="48" x2="325" y2="48" stroke="#ADB8C2" strokeWidth="8" strokeLinecap="round" />
              <circle cx="120" cy="48" r="18" fill="#343D46" stroke="#45B8E8" strokeWidth="3" />
              <circle cx="120" cy="48" r="6" fill="#F5F8FA" />
              <circle cx="240" cy="48" r="18" fill="#343D46" stroke="#45B8E8" strokeWidth="3" />
              <circle cx="240" cy="48" r="6" fill="#F5F8FA" />
              <rect x="85" y="66" width="190" height="68" fill="#45B8E8" fillOpacity="0.22" stroke="#45B8E8" strokeWidth="1.5" />
              <text x="180" y="148" textAnchor="middle" fill="#45B8E8" fontSize="10" fontWeight="700">
                FERRAGEM MACIÇA AÇO INOX 304 · ZERO OXIDAÇÃO
              </text>
            </g>
          )}

          {current.visualKey === 'track' && (
            <g>
              <rect x="36" y="24" width="288" height="22" rx="3" fill="#343D46" stroke="#ADB8C2" strokeWidth="1.5" />
              <rect x="52" y="46" width="120" height="78" fill="#45B8E8" fillOpacity="0.18" stroke="#45B8E8" strokeWidth="1.5" />
              <rect x="164" y="46" width="128" height="78" fill="#45B8E8" fillOpacity="0.30" stroke="#F5F8FA" strokeWidth="1.8" />
              <path d="M 196 86 L 242 86 M 234 79 L 242 86 L 234 93" stroke="#45B8E8" strokeWidth="2.2" fill="none" strokeLinecap="round" />
              <rect x="36" y="124" width="288" height="10" fill="#343D46" />
              <text x="180" y="148" textAnchor="middle" fill="#F5F8FA" fontSize="10" fontWeight="700">
                TRILHO MÚLTIPLO EM ALUMÍNIO + ROLDANA BLINDADA
              </text>
            </g>
          )}

          {current.visualKey === 'led' && (
            <g>
              <ellipse cx="180" cy="76" rx="96" ry="52" fill="#45B8E8" fillOpacity="0.22" />
              <rect x="96" y="34" width="168" height="84" rx="42" fill="#F5F8FA" fillOpacity="0.16" stroke="#F5F8FA" strokeWidth="2.5" />
              <line x1="138" y1="50" x2="165" y2="100" stroke="#FFFFFF" strokeOpacity="0.45" strokeWidth="2" />
              <text x="180" y="146" textAnchor="middle" fill="#45B8E8" fontSize="10" fontWeight="700">
                ILUMINAÇÃO DIFUSA CONTÍNUA · 3000K / 4000K / 6000K
              </text>
            </g>
          )}

          {current.visualKey === 'spring' && (
            <g>
              <rect x="64" y="20" width="150" height="92" fill="#45B8E8" fillOpacity="0.22" stroke="#45B8E8" strokeWidth="1.6" />
              <rect x="74" y="112" width="76" height="22" rx="3" fill="#343D46" stroke="#45B8E8" strokeWidth="1.8" />
              <circle cx="94" cy="123" r="4" fill="#45B8E8" />
              <path d="M 218 68 Q 272 68 278 106" stroke="#45B8E8" strokeDasharray="4 3" strokeWidth="2" fill="none" />
              <text x="180" y="148" textAnchor="middle" fill="#45B8E8" fontSize="10" fontWeight="700">
                MOLA HIDRÁULICA DE PISO · FECHAMENTO AMORTECIDO
              </text>
            </g>
          )}

          {(current.visualKey === 'structural' || current.visualKey === 'seal') && (
            <g>
              <rect x="44" y="28" width="272" height="94" rx="4" fill="#0D2B47" stroke="#ADB8C2" strokeWidth="1.2" />
              <rect x="64" y="42" width="232" height="18" fill="#343D46" stroke="#ADB8C2" strokeWidth="1.2" />
              <rect x="64" y="64" width="232" height="12" fill="#45B8E8" fillOpacity="0.35" stroke="#45B8E8" strokeWidth="1.2" />
              <rect x="64" y="80" width="232" height="26" fill="#45B8E8" fillOpacity="0.18" stroke="#F5F8FA" strokeWidth="1.5" />
              <text x="180" y="144" textAnchor="middle" fill="#F5F8FA" fontSize="10" fontWeight="700">
                {current.visualKey === 'seal'
                  ? 'EPDM + SILICONE ESTRUTURAL NEUTRO UV'
                  : 'PERFIL ESTRUTURAL CALIBRADO · PADRÃO VL'}
              </text>
            </g>
          )}
        </svg>
      </div>

      <div className="p-6 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
          <span className="font-mono text-[#45B8E8] font-semibold">{current.code}</span>
          <span className="text-[#ADB8C2] font-semibold">{current.badge}</span>
        </div>

        <div>
          <h3 className="text-lg font-bold text-white leading-snug">{current.title}</h3>
          <p className="text-sm text-[#F5F8FA]/85 mt-1.5 leading-relaxed">{current.subtitle}</p>
        </div>

        <ul className="space-y-2 pt-2 border-t border-[#ADB8C2]/20">
          {current.highlights.map((item, i) => (
            <li key={i} className="flex items-start gap-2 text-xs text-[#F5F8FA]/90">
              <CheckCircle2 className="w-4 h-4 text-[#45B8E8] shrink-0 mt-0.5" />
              <span>{item}</span>
            </li>
          ))}
        </ul>

        <div className="flex items-center gap-2 pt-2">
          {slides.map((s, idx) => (
            <button
              key={s.id}
              type="button"
              onClick={() => setActiveIdx(idx)}
              className={`flex-1 py-1.5 rounded-md text-[11px] font-bold transition-colors cursor-pointer truncate px-2 ${
                idx === activeIdx
                  ? 'bg-[#45B8E8] text-[#123B60]'
                  : 'bg-white/10 text-[#F5F8FA] hover:bg-white/20'
              }`}
            >
              0{idx + 1}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
};

/* ============================================================================
   2. ANATOMIA TÉCNICA FLUIDA EM 3 ABAS (SEM ÍCONES GENÉRICOS)
   ============================================================================ */
export const SpecialtyFluidAnatomy: React.FC<{ tabs: SpecialtyAnatomyTab[] }> = ({ tabs }) => {
  const [activeId, setActiveId] = useState(tabs[0]?.id || '');

  useEffect(() => {
    if (tabs[0]) setActiveId(tabs[0].id);
  }, [tabs]);

  const active = tabs.find((t) => t.id === activeId) || tabs[0];
  if (!active) return null;

  return (
    <div className="mt-2 space-y-4">
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-2 bg-[#FFFFFF] p-1.5 rounded-xl border border-[#ADB8C2]/60">
        {tabs.map((tab) => {
          const isActive = tab.id === active.id;
          return (
            <button
              key={tab.id}
              type="button"
              onClick={() => setActiveId(tab.id)}
              className={`px-3 py-2.5 rounded-lg text-left transition-all cursor-pointer ${
                isActive
                  ? 'bg-[#123B60] text-[#FFFFFF] shadow-xs border border-[#123B60]'
                  : 'text-[#343D46] hover:bg-[#F5F8FA]'
              }`}
            >
              <div className={`text-[10px] font-mono font-bold ${isActive ? 'text-[#45B8E8]' : 'text-[#123B60]'}`}>
                {tab.index}
              </div>
              <div className="text-xs font-bold truncate mt-0.5">{tab.label}</div>
            </button>
          );
        })}
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-12 gap-5 items-center bg-[#FFFFFF] p-5 rounded-xl border border-[#ADB8C2]/60">
        <div className="sm:col-span-5 bg-[#123B60] rounded-lg p-4">
          <svg viewBox="0 0 220 110" className="w-full h-24" aria-label={active.headline}>
            {active.cutawayType === 'acm-core' ? (
              <g>
                <rect x="20" y="18" width="180" height="10" fill="#45B8E8" rx="2" />
                <rect x="20" y="30" width="180" height="14" fill="#ADB8C2" rx="1" />
                <rect x="20" y="46" width="180" height="24" fill="#343D46" stroke="#ADB8C2" strokeWidth="1" />
                <rect x="20" y="72" width="180" height="14" fill="#ADB8C2" rx="1" />
                <text x="110" y="102" textAnchor="middle" fill="#F5F8FA" fontSize="9" fontWeight="700">
                  PVDF + ALUMÍNIO + NÚCLEO + ALUMÍNIO
                </text>
              </g>
            ) : active.cutawayType === 'laminated' || active.cutawayType === 'acoustic' ? (
              <g>
                <rect x="24" y="22" width="172" height="22" fill="#45B8E8" fillOpacity="0.35" stroke="#F5F8FA" strokeWidth="1.2" />
                <rect x="24" y="46" width="172" height="10" fill="#45B8E8" fillOpacity="0.9" />
                <rect x="24" y="58" width="172" height="22" fill="#45B8E8" fillOpacity="0.35" stroke="#F5F8FA" strokeWidth="1.2" />
                <text x="110" y="99" textAnchor="middle" fill="#F5F8FA" fontSize="9" fontWeight="700">
                  VIDRO + PELÍCULA PVB ESTRUTURAL + VIDRO
                </text>
              </g>
            ) : active.cutawayType === 'solar' ? (
              <g>
                <rect x="92" y="16" width="22" height="72" fill="#45B8E8" fillOpacity="0.32" stroke="#45B8E8" strokeWidth="1.5" />
                <path d="M 26 36 L 86 36 M 78 30 L 86 36 L 78 42" stroke="#F5F8FA" strokeWidth="2" fill="none" />
                <path d="M 86 52 L 32 72" stroke="#ADB8C2" strokeDasharray="3 2" strokeWidth="2" fill="none" />
                <path d="M 118 50 L 184 50" stroke="#45B8E8" strokeWidth="2" strokeOpacity="0.6" />
                <text x="110" y="102" textAnchor="middle" fill="#45B8E8" fontSize="9" fontWeight="700">
                  SOL REFLETIDO · LUZ NATURAL FILTRADA
                </text>
              </g>
            ) : (
              <g>
                <rect x="34" y="24" width="152" height="52" rx="4" fill="#45B8E8" fillOpacity="0.22" stroke="#45B8E8" strokeWidth="1.6" />
                <line x1="34" y1="50" x2="186" y2="50" stroke="#45B8E8" strokeDasharray="4 4" strokeWidth="1.2" />
                <circle cx="110" cy="50" r="14" fill="#123B60" stroke="#45B8E8" strokeWidth="2" />
                <text x="110" y="98" textAnchor="middle" fill="#45B8E8" fontSize="9" fontWeight="700">
                  {active.metric.toUpperCase()}
                </text>
              </g>
            )}
          </svg>
        </div>

        <div className="sm:col-span-7 space-y-1.5">
          <div className="flex items-center justify-between gap-2">
            <h4 className="text-base font-bold text-[#123B60]">{active.headline}</h4>
            <span className="text-[11px] font-mono font-bold text-[#123B60] bg-[#F5F8FA] px-2 py-0.5 rounded border border-[#ADB8C2]/50 whitespace-nowrap">
              {active.metric}
            </span>
          </div>
          <p className="text-sm text-[#343D46] leading-relaxed">{active.detail}</p>
        </div>
      </div>
    </div>
  );
};

/* ============================================================================
   3. SIMULADOR CINEMÁTICO / TÉCNICO SVG PARA TODAS AS 14 ESPECIALIDADES
   ============================================================================ */
export const SpecialtyKinematicSimulator: React.FC<{
  family: SimulatorFamily;
  variant: string;
  finishId: string;
  secondaryId: string;
  controlPercent: number;
  compact?: boolean;
}> = ({ family, variant, finishId, secondaryId, controlPercent, compact = false }) => {
  const glass = resolveGlassVisual(finishId);
  const frame = resolveFrameColor(secondaryId);
  const p = Math.max(0, Math.min(100, controlPercent)) / 100;

  const acmFill =
    finishId === 'champanhe'
      ? '#C5B091'
      : finishId === 'preto'
        ? '#1A1C20'
        : finishId === 'amadeirado'
          ? '#8C5835'
          : '#343D46';
  const acmAccent = finishId === 'champanhe' ? '#343D46' : '#ADB8C2';

  const ledGlow =
    secondaryId === '3000k'
      ? '#FBBF24'
      : secondaryId === '4000k'
        ? '#FEF3C7'
        : secondaryId === '6000k'
          ? '#E0F2FE'
          : 'none';

  return (
    <div
      className={`w-full h-full bg-[#123B60] text-white flex flex-col justify-between ${
        compact ? 'p-3' : 'p-4 sm:p-5 rounded-xl border border-[#ADB8C2]/25'
      }`}
    >
      <div className="flex items-center justify-between gap-2 text-[10px] font-mono text-[#ADB8C2] mb-2">
        <span className="text-[#45B8E8] font-bold uppercase truncate">
          Simulação Técnica · {variant.replace(/-/g, ' ')}
        </span>
        <span className="tabular-nums shrink-0">
          {family === 'espelho'
            ? secondaryId.toUpperCase()
            : family === 'divisoria' && (variant === 'polarizada' || finishId === 'polarizado')
              ? p > 0.5
                ? 'MODO FOSCO'
                : 'TRANSPARENTE'
              : `${Math.round(p * 100)}%`}
        </span>
      </div>

      <svg
        viewBox="0 0 420 230"
        className="w-full h-full max-h-[250px]"
        role="img"
        aria-label={`Diagrama técnico interativo ${family} - ${variant}`}
      >
        <defs>
          <pattern id="simBlueprintGrid" width="20" height="20" patternUnits="userSpaceOnUse">
            <path d="M 20 0 L 0 0 0 20" fill="none" stroke="rgba(148,163,184,0.09)" strokeWidth="0.7" />
          </pattern>
        </defs>
        <rect width="420" height="230" fill="url(#simBlueprintGrid)" rx="6" />

        {/* === 14. REVESTIMENTO EM ACM === */}
        {family === 'acm' && (
          <g>
            {/* Elevação Fachada ACM */}
            <text x="16" y="18" fill="#94A3B8" fontSize="9" fontWeight="700">
              ELEVAÇÃO · MODULAÇÃO DE BANDEJAS ACM
            </text>
            <rect x="20" y="28" width="248" height="145" fill="#0F2537" stroke="#475569" strokeWidth="1" />
            {(() => {
              const cols = variant === 'porta-acm' ? 2 : p > 0.55 ? 4 : 3;
              const rows = variant === 'marquise' ? 2 : 3;
              const gap = 4;
              const panelW = (240 - gap * (cols + 1)) / cols;
              const panelH = (135 - gap * (rows + 1)) / rows;
              const panels: React.ReactNode[] = [];
              for (let r = 0; r < rows; r++) {
                for (let c = 0; c < cols; c++) {
                  const isWindow =
                    (variant === 'fachada-modulada' || variant === 'retrofit') &&
                    r === rows - 1 &&
                    c > 0 &&
                    c < cols - 1;
                  const isAccent = (c === 0 && variant === 'volumetria-3d') || (r === 0 && variant === 'marquise');
                  panels.push(
                    <rect
                      key={`${r}-${c}`}
                      x={24 + gap + c * (panelW + gap)}
                      y={32 + gap + r * (panelH + gap)}
                      width={panelW}
                      height={panelH}
                      rx="1.5"
                      fill={isWindow ? '#38BDF8' : isAccent ? acmAccent : acmFill}
                      fillOpacity={isWindow ? 0.35 : 0.96}
                      stroke={isWindow ? '#7DD3FC' : '#CBD5E1'}
                      strokeOpacity={isWindow ? 0.8 : 0.35}
                      strokeWidth="1"
                    />
                  );
                }
              }
              return panels;
            })()}
            {/* Corte Esquemático de Montagem */}
            <text x="284" y="18" fill="#45B8E8" fontSize="9" fontWeight="700">
              CORTE DE MONTAGEM
            </text>
            <rect x="284" y="28" width="118" height="145" fill="#0D2234" stroke="#334155" strokeWidth="1" rx="4" />
            <rect x="296" y="42" width="14" height="116" fill="#475569" />
            <rect x="314" y="54" width="18" height="18" fill="#94A3B8" />
            <rect x="314" y="114" width="18" height="18" fill="#94A3B8" />
            <path d="M 338 44 L 352 44 L 352 94 L 338 94" fill="none" stroke={acmFill} strokeWidth="5" />
            <path d="M 338 104 L 352 104 L 352 154 L 338 154" fill="none" stroke={acmAccent} strokeWidth="5" />
            <line x1="352" y1="99" x2="386" y2="99" stroke="#45B8E8" strokeWidth="1.5" />
            <text x="342" y="196" textAnchor="middle" fill="#E2E8F0" fontSize="9">
              Subestrutura 40×40 + Bandeja
            </text>
            <text x="144" y="196" textAnchor="middle" fill="#94A3B8" fontSize="9">
              Junta 12mm · Alumínio Composto {secondaryId.toUpperCase()}
            </text>
          </g>
        )}

        {/* === 15. MURO DE VIDRO === */}
        {family === 'muro-vidro' && (
          <g>
            <text x="16" y="18" fill="#94A3B8" fontSize="9" fontWeight="700">
              ELEVAÇÃO FRONTAL · MURO DE VIDRO &amp; JARDIM
            </text>
            {/* Silhueta de Jardim Subtropical atrás do vidro */}
            <circle cx="85" cy="112" r="28" fill="#15803D" fillOpacity="0.32" />
            <circle cx="165" cy="100" r="36" fill="#16A34A" fillOpacity="0.28" />
            <circle cx="255" cy="110" r="30" fill="#15803D" fillOpacity="0.32" />
            {/* Mureta de concreto */}
            <rect x="20" y="138" width="252" height="34" fill="#475569" stroke="#94A3B8" strokeWidth="1" />
            {/* Painéis de vidro ajustáveis pela altura (slider) */}
            {(() => {
              const glassH = 56 + p * 36;
              const topY = 138 - glassH;
              const isPerfilU = variant === 'perfil-u' || secondaryId === 'perfil-u';
              const isTorres = variant === 'torres-inox' || secondaryId === 'torres-inox';
              return (
                <g>
                  {[0, 1, 2].map((i) => (
                    <g key={i}>
                      <rect
                        x={28 + i * 80}
                        y={topY}
                        width={76}
                        height={glassH - (isTorres ? 8 : 0)}
                        fill={glass.fill}
                        fillOpacity={glass.opacity}
                        stroke={glass.stroke}
                        strokeWidth="1.5"
                      />
                      {isTorres && (
                        <>
                          <rect x={42 + i * 80} y={124} width="8" height="15" fill="#CBD5E1" rx="1" />
                          <rect x={82 + i * 80} y={124} width="8" height="15" fill="#CBD5E1" rx="1" />
                        </>
                      )}
                    </g>
                  ))}
                  {!isPerfilU && !isTorres &&
                    [0, 1, 2, 3].map((i) => (
                      <rect
                        key={i}
                        x={24 + i * 80}
                        y={topY - 2}
                        width="6"
                        height={glassH + 8}
                        fill={frame}
                        stroke="#45B8E8"
                        strokeWidth="0.6"
                      />
                    ))}
                  {isPerfilU && (
                    <rect x="24" y="130" width="244" height="10" fill={frame} stroke="#45B8E8" strokeWidth="1" />
                  )}
                </g>
              );
            })()}
            {/* Planta Baixa de Implantação */}
            <text x="292" y="18" fill="#45B8E8" fontSize="9" fontWeight="700">
              PLANTA IMPLANTAÇÃO
            </text>
            <rect x="290" y="28" width="112" height="144" fill="#0D2234" stroke="#334155" rx="4" />
            <rect x="304" y="54" width="84" height="44" fill="#15803D" fillOpacity="0.22" stroke="#22C55E" strokeDasharray="3 2" />
            <text x="346" y="80" textAnchor="middle" fill="#86EFAC" fontSize="9" fontWeight="700">
              JARDIM / CASA
            </text>
            <line x1="304" y1="118" x2="388" y2="118" stroke="#45B8E8" strokeWidth="4" />
            <text x="346" y="142" textAnchor="middle" fill="#94A3B8" fontSize="8">
              CALÇADA / RUA
            </text>
            <text x="146" y="196" textAnchor="middle" fill="#E2E8F0" fontSize="9">
              Altura vidro simulada: {(1.1 + p * 0.9).toFixed(2)}m · {finishId.toUpperCase()}
            </text>
          </g>
        )}

        {/* === 04. FECHAMENTO DE SACADA === */}
        {family === 'sacada' && (
          <g>
            <text x="16" y="18" fill="#94A3B8" fontSize="9" fontWeight="700">
              VISTA PANORÂMICA · {variant === 'roll-door' ? 'ROLL DOOR' : 'RECOLHIMENTO 90°'}
            </text>
            <rect x="20" y="28" width="240" height="140" fill="#0D2234" stroke="#475569" />
            <rect x="20" y="132" width="240" height="36" fill="#334155" />
            {[0, 1, 2, 3, 4].map((i) => {
              const baseW = 46;
              const isRoll = variant === 'roll-door';
              const xPos = isRoll
                ? 24 + i * baseW - p * i * 32
                : 24 + i * baseW - p * i * 40;
              const widthLeaf = isRoll ? baseW - 2 : baseW - 2 - p * 32;
              return (
                <rect
                  key={i}
                  x={xPos}
                  y="32"
                  width={Math.max(10, widthLeaf)}
                  height="98"
                  fill={glass.fill}
                  fillOpacity={glass.opacity}
                  stroke={glass.stroke}
                  strokeWidth="1.4"
                />
              );
            })}
            <text x="278" y="18" fill="#45B8E8" fontSize="9" fontWeight="700">
              PLANTA BAIXA
            </text>
            <rect x="278" y="28" width="124" height="140" fill="#0D2234" stroke="#334155" rx="4" />
            <line x1="290" y1="62" x2="390" y2="62" stroke="#64748B" strokeWidth="3" />
            {[0, 1, 2, 3].map((i) => {
              if (variant === 'roll-door') {
                return (
                  <line
                    key={i}
                    x1={294 + i * 22 - p * i * 16}
                    y1={64 + i * 5}
                    x2={316 + i * 22 - p * i * 16}
                    y2={64 + i * 5}
                    stroke="#45B8E8"
                    strokeWidth="2.5"
                  />
                );
              }
              const angle = p * 88;
              const cx = 294 + i * 23 * (1 - p * 0.72);
              return (
                <g key={i} transform={`translate(${cx}, 62) rotate(${angle})`}>
                  <line x1="0" y1="0" x2="22" y2="0" stroke="#45B8E8" strokeWidth="2.5" />
                </g>
              );
            })}
            <text x="340" y="148" textAnchor="middle" fill="#94A3B8" fontSize="8">
              {variant === 'roll-door' ? 'Trilhos paralelos' : 'Estacionamento 90°'}
            </text>
            <text x="140" y="196" textAnchor="middle" fill="#E2E8F0" fontSize="9">
              Vão livre aberto: {Math.round(p * (variant === 'roll-door' ? 75 : 95))}%
            </text>
          </g>
        )}

        {/* === 03. ESPELHOS SOB MEDIDA === */}
        {family === 'espelho' && (
          <g>
            <text x="16" y="18" fill="#94A3B8" fontSize="9" fontWeight="700">
              SIMULAÇÃO DE ILUMINAÇÃO LED &amp; TONALIDADE
            </text>
            <rect x="20" y="28" width="380" height="152" fill="#1E293B" rx="6" />
            {ledGlow !== 'none' && (
              <ellipse
                cx="210"
                cy="102"
                rx={variant === 'painel-bronze' ? 132 : 84}
                ry={variant === 'painel-bronze' ? 58 : 56}
                fill={ledGlow}
                fillOpacity={0.22 + p * 0.25}
              />
            )}
            {variant === 'led-redondo' ? (
              <circle
                cx="210"
                cy="102"
                r="52"
                fill={glass.fill}
                fillOpacity={0.78}
                stroke={ledGlow !== 'none' ? ledGlow : '#CBD5E1'}
                strokeWidth="3"
              />
            ) : variant === 'organico' ? (
              <path
                d="M 162 146 C 148 112, 160 54, 206 50 C 254 46, 272 86, 260 128 C 252 152, 178 158, 162 146 Z"
                fill={glass.fill}
                fillOpacity={0.78}
                stroke={ledGlow !== 'none' ? ledGlow : '#CBD5E1'}
                strokeWidth="3"
              />
            ) : (
              <g>
                <rect
                  x="94"
                  y="48"
                  width="232"
                  height="108"
                  rx="2"
                  fill={glass.fill}
                  fillOpacity={0.74}
                  stroke={ledGlow !== 'none' ? ledGlow : '#CBD5E1'}
                  strokeWidth="2.5"
                />
                <line x1="171" y1="48" x2="171" y2="156" stroke="#FFFFFF" strokeOpacity="0.45" strokeWidth="1" />
                <line x1="248" y1="48" x2="248" y2="156" stroke="#FFFFFF" strokeOpacity="0.45" strokeWidth="1" />
              </g>
            )}
            <line x1="184" y1="72" x2="206" y2="122" stroke="#FFFFFF" strokeOpacity="0.55" strokeWidth="2.5" />
            <text x="210" y="204" textAnchor="middle" fill="#E2E8F0" fontSize="9">
              Espelho {finishId.toUpperCase()} · Intensidade LED {Math.round(p * 100)}% ({secondaryId.toUpperCase()})
            </text>
          </g>
        )}

        {/* === 05. GUARDA-CORPO === */}
        {family === 'guarda-corpo' && (
          <g>
            <text x="16" y="18" fill="#94A3B8" fontSize="9" fontWeight="700">
              SISTEMA DE FIXAÇÃO · ALTURA MÍNIMA 1,10M
            </text>
            <rect x="20" y="144" width="236" height="28" fill="#475569" />
            <rect
              x="28"
              y="46"
              width="220"
              height="96"
              fill={glass.fill}
              fillOpacity={glass.opacity}
              stroke={glass.stroke}
              strokeWidth="1.6"
            />
            {variant === 'embutido' && <rect x="24" y="138" width="228" height="14" fill="#0F172A" stroke="#45B8E8" strokeWidth="1.2" />}
            {variant === 'botoes' &&
              [56, 114, 172, 222].map((cx) => (
                <g key={cx}>
                  <circle cx={cx} cy="128" r="6" fill="#E2E8F0" stroke="#45B8E8" strokeWidth="1.4" />
                  <circle cx={cx} cy="154" r="6" fill="#E2E8F0" stroke="#45B8E8" strokeWidth="1.4" />
                </g>
              ))}
            {variant === 'torres' &&
              [52, 128, 204].map((x) => (
                <rect key={x} x={x} y="122" width="12" height="24" rx="2" fill="#CBD5E1" stroke="#45B8E8" strokeWidth="1.2" />
              ))}
            {variant === 'colunas-corrimao' && (
              <>
                <rect x="24" y="42" width="228" height="7" fill={frame} />
                {[28, 134, 240].map((x) => (
                  <rect key={x} x={x} y="48" width="8" height="98" fill={frame} />
                ))}
              </>
            )}
            <text x="278" y="18" fill="#45B8E8" fontSize="9" fontWeight="700">
              CORTE LAMINADO
            </text>
            <rect x="278" y="28" width="124" height="144" fill="#0D2234" stroke="#334155" rx="4" />
            <rect x="326" y="42" width="10" height="86" fill="#38BDF8" fillOpacity="0.45" />
            <rect x="336" y="42" width="5" height="86" fill="#F59E0B" />
            <rect x="341" y="42" width="10" height="86" fill="#38BDF8" fillOpacity="0.45" />
            <rect x="308" y="128" width="64" height="28" fill="#475569" />
            <text x="340" y="196" textAnchor="middle" fill="#FDE68A" fontSize="9">
              Laminado + PVB
            </text>
            <text x="138" y="196" textAnchor="middle" fill="#E2E8F0" fontSize="9">
              Altura de segurança: {(1.1 + p * 0.2).toFixed(2)}m
            </text>
          </g>
        )}

        {/* === 07. JANELAS === */}
        {family === 'janela' && (
          <g>
            <text x="16" y="18" fill="#94A3B8" fontSize="9" fontWeight="700">
              MOVIMENTO DA JANELA · {variant.toUpperCase()}
            </text>
            <rect x="24" y="30" width="214" height="136" fill="#0D2234" stroke={frame} strokeWidth="4" />
            {variant === 'maxim-ar' || variant === 'basculante' ? (
              <g>
                <polygon
                  points={`30,36 232,36 ${232 + p * 18},${160 - p * 34} ${30 - p * 8},${160 - p * 34}`}
                  fill={glass.fill}
                  fillOpacity={glass.opacity}
                  stroke="#45B8E8"
                  strokeWidth="1.8"
                />
                {/* Corte Lateral Maxim-Ar */}
                <text x="268" y="18" fill="#45B8E8" fontSize="9" fontWeight="700">
                  PROJEÇÃO LATERAL
                </text>
                <rect x="268" y="30" width="132" height="136" fill="#0D2234" stroke="#334155" rx="4" />
                <line x1="306" y1="42" x2="306" y2="154" stroke="#94A3B8" strokeWidth="4" />
                <line
                  x1="306"
                  y1={46 + p * 14}
                  x2={306 + p * 66}
                  y2={148 - p * 16}
                  stroke="#45B8E8"
                  strokeWidth="4"
                />
                <text x="334" y="196" textAnchor="middle" fill="#E2E8F0" fontSize="9">
                  Abertura externa: {Math.round(p * 85)}°
                </text>
              </g>
            ) : (
              <g>
                <rect x="30" y="36" width="98" height="124" fill={glass.fill} fillOpacity={glass.opacity} stroke={glass.stroke} strokeWidth="1.4" />
                <rect
                  x={128 - p * 84}
                  y="36"
                  width="104"
                  height="124"
                  fill={glass.fill}
                  fillOpacity={glass.opacity + 0.12}
                  stroke="#45B8E8"
                  strokeWidth="1.8"
                />
                <text x="334" y="102" textAnchor="middle" fill="#45B8E8" fontSize="10" fontWeight="700">
                  CORRER 8mm
                </text>
                <text x="334" y="118" textAnchor="middle" fill="#94A3B8" fontSize="9">
                  Folha aberta: {Math.round(p * 100)}%
                </text>
              </g>
            )}
            <text x="131" y="196" textAnchor="middle" fill="#94A3B8" fontSize="9">
              Esquadria {secondaryId.toUpperCase()} · Vidro {finishId.toUpperCase()}
            </text>
          </g>
        )}

        {/* === 09. COBERTURA DE VIDRO === */}
        {family === 'cobertura' && (
          <g>
            <text x="16" y="18" fill="#94A3B8" fontSize="9" fontWeight="700">
              PERGOLADO &amp; CONTROLE SOLAR · CAIMENTO 5%
            </text>
            {/* Colunas e vigas */}
            <rect x="46" y="76" width="12" height="96" fill="#7C4F2B" />
            <rect x="336" y="96" width="12" height="76" fill="#7C4F2B" />
            <line x1="36" y1="74" x2="364" y2="96" stroke="#1E293B" strokeWidth="10" />
            {/* Vidro laminado fixo + módulo retrátil */}
            <polygon
              points="40,68 202,79 202,85 40,74"
              fill={glass.fill}
              fillOpacity={0.75}
              stroke="#45B8E8"
              strokeWidth="1.6"
            />
            <polygon
              points={`${204 - p * 120},${79 - p * 8} ${362 - p * 120},${90 - p * 8} ${362 - p * 120},${96 - p * 8} ${204 - p * 120},${85 - p * 8}`}
              fill="#38BDF8"
              fillOpacity="0.65"
              stroke="#FDE68A"
              strokeWidth="1.6"
            />
            {/* Raios solares refletidos */}
            <path d="M 110 26 L 136 66 L 164 34" stroke="#FBBF24" strokeWidth="2" fill="none" />
            <text x="180" y="42" fill="#FDE68A" fontSize="9" fontWeight="700">
              UV 99% BLOQUEADO
            </text>
            <text x="210" y="196" textAnchor="middle" fill="#E2E8F0" fontSize="9">
              {variant === 'retratil-aberto' || secondaryId === 'retratil'
                ? `Módulo retrátil aberto: ${Math.round(p * 100)}%`
                : 'Cobertura fixa laminada · Calha frontal integrada'}
            </text>
          </g>
        )}

        {/* === 10. DIVISÓRIAS === */}
        {family === 'divisoria' && (
          <g>
            <text x="16" y="18" fill="#94A3B8" fontSize="9" fontWeight="700">
              DIVISÓRIA PISO-TETO · {variant.toUpperCase()}
            </text>
            {(() => {
              const isPolarized = variant === 'polarizada' || finishId === 'polarizado';
              const frostedOpacity = isPolarized ? 0.22 + p * 0.68 : glass.opacity;
              return (
                <g>
                  <rect
                    x="32"
                    y="30"
                    width="356"
                    height="140"
                    fill={isPolarized ? '#F8FAFC' : glass.fill}
                    fillOpacity={frostedOpacity}
                    stroke={frame}
                    strokeWidth="4"
                  />
                  {[121, 210, 299].map((x) => (
                    <line key={x} x1={x} y1="30" x2={x} y2="170" stroke={frame} strokeWidth={variant === 'industrial' ? 3 : 1} />
                  ))}
                  {variant === 'industrial' &&
                    [76, 122].map((y) => (
                      <line key={y} x1="32" y1={y} x2="388" y2={y} stroke={frame} strokeWidth="2.5" />
                    ))}
                  {variant === 'acustica-persiana' &&
                    [44, 58, 72, 86, 100, 114, 128, 142, 156].map((y) => (
                      <line
                        key={y}
                        x1="38"
                        y1={y}
                        x2="382"
                        y2={y}
                        stroke="#CBD5E1"
                        strokeOpacity={0.18 + p * 0.65}
                        strokeWidth="2"
                      />
                    ))}
                </g>
              );
            })()}
            <text x="210" y="196" textAnchor="middle" fill="#E2E8F0" fontSize="9">
              {variant === 'polarizada' || finishId === 'polarizado'
                ? p > 0.5
                  ? 'Vidro Polarizado: MODO FOSCO ATIVO (Privacidade)'
                  : 'Vidro Polarizado: MODO TRANSPARENTE'
                : `Acabamento ${secondaryId.toUpperCase()} · Montagem seca sobre piso pronto`}
            </text>
          </g>
        )}

        {/* === 11. FACHADAS & 12. VITRINES === */}
        {(family === 'fachada' || family === 'vitrine') && (
          <g>
            <text x="16" y="18" fill="#94A3B8" fontSize="9" fontWeight="700">
              {family === 'fachada' ? 'MODULAÇÃO FACHADA DE VIDRO' : 'VITRINE COMERCIAL · JUNTA SECA'}
            </text>
            <rect x="28" y="30" width="364" height="140" fill="#0F2537" stroke={frame} strokeWidth="3" />
            {[0, 1, 2, 3].map((i) => (
              <g key={i}>
                <rect
                  x={34 + i * 88}
                  y="34"
                  width="85"
                  height="132"
                  fill={glass.fill}
                  fillOpacity={family === 'vitrine' && finishId === 'extra-clear' ? 0.16 : glass.opacity}
                  stroke={family === 'vitrine' ? '#E0F2FE' : '#45B8E8'}
                  strokeOpacity="0.65"
                  strokeWidth="1"
                />
                {variant === 'spider-glass' && (
                  <>
                    <circle cx={34 + i * 88} cy="62" r="4" fill="#E2E8F0" />
                    <circle cx={34 + i * 88} cy="138" r="4" fill="#E2E8F0" />
                  </>
                )}
              </g>
            ))}
            {variant === 'pele-vidro' && (
              <rect
                x="122"
                y={64 - p * 8}
                width="85"
                height="48"
                fill="#45B8E8"
                fillOpacity="0.35"
                stroke="#FFFFFF"
                strokeWidth="1.6"
              />
            )}
            <text x="210" y="196" textAnchor="middle" fill="#E2E8F0" fontSize="9">
              {family === 'vitrine'
                ? `Junta seca sem colunas · ${finishId.toUpperCase()}`
                : `Sistema ${variant.replace(/-/g, ' ')} · Controle solar ${finishId.toUpperCase()}`}
            </text>
          </g>
        )}

        {/* === 13. MANUTENÇÃO === */}
        {family === 'manutencao' && (
          <g>
            <text x="16" y="18" fill="#94A3B8" fontSize="9" fontWeight="700">
              DIAGNÓSTICO INTERATIVO DE PONTO CRÍTICO
            </text>
            <rect x="52" y="32" width="316" height="134" fill="#0D2234" stroke="#475569" strokeWidth="2" />
            <rect x="64" y="42" width="142" height="114" fill="#38BDF8" fillOpacity="0.2" stroke="#7DD3FC" strokeWidth="1.4" />
            <rect
              x={208 - p * 45}
              y="42"
              width="142"
              height="114"
              fill="#38BDF8"
              fillOpacity="0.32"
              stroke="#45B8E8"
              strokeWidth="1.6"
            />
            {/* Pontos de diagnóstico (Paleta Azul v1.0 - Zero Vermelho) */}
            <circle cx="235" cy="44" r="9" fill={variant === 'revisao-box' || variant === 'revisao-sacada' ? '#45B8E8' : '#343D46'} stroke="#F5F8FA" strokeWidth="1.5" />
            <circle cx="235" cy="156" r="9" fill={variant === 'mola-piso' ? '#45B8E8' : '#343D46'} stroke="#F5F8FA" strokeWidth="1.5" />
            <line x1="64" y1="36" x2="352" y2="36" stroke={variant === 'vedacao-cobertura' ? '#45B8E8' : '#ADB8C2'} strokeWidth="3" />
            <text x="210" y="196" textAnchor="middle" fill="#45B8E8" fontSize="9" fontWeight="700">
              PONTO DE INTERVENÇÃO: {variant.replace(/-/g, ' ').toUpperCase()}
            </text>
          </g>
        )}

        {/* === 02. VIDRO TEMPERADO, 06. PORTAS & 08. ESQUADRIAS === */}
        {(family === 'vidro-temperado' || family === 'porta' || family === 'esquadria') && (
          <g>
            <text x="16" y="18" fill="#94A3B8" fontSize="9" fontWeight="700">
              VISTA FRONTAL &amp; ABERTURA · {variant.replace(/-/g, ' ').toUpperCase()}
            </text>
            <rect x="20" y="28" width="244" height="142" fill="#0D2234" stroke={frame} strokeWidth="4" />

            {variant === 'pivotante' || variant === 'giro-simples' || variant === 'vai-e-vem' ? (
              <g>
                <rect x="26" y="34" width="108" height="130" fill={glass.fill} fillOpacity={glass.opacity} stroke={glass.stroke} strokeWidth="1.4" />
                <polygon
                  points={`136,34 ${254 - p * 42},${34 + p * 12} ${254 - p * 42},${164 - p * 12} 136,164`}
                  fill={glass.fill}
                  fillOpacity={glass.opacity + 0.14}
                  stroke="#45B8E8"
                  strokeWidth="1.8"
                />
                <text x="282" y="18" fill="#45B8E8" fontSize="9" fontWeight="700">
                  PLANTA · {variant === 'vai-e-vem' ? '180°' : 'GIRO'}
                </text>
                <rect x="280" y="28" width="120" height="142" fill="#0D2234" stroke="#334155" rx="4" />
                <line x1="294" y1="88" x2="334" y2="88" stroke="#94A3B8" strokeWidth="3" />
                <g transform={`translate(334, 88) rotate(${-p * 85})`}>
                  <line x1="0" y1="0" x2="54" y2="0" stroke="#45B8E8" strokeWidth="3" />
                </g>
                <path d="M 388 88 A 54 54 0 0 0 334 34" fill="none" stroke="#45B8E8" strokeDasharray="3 3" strokeOpacity="0.6" />
              </g>
            ) : variant === 'giro-visor' ? (
              <g>
                {/* Folha Fixa Lateral (1F) + Folha de Giro 90° (1M) */}
                <rect x="26" y="34" width="96" height="130" fill={glass.fill} fillOpacity={glass.opacity} stroke={glass.stroke} strokeWidth="1.4" />
                <line x1="122" y1="34" x2="122" y2="164" stroke="#94A3B8" strokeWidth="2.5" />
                <polygon
                  points={`124,34 ${254 - p * 44},${34 + p * 12} ${254 - p * 44},${164 - p * 12} 124,164`}
                  fill={glass.fill}
                  fillOpacity={glass.opacity + 0.16}
                  stroke="#45B8E8"
                  strokeWidth="1.8"
                />
                <circle cx="127" cy="60" r="2.5" fill="#E2E8F0" />
                <circle cx="127" cy="138" r="2.5" fill="#E2E8F0" />
                <text x="74" y="102" textAnchor="middle" fill="#CBD5E1" fontSize="8" fontWeight="700">
                  FIXO 1F
                </text>
                <text x="282" y="18" fill="#45B8E8" fontSize="9" fontWeight="700">
                  PLANTA · 1F + 1M
                </text>
                <rect x="280" y="28" width="120" height="142" fill="#0D2234" stroke="#334155" rx="4" />
                <line x1="292" y1="92" x2="334" y2="92" stroke="#94A3B8" strokeWidth="3.5" />
                <g transform={`translate(334, 92) rotate(${-p * 88})`}>
                  <line x1="0" y1="0" x2="54" y2="0" stroke="#45B8E8" strokeWidth="3" />
                </g>
                <path d="M 388 92 A 54 54 0 0 0 334 38" fill="none" stroke="#45B8E8" strokeDasharray="3 3" strokeOpacity="0.65" />
              </g>
            ) : variant === 'portinha-bancada' ? (
              <g>
                {/* Tampo da Bancada / Balcão */}
                <rect x="22" y="34" width="240" height="14" fill="#334155" stroke="#94A3B8" strokeWidth="1.2" rx="2" />
                <text x="142" y="44" textAnchor="middle" fill="#E2E8F0" fontSize="7.5" fontWeight="700">
                  TAMPO / BANCADA EXISTENTE
                </text>
                {/* Interior escuro do gabinete */}
                <rect x="30" y="48" width="224" height="114" fill="#081623" stroke="#1E293B" strokeWidth="1.5" />
                {/* 2 Portinhas de Giro sob Bancada articulando para fora */}
                <polygon
                  points={`32,50 ${140 - p * 46},${50 + p * 8} ${140 - p * 46},${160 - p * 8} 32,160`}
                  fill={glass.fill}
                  fillOpacity={glass.opacity + 0.16}
                  stroke="#45B8E8"
                  strokeWidth="1.8"
                />
                <polygon
                  points={`252,50 ${144 + p * 46},${50 + p * 8} ${144 + p * 46},${160 - p * 8} 252,160`}
                  fill={glass.fill}
                  fillOpacity={glass.opacity + 0.16}
                  stroke="#45B8E8"
                  strokeWidth="1.8"
                />
                <text x="282" y="18" fill="#45B8E8" fontSize="9" fontWeight="700">
                  PLANTA · BALCÃO
                </text>
                <rect x="280" y="28" width="120" height="142" fill="#0D2234" stroke="#334155" rx="4" />
                <rect x="292" y="42" width="96" height="44" fill="#1E293B" stroke="#475569" strokeWidth="1" />
                <g transform={`translate(294, 86) rotate(${p * 82})`}>
                  <line x1="0" y1="0" x2="45" y2="0" stroke="#45B8E8" strokeWidth="3" />
                </g>
                <g transform={`translate(386, 86) rotate(${180 - p * 82})`}>
                  <line x1="0" y1="0" x2="45" y2="0" stroke="#45B8E8" strokeWidth="3" />
                </g>
              </g>
            ) : variant === 'persiana-integrada' ? (
              <g>
                <rect x="26" y="34" width="232" height="130" fill={glass.fill} fillOpacity={glass.opacity} stroke={glass.stroke} />
                <rect x="26" y="34" width="232" height={16 + p * 112} fill="#1E293B" stroke="#94A3B8" strokeWidth="1.2" />
                <text x="340" y="102" textAnchor="middle" fill="#45B8E8" fontSize="10" fontWeight="700">
                  BLACKOUT {Math.round(p * 100)}%
                </text>
              </g>
            ) : (
              <g>
                {/* 4 folhas: 2 fixas laterais + 2 móveis centrais abrindo para os lados */}
                <rect x="26" y="34" width="58" height="130" fill={glass.fill} fillOpacity={glass.opacity} stroke={glass.stroke} />
                <rect x="200" y="34" width="58" height="130" fill={glass.fill} fillOpacity={glass.opacity} stroke={glass.stroke} />
                <rect
                  x={84 - p * 50}
                  y="34"
                  width="58"
                  height="130"
                  fill={glass.fill}
                  fillOpacity={glass.opacity + 0.14}
                  stroke="#45B8E8"
                  strokeWidth="1.6"
                />
                <rect
                  x={142 + p * 50}
                  y="34"
                  width="58"
                  height="130"
                  fill={glass.fill}
                  fillOpacity={glass.opacity + 0.14}
                  stroke="#45B8E8"
                  strokeWidth="1.6"
                />
                {/* Planta Baixa */}
                <text x="282" y="18" fill="#45B8E8" fontSize="9" fontWeight="700">
                  PLANTA · CORRER
                </text>
                <rect x="280" y="28" width="120" height="142" fill="#0D2234" stroke="#334155" rx="4" />
                <line x1="292" y1="92" x2="318" y2="92" stroke="#94A3B8" strokeWidth="3" />
                <line x1="364" y1="92" x2="390" y2="92" stroke="#94A3B8" strokeWidth="3" />
                <line x1={318 - p * 22} y1="100" x2={341 - p * 22} y2="100" stroke="#45B8E8" strokeWidth="3" />
                <line x1={341 + p * 22} y1="100" x2={364 + p * 22} y2="100" stroke="#45B8E8" strokeWidth="3" />
                <text x="340" y="142" textAnchor="middle" fill="#94A3B8" fontSize="8">
                  Vão central livre
                </text>
              </g>
            )}
            <text x="142" y="196" textAnchor="middle" fill="#E2E8F0" fontSize="9">
              {variant === 'persiana-integrada'
                ? `Fechamento blackout: ${Math.round(p * 100)}%`
                : `Abertura simulada: ${Math.round(p * 100)}% · Perfil ${secondaryId.toUpperCase()}`}
            </text>
          </g>
        )}
      </svg>
    </div>
  );
};

/* ============================================================================
   4. BOT DE TRIAGEM TÉCNICA INTERNO (ZERO REDIRECIONAMENTO AO WHATSAPP)
   ============================================================================ */
export const SpecialtyTriageBot: React.FC<{
  config: SpecialtyPageConfig;
  activeVariant: string;
  onChangeVariant: (variant: string) => void;
  activeModelId?: string;
  onSelectModel?: (model: SpecialtyModelCard) => void;
}> = ({ config, activeVariant, onChangeVariant, activeModelId, onSelectModel }) => {
  const { preselectServiceModel } = useQuoteCart();
  const [finishId, setFinishId] = useState(config.finishOptions[0]?.id || 'incolor');
  const [secondaryId, setSecondaryId] = useState(config.secondaryOptions[0]?.id || 'preto');
  const [controlPercent, setControlPercent] = useState(55);

  const [dimPrimary, setDimPrimary] = useState(config.dimensionLabels.primaryDefault);
  const [dimSecondary, setDimSecondary] = useState(config.dimensionLabels.secondaryDefault);
  const [customerName, setCustomerName] = useState('');
  const [customerPhone, setCustomerPhone] = useState('');
  const [customerCity, setCustomerCity] = useState('Umuarama');
  const [urgency, setUrgency] = useState('Esta semana');
  const [notes, setNotes] = useState('');
  const [lgpdAccepted, setLgpdAccepted] = useState(true);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [protocolResult, setProtocolResult] = useState<{
    code: string;
    summaryText: string;
  } | null>(null);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    setFinishId(config.finishOptions[0]?.id || 'incolor');
    setSecondaryId(config.secondaryOptions[0]?.id || 'preto');
    setDimPrimary(config.dimensionLabels.primaryDefault);
    setDimSecondary(config.dimensionLabels.secondaryDefault);
    setProtocolResult(null);
    setErrorMsg(null);
  }, [config.slug]);

  const parsedA = parseFloat(dimPrimary.replace(',', '.'));
  const parsedB = parseFloat(dimSecondary.replace(',', '.'));
  const computedArea =
    !isNaN(parsedA) && !isNaN(parsedB) && parsedA > 0 && parsedB > 0
      ? (parsedA * parsedB).toFixed(2)
      : null;

  const activeModelObj =
    (activeModelId ? config.models.find((m) => m.id === activeModelId) : undefined) ||
    config.models.find((m) => m.simVariant === activeVariant) ||
    config.models[0];

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg(null);

    if (customerName.trim().length < 2) {
      setErrorMsg('Informe seu nome completo para gerar o protocolo de triagem.');
      return;
    }
    const phoneDigits = customerPhone.replace(/\D/g, '');
    if (phoneDigits.length < 10) {
      setErrorMsg('Informe um telefone com DDD válido — exemplo: (44) 99999-9999.');
      return;
    }
    if (!customerCity.trim()) {
      setErrorMsg('Informe a cidade ou bairro em Umuarama / região AMERIOS.');
      return;
    }
    if (!lgpdAccepted) {
      setErrorMsg('Marque a concordância LGPD para registrar seu protocolo interno.');
      return;
    }

    const code = generateProtocolVL();
    const finishLabel = config.finishOptions.find((f) => f.id === finishId)?.label || finishId;
    const secondaryLabel =
      config.secondaryOptions.find((s) => s.id === secondaryId)?.label || secondaryId;

    const summaryText = [
      `VIDRAÇARIA LIDERANÇA — PROTOCOLO ${code}`,
      `Especialidade: ${config.indexNumber}. ${config.shortName}`,
      `Modelo selecionado: ${activeModelObj?.title || activeVariant}`,
      `Acabamento / Material: ${finishLabel}`,
      `${config.secondaryOptionLabel}: ${secondaryLabel}`,
      `${config.dimensionLabels.primary}: ${dimPrimary} | ${config.dimensionLabels.secondary}: ${dimSecondary}${
        computedArea && config.dimensionMode !== 'diagnostic' ? ` (${computedArea} m²)` : ''
      }`,
      `Cliente: ${customerName.trim()} · Tel: ${customerPhone}`,
      `Localidade: ${customerCity.trim()} · Urgência: ${urgency}`,
      notes.trim() ? `Observações: ${notes.trim()}` : null,
      `Status: Triagem registrada localmente (sem redirecionamento externo ao WhatsApp).`,
    ]
      .filter(Boolean)
      .join('\n');

    setProtocolResult({ code, summaryText });
  };

  const handleCopy = async () => {
    if (!protocolResult) return;
    try {
      await navigator.clipboard.writeText(protocolResult.summaryText);
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    } catch {
      setCopied(false);
    }
  };

  return (
    <section
      id={`bot-triagem-${config.slug}`}
      className="w-full bg-[#F5F8FA] py-16 lg:py-24 border-y border-[#ADB8C2]/60"
    >
      <div className="w-full max-w-[1440px] mx-auto px-6 lg:px-8">
        <div className="max-w-3xl mb-10">
          <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.08em] text-[#123B60]">
            <Bot className="w-4 h-4 text-[#45B8E8]" />
            <span>Simulador &amp; Filtro de Orçamento Interno · Protocolo VL-</span>
          </div>
          <h2 className="text-3xl sm:text-[38px] font-bold text-[#123B60] tracking-[-0.025em] mt-1.5">
            {config.botTitle}
          </h2>
          <p className="text-[15px] text-[#343D46] mt-2 leading-relaxed">{config.botSubtitle}</p>
          {config.technicalDisclaimer && (
            <p className="mt-3 text-xs font-semibold text-[#123B60] bg-[#FFFFFF] border border-[#ADB8C2] rounded-lg px-4 py-2.5">
              {config.technicalDisclaimer}
            </p>
          )}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Coluna Esquerda: Simulador Interativo ao Vivo */}
          <div className="lg:col-span-6 bg-[#FFFFFF] rounded-2xl p-6 border border-[#ADB8C2]/60 shadow-xs space-y-5">
            <div>
              <label className="block text-xs font-bold uppercase tracking-[0.06em] text-[#343D46] mb-2">
                1. Escolha o Modelo para Simular
              </label>
              <div className="flex flex-wrap gap-2">
                {config.models.map((m) => {
                  const isActive = activeModelId
                    ? m.id === activeModelId
                    : m.simVariant === activeVariant;
                  return (
                    <button
                      key={m.id}
                      type="button"
                      onClick={() => {
                        onChangeVariant(m.simVariant);
                        onSelectModel?.(m);
                        const svc = getServiceBySlug(config.slug);
                        if (svc) {
                          const match =
                            (m.code
                              ? svc.models.find((cm) => cm.startsWith(`${m.code} · `))
                              : undefined) ||
                            svc.models.find((cm) =>
                              cm.toLowerCase().includes(m.title.toLowerCase().slice(0, 14))
                            );
                          if (match) preselectServiceModel(config.slug, match);
                        }
                      }}
                      className={`px-3 py-2 rounded-lg text-xs font-semibold transition-all cursor-pointer ${
                        isActive
                          ? 'bg-[#123B60] text-white shadow-xs'
                          : 'bg-[#F5F8FA] text-[#123B60] hover:bg-[#ADB8C2]/25'
                      }`}
                    >
                      {m.code ? `${m.code} · ` : ''}
                      {m.title}
                    </button>
                  );
                })}
              </div>
            </div>

            <SpecialtyKinematicSimulator
              family={config.simulatorFamily}
              variant={activeVariant}
              finishId={finishId}
              secondaryId={secondaryId}
              controlPercent={controlPercent}
            />

            {/* Controle Deslizante */}
            <div className="bg-[#F5F8FA] p-4 rounded-xl border border-[#ADB8C2]/50 space-y-2">
              <div className="flex items-center justify-between text-xs font-semibold text-[#123B60]">
                <span className="inline-flex items-center gap-1.5">
                  <Sliders className="w-3.5 h-3.5 text-[#123B60]" />
                  {config.simulatorFamily === 'espelho'
                    ? 'Intensidade do LED'
                    : config.simulatorFamily === 'acm'
                      ? 'Densidade de Modulação dos Painéis'
                      : config.simulatorFamily === 'muro-vidro'
                        ? 'Altura Simulada dos Painéis'
                        : config.simulatorFamily === 'divisoria' &&
                            (activeVariant === 'polarizada' || finishId === 'polarizado')
                          ? 'Interruptor de Privacidade (Transparente ↔ Fosco)'
                          : 'Testar Movimento / Abertura'}
                </span>
                <span className="font-mono text-[#123B60] tabular-nums">{controlPercent}%</span>
              </div>
              <input
                type="range"
                min={0}
                max={100}
                value={controlPercent}
                onChange={(e) => setControlPercent(Number(e.target.value))}
                className="w-full accent-[#123B60] cursor-pointer"
              />
            </div>

            {/* Cor / Acabamento Principal + Opção Secundária */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <span className="block text-xs font-bold uppercase tracking-[0.06em] text-[#343D46] mb-2">
                  Cor / Material Principal
                </span>
                <div className="flex flex-wrap gap-2">
                  {config.finishOptions.map((opt) => (
                    <button
                      key={opt.id}
                      type="button"
                      onClick={() => setFinishId(opt.id)}
                      className={`inline-flex items-center gap-2 px-3 py-1.5 rounded-lg text-xs font-semibold border transition-all cursor-pointer ${
                        finishId === opt.id
                          ? 'border-[#45B8E8] bg-[#45B8E8]/12 text-[#123B60]'
                          : 'border-[#ADB8C2]/60 bg-white text-[#343D46] hover:bg-[#F5F8FA]'
                      }`}
                    >
                      <span
                        className="w-3.5 h-3.5 rounded-full border border-black/20 shrink-0"
                        style={{ backgroundColor: opt.swatch }}
                      />
                      <span>{opt.label}</span>
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <span className="block text-xs font-bold uppercase tracking-[0.06em] text-[#343D46] mb-2">
                  {config.secondaryOptionLabel}
                </span>
                <div className="flex flex-wrap gap-2">
                  {config.secondaryOptions.map((opt) => (
                    <button
                      key={opt.id}
                      type="button"
                      onClick={() => setSecondaryId(opt.id)}
                      className={`px-3 py-1.5 rounded-lg text-xs font-semibold border transition-all cursor-pointer ${
                        secondaryId === opt.id
                          ? 'border-[#123B60] bg-[#123B60] text-white'
                          : 'border-[#ADB8C2]/60 bg-white text-[#343D46] hover:bg-[#F5F8FA]'
                      }`}
                    >
                      {opt.label}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Coluna Direita: Formulário do Bot de Triagem Interno */}
          <div className="lg:col-span-6 bg-[#FFFFFF] rounded-2xl p-6 sm:p-8 border border-[#ADB8C2]/60 shadow-xs">
            {protocolResult ? (
              <div className="space-y-6">
                <div className="flex items-start gap-4 bg-[#123B60] text-white p-6 rounded-xl border border-[#45B8E8]/40">
                  <div className="w-11 h-11 rounded-lg bg-[#45B8E8]/20 flex items-center justify-center shrink-0">
                    <Sparkles className="w-5 h-5 text-[#45B8E8]" />
                  </div>
                  <div>
                    <span className="text-[11px] font-mono uppercase tracking-widest text-[#45B8E8]">
                      Triagem Concluída com Sucesso
                    </span>
                    <h3 className="text-2xl font-bold mt-1 tabular-nums">{protocolResult.code}</h3>
                    <p className="text-xs text-[#ADB8C2] mt-1">
                      Protocolo salvo nesta tela para a etapa de atendimento com Diego e Jonathan (sem redirecionamento externo).
                    </p>
                  </div>
                </div>

                <pre className="bg-[#F5F8FA] border border-[#ADB8C2]/60 rounded-xl p-4 text-xs text-[#123B60] whitespace-pre-wrap font-mono leading-relaxed">
                  {protocolResult.summaryText}
                </pre>

                <div className="flex flex-wrap items-center gap-3">
                  <button
                    type="button"
                    onClick={handleCopy}
                    className="inline-flex items-center gap-2 px-5 py-3 rounded-lg bg-[#123B60] hover:bg-[#343D46] text-white text-sm font-semibold transition-colors cursor-pointer"
                  >
                    {copied ? <Check className="w-4 h-4 text-[#45B8E8]" /> : <Copy className="w-4 h-4 text-[#45B8E8]" />}
                    <span>{copied ? 'Resumo Copiado!' : 'Copiar Resumo do Protocolo'}</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => setProtocolResult(null)}
                    className="inline-flex items-center gap-2 px-5 py-3 rounded-lg bg-[#F5F8FA] hover:bg-[#ADB8C2]/25 text-[#123B60] border border-[#ADB8C2]/50 text-sm font-semibold transition-colors cursor-pointer"
                  >
                    <RotateCcw className="w-4 h-4" />
                    <span>Fazer Nova Simulação</span>
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate className="space-y-5">
                <div className="flex items-center justify-between gap-2 pb-3 border-b border-[#ADB8C2]/40">
                  <div>
                    <h3 className="text-lg font-bold text-[#123B60]">
                      2. Dados da Obra para Protocolo VL-
                    </h3>
                    <p className="text-xs text-[#343D46]">
                      Atendimento direto em Umuarama e região · Medida conferida no local
                    </p>
                  </div>
                  {computedArea && config.dimensionMode !== 'diagnostic' && (
                    <div className="text-right shrink-0">
                      <span className="block text-[10px] uppercase font-bold text-[#343D46]">
                        Área Estimada
                      </span>
                      <span className="text-base font-bold text-[#123B60] tabular-nums">
                        {computedArea} m²
                      </span>
                    </div>
                  )}
                </div>

                {errorMsg && (
                  <div className="flex items-start gap-2.5 p-3.5 rounded-lg bg-[#123B60] border border-[#45B8E8] text-xs font-semibold text-[#F5F8FA]">
                    <AlertCircle className="w-4 h-4 text-[#45B8E8] shrink-0 mt-0.5" />
                    <span>{errorMsg}</span>
                  </div>
                )}

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-bold text-[#123B60] mb-1.5">
                      {config.dimensionLabels.primary}
                    </label>
                    <input
                      type="text"
                      value={dimPrimary}
                      onChange={(e) => setDimPrimary(e.target.value)}
                      className="w-full px-3.5 py-2.5 rounded-lg border border-[#ADB8C2] bg-[#F5F8FA] text-sm text-[#123B60] focus:outline-none focus:border-[#45B8E8]"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-[#123B60] mb-1.5">
                      {config.dimensionLabels.secondary}
                    </label>
                    <input
                      type="text"
                      value={dimSecondary}
                      onChange={(e) => setDimSecondary(e.target.value)}
                      className="w-full px-3.5 py-2.5 rounded-lg border border-[#ADB8C2] bg-[#F5F8FA] text-sm text-[#123B60] focus:outline-none focus:border-[#45B8E8]"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-bold text-[#123B60] mb-1.5">
                      Nome completo *
                    </label>
                    <input
                      type="text"
                      required
                      placeholder="Seu nome"
                      value={customerName}
                      onChange={(e) => setCustomerName(e.target.value)}
                      className="w-full px-3.5 py-2.5 rounded-lg border border-[#ADB8C2] bg-[#F5F8FA] text-sm text-[#123B60] focus:outline-none focus:border-[#45B8E8]"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-[#123B60] mb-1.5">
                      Telefone com DDD *
                    </label>
                    <input
                      type="tel"
                      required
                      placeholder="(44) 99999-9999"
                      value={customerPhone}
                      onChange={(e) => setCustomerPhone(formatPhoneBR(e.target.value))}
                      className="w-full px-3.5 py-2.5 rounded-lg border border-[#ADB8C2] bg-[#F5F8FA] text-sm text-[#123B60] focus:outline-none focus:border-[#45B8E8]"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-bold text-[#123B60] mb-1.5">
                      Cidade / Bairro (41 localidades) *
                    </label>
                    <input
                      type="text"
                      list={`cities-${config.slug}`}
                      value={customerCity}
                      onChange={(e) => setCustomerCity(e.target.value)}
                      className="w-full px-3.5 py-2.5 rounded-lg border border-[#ADB8C2] bg-[#F5F8FA] text-sm text-[#123B60] focus:outline-none focus:border-[#45B8E8]"
                    />
                    <datalist id={`cities-${config.slug}`}>
                      {CITIES_41_REGION.map((city) => (
                        <option key={city} value={city} />
                      ))}
                    </datalist>
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-[#123B60] mb-1.5">
                      Prazo / Urgência
                    </label>
                    <div className="grid grid-cols-2 gap-1.5">
                      {['Hoje', 'Esta semana', 'Este mês', 'Só orçamento'].map((u) => (
                        <button
                          key={u}
                          type="button"
                          onClick={() => setUrgency(u)}
                          className={`px-2.5 py-2 rounded-lg text-[11px] font-semibold border transition-colors cursor-pointer ${
                            urgency === u
                              ? 'bg-[#123B60] text-white border-[#123B60]'
                              : 'bg-[#F5F8FA] text-[#343D46] border-[#ADB8C2]/70 hover:bg-[#FFFFFF]'
                          }`}
                        >
                          {u}
                        </button>
                      ))}
                    </div>
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-bold text-[#123B60] mb-1.5">
                    Observações do local (opcional)
                  </label>
                  <textarea
                    rows={2}
                    placeholder="Ex.: obra em fase de acabamento, condomínio, segundo andar..."
                    value={notes}
                    onChange={(e) => setNotes(e.target.value)}
                    className="w-full px-3.5 py-2 rounded-lg border border-[#ADB8C2] bg-[#F5F8FA] text-sm text-[#123B60] focus:outline-none focus:border-[#45B8E8]"
                  />
                </div>

                <label className="flex items-start gap-2.5 text-xs text-[#343D46] cursor-pointer">
                  <input
                    type="checkbox"
                    checked={lgpdAccepted}
                    onChange={(e) => setLgpdAccepted(e.target.checked)}
                    className="mt-0.5 accent-[#123B60]"
                  />
                  <span>
                    Concordo com o uso destes dados para triagem técnica e conferência de medidas pela equipe da Vidraçaria Liderança (LGPD).
                  </span>
                </label>

                <button
                  type="submit"
                  className="w-full py-3.5 px-6 rounded-xl bg-[#123B60] hover:bg-[#343D46] text-white font-bold text-sm transition-colors shadow-[0_6px_22px_rgba(18,59,96,0.22)] cursor-pointer"
                >
                  Gerar Protocolo VL- de Triagem Técnica*
                </button>

                <TechnicalDirectiveNotice
                  includeImageNote={false}
                  specialtySlug={config.slug}
                  className="pt-1"
                />
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};
