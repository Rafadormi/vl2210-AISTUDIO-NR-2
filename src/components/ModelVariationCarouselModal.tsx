import React, { useCallback, useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import {
  ArrowLeft,
  ArrowRight,
  ChevronLeft,
  ChevronRight,
  Layers,
  Pause,
  Play,
  Ruler,
  ShieldCheck,
  SlidersHorizontal,
} from 'lucide-react';
import { SpecialtyKinematicSimulator } from './SpecialtyVisualizers';
import { ModelTechnicalPreviewSvg, type ModelTechnicalCode } from './ModelTechnicalPreviewSvg';
import { TechnicalDirectiveNotice } from './TechnicalDirectiveNotice';
import type { SimulatorFamily } from '../domain/specialtyConfigs';

export interface TechnicalSpecItem {
  label: string;
  value: string;
}

export interface ModelVariationSlide {
  id: string;
  shortLabel: string;
  title: string;
  caption: string;
  kind: 'image' | 'kinematic' | 'technical' | 'svg';
  imageUrl?: string;
  imageAlt?: string;
  /** Used when kind === 'svg' or as fallback */
  svgCode?: ModelTechnicalCode;
  /** Used when kind === 'kinematic' */
  kinematic?: {
    family?: SimulatorFamily;
    variant?: string;
    finishId?: string;
    secondaryId?: string;
    initialPercent?: number;
    helperNote?: string;
    renderCustom?: (percent: number) => React.ReactNode;
  };
  /** Used when kind === 'technical' */
  technical?: {
    eyebrow: string;
    headline: string;
    highlights: TechnicalSpecItem[];
    comparison?: {
      leftTitle: string;
      leftPoints: string[];
      rightTitle: string;
      rightPoints: string[];
    };
  };
}

export interface CarouselModelItem {
  id: string;
  codeTag: string;
  title: string;
  subtitle: string;
  simVariant: string;
  fallbackFamily?: SimulatorFamily;
  fallbackSvgCode?: ModelTechnicalCode;
  slides: ModelVariationSlide[];
}

interface ModelVariationCarouselModalProps {
  model: CarouselModelItem | null;
  onClose: () => void;
  onRequestQuote: (model: CarouselModelItem) => void;
  autoAdvanceMs?: number;
}

const DEFAULT_AUTO_ADVANCE_MS = 4000;

export const ModelVariationCarouselModal: React.FC<ModelVariationCarouselModalProps> = ({
  model,
  onClose,
  onRequestQuote,
  autoAdvanceMs = DEFAULT_AUTO_ADVANCE_MS,
}) => {
  const shouldReduceMotion = useReducedMotion();
  const [activeIndex, setActiveIndex] = useState(0);
  const [isAutoPlay, setIsAutoPlay] = useState(true);
  const [isHoverPaused, setIsHoverPaused] = useState(false);
  const [progress, setProgress] = useState(0);
  const [kinematicPercent, setKinematicPercent] = useState(62);
  const [failedImages, setFailedImages] = useState<Record<string, boolean>>({});

  const elapsedRef = useRef(0);
  const lastFrameRef = useRef<number | null>(null);
  const touchStartRef = useRef<{ x: number; y: number } | null>(null);
  const swipeHandledRef = useRef(false);

  const slides = model?.slides ?? [];
  const totalSlides = slides.length;
  const activeSlide = slides[activeIndex];
  const isRunning = Boolean(model) && isAutoPlay && !isHoverPaused && totalSlides > 1;

  // Reset modal state whenever a new model is opened
  useEffect(() => {
    if (!model) return;
    setActiveIndex(0);
    setIsAutoPlay(true);
    setIsHoverPaused(false);
    setProgress(0);
    setFailedImages({});
    elapsedRef.current = 0;
    lastFrameRef.current = null;
    const firstKinematic = model.slides.find((s) => s.kind === 'kinematic')?.kinematic;
    setKinematicPercent(firstKinematic?.initialPercent ?? 62);
  }, [model]);

  // Lock body scroll while modal is open
  useEffect(() => {
    if (!model) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = prevOverflow;
    };
  }, [model]);

  const goToSlide = useCallback(
    (nextIndex: number) => {
      if (totalSlides === 0) return;
      const normalized = ((nextIndex % totalSlides) + totalSlides) % totalSlides;
      setActiveIndex(normalized);
      elapsedRef.current = 0;
      lastFrameRef.current = null;
      setProgress(0);
    },
    [totalSlides]
  );

  const handleNext = useCallback(() => {
    goToSlide(activeIndex + 1);
  }, [activeIndex, goToSlide]);

  const handlePrev = useCallback(() => {
    goToSlide(activeIndex - 1);
  }, [activeIndex, goToSlide]);

  // Smooth 60fps requestAnimationFrame timer that freezes cleanly on hover or manual pause
  useEffect(() => {
    if (!isRunning) {
      lastFrameRef.current = null;
      return;
    }

    let rafId = 0;

    const tick = (now: number) => {
      if (lastFrameRef.current === null) {
        lastFrameRef.current = now;
      }
      const delta = now - lastFrameRef.current;
      lastFrameRef.current = now;
      elapsedRef.current += delta;

      if (elapsedRef.current >= autoAdvanceMs) {
        elapsedRef.current = 0;
        lastFrameRef.current = now;
        setProgress(0);
        setActiveIndex((prev) => (prev + 1) % totalSlides);
      } else {
        setProgress(Math.min(100, (elapsedRef.current / autoAdvanceMs) * 100));
      }

      rafId = window.requestAnimationFrame(tick);
    };

    rafId = window.requestAnimationFrame(tick);

    return () => {
      window.cancelAnimationFrame(rafId);
      lastFrameRef.current = null;
    };
  }, [isRunning, autoAdvanceMs, totalSlides]);

  // Keyboard navigation (Escape, ArrowLeft, ArrowRight, Space)
  useEffect(() => {
    if (!model) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        event.preventDefault();
        onClose();
      } else if (event.key === 'ArrowRight') {
        event.preventDefault();
        handleNext();
      } else if (event.key === 'ArrowLeft') {
        event.preventDefault();
        handlePrev();
      } else if (
        event.key === ' ' &&
        document.activeElement?.tagName !== 'BUTTON' &&
        document.activeElement?.tagName !== 'INPUT'
      ) {
        event.preventDefault();
        setIsAutoPlay((prev) => !prev);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [model, onClose, handleNext, handlePrev]);

  return (
    <AnimatePresence>
      {model && activeSlide && (
        <motion.div
          key="vl-carousel-backdrop"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          onClick={onClose}
          role="dialog"
          aria-modal="true"
          aria-labelledby="vl-carousel-modal-title"
          className="fixed inset-0 z-50 bg-[#123B60]/85 backdrop-blur-sm flex items-stretch justify-end p-0 sm:p-4"
        >
          <motion.div
            key="vl-carousel-panel"
            initial={shouldReduceMotion ? { opacity: 0 } : { x: '100%', opacity: 0.92 }}
            animate={shouldReduceMotion ? { opacity: 1 } : { x: 0, opacity: 1 }}
            exit={shouldReduceMotion ? { opacity: 0 } : { x: '100%', opacity: 0.92 }}
            transition={{ duration: shouldReduceMotion ? 0.15 : 0.42, ease: [0.2, 0.9, 0.25, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-4xl bg-[#FFFFFF] sm:rounded-lg shadow-2xl border-l sm:border border-[#ADB8C2]/40 overflow-hidden h-full sm:h-auto sm:max-h-[94vh] sm:my-auto flex flex-col"
          >
            {/* Header Bar: ← Voltar | Título do Modelo | ⏸ Pausar / ▶ Auto */}
            <header className="px-4 sm:px-6 py-3 bg-[#123B60] text-[#FFFFFF] flex flex-wrap items-center justify-between gap-3 border-b border-white/10 shrink-0">
              <div className="flex items-center gap-3 min-w-0">
                <button
                  type="button"
                  onClick={onClose}
                  className="inline-flex items-center gap-1.5 min-h-[40px] px-3.5 py-2 rounded-sm bg-white/10 hover:bg-[#45B8E8] text-[#FFFFFF] hover:text-[#123B60] text-xs font-bold transition-colors cursor-pointer shrink-0"
                >
                  <ArrowLeft className="w-4 h-4" />
                  <span>Voltar</span>
                </button>

                <div className="min-w-0">
                  <p className="text-[10px] sm:text-[11px] font-bold uppercase tracking-[0.12em] text-[#45B8E8] truncate">
                    {model.codeTag}
                  </p>
                  <h2
                    id="vl-carousel-modal-title"
                    className="font-editorial text-sm sm:text-base font-semibold text-[#FFFFFF] leading-tight truncate"
                  >
                    {model.title}
                  </h2>
                </div>
              </div>

              <div className="flex items-center gap-2.5 shrink-0">
                <span className="hidden sm:inline-block text-[11px] font-semibold text-white/75 tabular-nums">
                  {activeIndex + 1} / {totalSlides}
                </span>

                <button
                  type="button"
                  onClick={() => setIsAutoPlay((prev) => !prev)}
                  aria-pressed={!isAutoPlay}
                  className={`inline-flex items-center gap-1.5 min-h-[40px] px-3.5 py-2 rounded-sm text-xs font-bold transition-colors cursor-pointer whitespace-nowrap ${
                    isAutoPlay
                      ? 'bg-white/12 hover:bg-white/20 text-[#FFFFFF] border border-[#45B8E8]/60'
                      : 'bg-[#45B8E8] hover:bg-[#FFFFFF] text-[#123B60] border border-[#45B8E8]'
                  }`}
                >
                  {isAutoPlay ? (
                    <>
                      <Pause className="w-3.5 h-3.5 text-[#45B8E8]" />
                      <span>Pausar</span>
                    </>
                  ) : (
                    <>
                      <Play className="w-3.5 h-3.5 fill-current" />
                      <span>Auto</span>
                    </>
                  )}
                </button>
              </div>
            </header>

            {/* Scrollable Body (supports small mobile viewports without clipping) */}
            <div className="overflow-y-auto flex-1">
              {/* Main Media Stage — Pauses on hover (desktop), tap (mobile/image), and supports horizontal swipe */}
              <div
                onMouseEnter={() => setIsHoverPaused(true)}
                onMouseLeave={() => setIsHoverPaused(false)}
                onTouchStart={(e) => {
                  const touch = e.touches[0];
                  if (!touch) return;
                  swipeHandledRef.current = false;
                  touchStartRef.current = { x: touch.clientX, y: touch.clientY };
                }}
                onTouchEnd={(e) => {
                  const start = touchStartRef.current;
                  touchStartRef.current = null;
                  const touch = e.changedTouches[0];
                  if (!start || !touch) return;
                  const dx = touch.clientX - start.x;
                  const dy = touch.clientY - start.y;
                  if (Math.abs(dx) > 45 && Math.abs(dx) > Math.abs(dy) * 1.2) {
                    swipeHandledRef.current = true;
                    if (dx < 0) {
                      handleNext();
                    } else {
                      handlePrev();
                    }
                  }
                }}
                onClick={(e) => {
                  if (swipeHandledRef.current) {
                    swipeHandledRef.current = false;
                    return;
                  }
                  const target = e.target as HTMLElement;
                  if (target.closest('button, input, label')) return;
                  if (activeSlide.kind === 'image' || activeSlide.kind === 'svg') {
                    setIsAutoPlay((prev) => !prev);
                  }
                }}
                className="relative bg-[#0E2D4A] aspect-[4/3] sm:aspect-[16/10] w-full overflow-hidden select-none touch-pan-y group"
              >
                <AnimatePresence mode="wait">
                  <motion.div
                    key={activeSlide.id}
                    initial={{ opacity: 0.25 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0.25 }}
                    transition={{ duration: 0.28 }}
                    className="w-full h-full"
                  >
                    {activeSlide.kind === 'image' &&
                    activeSlide.imageUrl &&
                    !failedImages[activeSlide.id] ? (
                      <img
                        src={activeSlide.imageUrl}
                        alt={activeSlide.imageAlt || activeSlide.title}
                        referrerPolicy="no-referrer"
                        onError={() =>
                          setFailedImages((prev) => ({ ...prev, [activeSlide.id]: true }))
                        }
                        className="w-full h-full object-cover"
                      />
                    ) : activeSlide.kind === 'svg' && activeSlide.svgCode ? (
                      <div className="w-full h-full bg-[#F5F8FA] flex items-center justify-center p-3 sm:p-6">
                        <div className="w-full h-full max-w-2xl rounded-md overflow-hidden border border-[#ADB8C2]/40 bg-[#FFFFFF] shadow-sm">
                          <ModelTechnicalPreviewSvg
                            modelCode={activeSlide.svgCode}
                            title={activeSlide.title}
                          />
                        </div>
                      </div>
                    ) : activeSlide.kind === 'kinematic' && activeSlide.kinematic ? (
                      <div className="w-full h-full bg-[#123B60] flex flex-col justify-between p-4 sm:p-6">
                        <div className="flex-1 min-h-0 flex items-center justify-center">
                          <div className="w-full h-full max-w-2xl">
                            {activeSlide.kinematic.renderCustom ? (
                              activeSlide.kinematic.renderCustom(kinematicPercent)
                            ) : (
                              <SpecialtyKinematicSimulator
                                family={
                                  activeSlide.kinematic.family ||
                                  model.fallbackFamily ||
                                  'sacada'
                                }
                                variant={activeSlide.kinematic.variant || model.simVariant}
                                finishId={activeSlide.kinematic.finishId ?? 'incolor'}
                                secondaryId={activeSlide.kinematic.secondaryId ?? 'preto'}
                                controlPercent={kinematicPercent}
                              />
                            )}
                          </div>
                        </div>

                        <div className="pt-3 mt-2 border-t border-white/15 flex flex-wrap items-center justify-between gap-3 max-w-2xl mx-auto w-full">
                          <label
                            htmlFor="modal-kinematic-range"
                            className="inline-flex items-center gap-2 text-xs font-semibold text-[#FFFFFF]"
                          >
                            <SlidersHorizontal className="w-3.5 h-3.5 text-[#45B8E8]" />
                            <span>Simular abertura ({kinematicPercent}%)</span>
                          </label>
                          <input
                            id="modal-kinematic-range"
                            type="range"
                            min={0}
                            max={100}
                            value={kinematicPercent}
                            onChange={(e) => setKinematicPercent(Number(e.target.value))}
                            className="w-44 sm:w-56 accent-[#45B8E8] cursor-pointer"
                          />
                        </div>
                      </div>
                    ) : activeSlide.kind === 'technical' && activeSlide.technical ? (
                      <div className="w-full h-full bg-[#F5F8FA] text-[#343D46] p-5 sm:p-8 overflow-y-auto flex flex-col justify-center">
                        <div className="max-w-3xl mx-auto w-full space-y-4">
                          <div className="border-b border-[#ADB8C2]/45 pb-3">
                            <p className="text-[11px] font-bold uppercase tracking-[0.14em] text-[#45B8E8]">
                              {activeSlide.technical.eyebrow}
                            </p>
                            <h3 className="font-editorial text-lg sm:text-2xl font-semibold text-[#123B60] mt-1">
                              {activeSlide.technical.headline}
                            </h3>
                          </div>

                          {activeSlide.technical.comparison ? (
                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                              <div className="bg-[#FFFFFF] border border-[#ADB8C2]/45 rounded-md p-4 space-y-2">
                                <p className="text-xs font-bold text-[#123B60] uppercase tracking-wider">
                                  {activeSlide.technical.comparison.leftTitle}
                                </p>
                                <ul className="space-y-1.5 text-xs text-[#343D46] leading-relaxed">
                                  {activeSlide.technical.comparison.leftPoints.map((pt) => (
                                    <li key={pt} className="flex items-start gap-2">
                                      <span className="mt-1.5 w-1.5 h-1.5 rounded-full bg-[#45B8E8] shrink-0" />
                                      <span>{pt}</span>
                                    </li>
                                  ))}
                                </ul>
                              </div>

                              <div className="bg-[#123B60] text-[#FFFFFF] border border-[#123B60] rounded-md p-4 space-y-2">
                                <p className="text-xs font-bold text-[#45B8E8] uppercase tracking-wider">
                                  {activeSlide.technical.comparison.rightTitle}
                                </p>
                                <ul className="space-y-1.5 text-xs text-[#F5F8FA]/90 leading-relaxed">
                                  {activeSlide.technical.comparison.rightPoints.map((pt) => (
                                    <li key={pt} className="flex items-start gap-2">
                                      <span className="mt-1.5 w-1.5 h-1.5 rounded-full bg-[#45B8E8] shrink-0" />
                                      <span>{pt}</span>
                                    </li>
                                  ))}
                                </ul>
                              </div>
                            </div>
                          ) : null}

                          <dl className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                            {activeSlide.technical.highlights.map((item) => (
                              <div
                                key={item.label}
                                className="bg-[#FFFFFF] border border-[#ADB8C2]/40 rounded-md p-3.5"
                              >
                                <dt className="text-[10px] font-bold uppercase tracking-wider text-[#123B60]">
                                  {item.label}
                                </dt>
                                <dd className="text-xs text-[#343D46] mt-1 leading-relaxed">
                                  {item.value}
                                </dd>
                              </div>
                            ))}
                          </dl>
                        </div>
                      </div>
                    ) : model.fallbackSvgCode ? (
                      <div className="w-full h-full bg-[#F5F8FA] flex items-center justify-center p-4">
                        <div className="w-full h-full max-w-2xl rounded-md overflow-hidden border border-[#ADB8C2]/40 bg-[#FFFFFF]">
                          <ModelTechnicalPreviewSvg
                            modelCode={model.fallbackSvgCode}
                            title={model.title}
                          />
                        </div>
                      </div>
                    ) : (
                      <div className="w-full h-full bg-[#123B60] flex items-center justify-center p-6">
                        <div className="w-full max-w-xl aspect-video">
                          <SpecialtyKinematicSimulator
                            family={model.fallbackFamily || 'sacada'}
                            variant={model.simVariant}
                            finishId="incolor"
                            secondaryId="preto"
                            controlPercent={60}
                            compact
                          />
                        </div>
                      </div>
                    )}
                  </motion.div>
                </AnimatePresence>

                {/* Prev / Next Navigation Arrows */}
                {totalSlides > 1 && (
                  <>
                    <button
                      type="button"
                      onClick={handlePrev}
                      aria-label="Variação anterior"
                      className="absolute left-3 top-1/2 -translate-y-1/2 z-10 w-10 h-10 sm:w-11 sm:h-11 rounded-full bg-[#123B60]/80 hover:bg-[#45B8E8] text-[#FFFFFF] hover:text-[#123B60] border border-white/25 flex items-center justify-center shadow-lg transition-colors cursor-pointer"
                    >
                      <ChevronLeft className="w-5 h-5" />
                    </button>

                    <button
                      type="button"
                      onClick={handleNext}
                      aria-label="Próxima variação"
                      className="absolute right-3 top-1/2 -translate-y-1/2 z-10 w-10 h-10 sm:w-11 sm:h-11 rounded-full bg-[#123B60]/80 hover:bg-[#45B8E8] text-[#FFFFFF] hover:text-[#123B60] border border-white/25 flex items-center justify-center shadow-lg transition-colors cursor-pointer"
                    >
                      <ChevronRight className="w-5 h-5" />
                    </button>
                  </>
                )}

                {/* Subtle Bottom Caption Scrim for Image Slides */}
                {activeSlide.kind === 'image' && (
                  <div className="pointer-events-none absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#123B60]/90 via-[#123B60]/45 to-transparent px-4 sm:px-6 pt-10 pb-3.5">
                    <div className="flex flex-wrap items-end justify-between gap-2">
                      <div>
                        <p className="text-xs sm:text-sm font-bold text-[#FFFFFF]">
                          {activeSlide.title}
                        </p>
                        <p className="text-[11px] sm:text-xs text-[#F5F8FA]/85 mt-0.5 max-w-2xl">
                          {activeSlide.caption}
                        </p>
                      </div>
                      {isHoverPaused && isAutoPlay && (
                        <span className="text-[10px] font-semibold uppercase tracking-wider text-[#45B8E8] bg-[#123B60]/80 border border-[#45B8E8]/40 px-2 py-0.5 rounded-sm">
                          Pausado no mouse
                        </span>
                      )}
                    </div>
                  </div>
                )}
              </div>

              {/* Progress Bar (4s) in Azul-Vidro (#45B8E8) */}
              <div
                className="w-full h-1.5 bg-[#ADB8C2]/30 overflow-hidden"
                role="progressbar"
                aria-label="Progresso da variação atual"
                aria-valuemin={0}
                aria-valuemax={100}
                aria-valuenow={Math.round(progress)}
              >
                <div
                  className="h-full bg-[#45B8E8] transition-none"
                  style={{ width: `${progress}%` }}
                />
              </div>

              {/* Thumbnails Strip + Slide Summary + Direct Quote CTA */}
              <div className="p-4 sm:p-5 bg-[#FFFFFF] space-y-4">
                {/* Caption bar for non-image slides */}
                {activeSlide.kind !== 'image' && (
                  <div className="flex flex-wrap items-center justify-between gap-2 pb-2 border-b border-[#ADB8C2]/30">
                    <div>
                      <p className="text-xs sm:text-sm font-bold text-[#123B60]">
                        {activeSlide.title}
                      </p>
                      <p className="text-xs text-[#343D46]/85">{activeSlide.caption}</p>
                    </div>
                    {isHoverPaused && isAutoPlay && (
                      <span className="text-[10px] font-semibold uppercase tracking-wider text-[#123B60] bg-[#F5F8FA] border border-[#45B8E8]/60 px-2 py-0.5 rounded-sm">
                        Pausado no mouse
                      </span>
                    )}
                  </div>
                )}

                {/* 3 Interactive Thumbnails */}
                <div className="grid grid-cols-3 gap-2.5 sm:gap-3.5">
                  {slides.map((slide, idx) => {
                    const isActive = idx === activeIndex;
                    return (
                      <button
                        key={slide.id}
                        type="button"
                        onClick={() => goToSlide(idx)}
                        aria-current={isActive ? 'true' : undefined}
                        className={`group/thumb text-left rounded-md overflow-hidden border-2 transition-all cursor-pointer bg-[#F5F8FA] ${
                          isActive
                            ? 'border-[#45B8E8] shadow-sm opacity-100'
                            : 'border-[#ADB8C2]/35 opacity-75 hover:opacity-100 hover:border-[#123B60]/50'
                        }`}
                      >
                        <div className="aspect-[16/9] w-full bg-[#123B60] overflow-hidden relative">
                          {slide.kind === 'image' && slide.imageUrl && !failedImages[slide.id] ? (
                            <img
                              src={slide.imageUrl}
                              alt=""
                              aria-hidden="true"
                              referrerPolicy="no-referrer"
                              className="w-full h-full object-cover group-hover/thumb:scale-105 transition-transform duration-300"
                            />
                          ) : slide.kind === 'svg' ? (
                            <div className="w-full h-full flex flex-col items-center justify-center bg-[#FFFFFF] text-[#123B60] px-2 text-center gap-1 border-b border-[#ADB8C2]/30">
                              <Ruler className="w-4 h-4 text-[#45B8E8]" />
                              <span className="text-[10px] font-bold text-[#123B60] leading-tight">
                                Esquema Técnico
                              </span>
                            </div>
                          ) : slide.kind === 'kinematic' ? (
                            <div className="w-full h-full flex flex-col items-center justify-center bg-[#123B60] text-[#FFFFFF] px-2 text-center gap-1">
                              <SlidersHorizontal className="w-4 h-4 text-[#45B8E8]" />
                              <span className="text-[10px] font-semibold text-white/90 leading-tight">
                                Simulador de Abertura
                              </span>
                            </div>
                          ) : (
                            <div className="w-full h-full flex flex-col items-center justify-center bg-[#F5F8FA] text-[#123B60] px-2 text-center gap-1">
                              <ShieldCheck className="w-4 h-4 text-[#45B8E8]" />
                              <span className="text-[10px] font-bold text-[#123B60] leading-tight">
                                Ficha Técnica ABNT
                              </span>
                            </div>
                          )}
                        </div>

                        <div className="px-2.5 py-2 flex items-center gap-1.5">
                          <span
                            className={`text-[10px] font-bold tabular-nums shrink-0 ${
                              isActive ? 'text-[#45B8E8]' : 'text-[#ADB8C2]'
                            }`}
                          >
                            0{idx + 1}
                          </span>
                          <span
                            className={`text-[11px] font-semibold truncate ${
                              isActive ? 'text-[#123B60]' : 'text-[#343D46]'
                            }`}
                          >
                            {slide.shortLabel}
                          </span>
                        </div>
                      </button>
                    );
                  })}
                </div>

                {/* Nota Técnica Obrigatória imediatamente antes do CTA */}
                <div className="pt-3 border-t border-[#ADB8C2]/30 space-y-3">
                  <TechnicalDirectiveNotice />

                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                    <div className="flex items-start gap-2 text-xs text-[#343D46]">
                      <Layers className="w-4 h-4 text-[#45B8E8] shrink-0 mt-0.5" />
                      <p className="leading-relaxed">
                        <span className="font-semibold text-[#123B60]">{model.subtitle}</span>
                        <span className="text-[#64748B]">
                          {' '}
                          · Clique fora ou em ← Voltar para retornar ao catálogo.
                        </span>
                      </p>
                    </div>

                    <button
                      type="button"
                      onClick={() => {
                        onClose();
                        onRequestQuote(model);
                      }}
                      className="inline-flex items-center justify-center gap-2 px-5 py-2.5 bg-[#45B8E8] hover:bg-[#123B60] text-[#123B60] hover:text-[#FFFFFF] text-xs font-bold rounded-sm transition-colors cursor-pointer whitespace-nowrap shrink-0"
                    >
                      <span>Solicitar orçamento*</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default ModelVariationCarouselModal;
