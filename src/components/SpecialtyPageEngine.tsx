import React, { useEffect, useRef, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Shield,
  ArrowRight,
  ArrowDown,
  ChevronRight,
  ChevronDown,
  ChevronUp,
  Images,
  MapPin,
  Phone,
  Clock,
  CheckCircle2,
  SlidersHorizontal,
  Layers,
} from 'lucide-react';
import { getServiceBySlug, SERVICES_CATALOG } from '../domain/catalogData';
import { COMPANY_INFO, SPECIALTY_EXTRA_FOOTNOTES } from '../domain/companyData';
import { SPECIALTY_MEDIA_REGISTRY } from '../domain/specialtyMedia';
import { SPECIALTY_PAGE_CONFIGS, type SpecialtyModelCard } from '../domain/specialtyConfigs';
import { ServiceSlug } from '../domain/types';
import { applyPageSeo } from '../utils/seo';
import {
  SpecialtyHardwareCarousel,
  SpecialtyFluidAnatomy,
  SpecialtyKinematicSimulator,
  SpecialtyTriageBot,
} from './SpecialtyVisualizers';
import { TechnicalDirectiveNotice } from './TechnicalDirectiveNotice';
import { ModelTechnicalPreviewSvg, ModelTechnicalCode } from './ModelTechnicalPreviewSvg';
import { ArchitecturalIllustration } from './ArchitecturalIllustration';
import {
  ModelVariationCarouselModal,
  type CarouselModelItem,
} from './ModelVariationCarouselModal';
import { TechnicalQuoteCart } from './TechnicalQuoteCart';
import { useQuoteCart } from '../context/QuoteCartContext';
import { useServiceScrollTrigger } from '../hooks/useMobileScrollTrigger';

interface SpecialtyPageEngineProps {
  slug: Exclude<ServiceSlug, 'box-para-banheiro'>;
  onNavigate: (route: string) => void;
}

function resolveModelTechnicalCode(
  slug: Exclude<ServiceSlug, 'box-para-banheiro'>,
  model: SpecialtyModelCard
): ModelTechnicalCode | null {
  if (
    model.code &&
    (slug === 'portas-de-vidro' ||
      slug === 'fachadas-de-vidro' ||
      slug === 'muro-de-vidro' ||
      slug === 'revestimento-acm')
  ) {
    return model.code as ModelTechnicalCode;
  }
  if (slug === 'fachadas-de-vidro') {
    if (model.simVariant === 'pele-vidro') return '11.01';
    if (model.simVariant === 'pe-direito-duplo') return '11.02';
    if (model.simVariant === 'spider-glass') return '11.03';
    return '11.01';
  }
  if (slug === 'muro-de-vidro') {
    if (model.simVariant === 'colunas-preto') return '14.01';
    if (model.simVariant === 'perfil-u' || model.simVariant === 'fume-privacidade') return '14.02';
    if (model.simVariant === 'torres-inox') return '14.04';
    return '14.01';
  }
  return null;
}

export const SpecialtyPageEngine: React.FC<SpecialtyPageEngineProps> = ({
  slug,
  onNavigate,
}) => {
  const service = getServiceBySlug(slug)!;
  const config = SPECIALTY_PAGE_CONFIGS[slug];
  const media = SPECIALTY_MEDIA_REGISTRY[slug];

  const { preselectServiceModel } = useQuoteCart();

  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(0);
  const [expandedSpecId, setExpandedSpecId] = useState<string | null>(null);
  const [activeCarouselModel, setActiveCarouselModel] = useState<CarouselModelItem | null>(null);
  const [botVariant, setBotVariant] = useState<string>(config.defaultVariant);
  const [botModelId, setBotModelId] = useState<string>(config.models[0]?.id || '');
  const [heroImgFailed, setHeroImgFailed] = useState(false);
  const [failedCrossNavImages, setFailedCrossNavImages] = useState<Record<string, boolean>>({});
  const pageRef = useRef<HTMLDivElement>(null);

  useServiceScrollTrigger(pageRef, [slug]);

  useEffect(() => {
    setOpenFaqIndex(0);
    setExpandedSpecId(null);
    setActiveCarouselModel(null);
    setBotVariant(config.defaultVariant);
    setBotModelId(config.models[0]?.id || '');
    setHeroImgFailed(false);

    applyPageSeo({
      title: service.seoTitle,
      description: service.seoDescription,
      path: `/servicos/${service.slug}`,
      serviceName: service.shortName,
      faqs: service.faqs,
    });
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [slug, service, config.defaultVariant, config.models]);

  const scrollToSection = (id: string) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  const resolveCatalogModelLabel = (model: SpecialtyModelCard): string => {
    if (model.code) {
      const exact = service.models.find((m) => m.startsWith(`${model.code} · `));
      if (exact) return exact;
    }
    const byTitle = service.models.find((m) =>
      m.toLowerCase().includes(model.title.toLowerCase().slice(0, 14))
    );
    return byTitle || service.models[0] || '';
  };

  const handleOpenBotWithVariant = (variant: string, model?: SpecialtyModelCard) => {
    const resolvedModel =
      model || config.models.find((m) => m.simVariant === variant) || config.models[0];
    setBotVariant(variant);
    if (resolvedModel) {
      setBotModelId(resolvedModel.id);
      const catalogLabel = resolveCatalogModelLabel(resolvedModel);
      if (catalogLabel) {
        preselectServiceModel(slug, catalogLabel);
      }
    }
    scrollToSection(`simulador-${config.slug}`);
  };

  const openCarouselForSpecialtyModel = (model: SpecialtyModelCard, idx: number) => {
    const techCode = resolveModelTechnicalCode(slug, model) ?? undefined;
    const finishId = config.finishOptions[idx % config.finishOptions.length]?.id || 'incolor';
    const secondaryId =
      config.secondaryOptions[idx % config.secondaryOptions.length]?.id || 'preto';

    setActiveCarouselModel({
      id: model.id,
      codeTag: `${config.indexNumber} · ${model.kicker}`,
      title: model.title,
      subtitle: model.specs,
      simVariant: model.simVariant,
      fallbackFamily: config.simulatorFamily,
      fallbackSvgCode: techCode,
      slides: [
        {
          id: `${model.id}-v1`,
          shortLabel: 'Referência Visual',
          title: `${model.title} — Aplicação Arquitetônica`,
          caption: model.technicalDescription || model.description,
          kind: 'image',
          imageUrl: media.imageUrl,
          imageAlt: `${model.title} — ${media.alt}`,
        },
        {
          id: `${model.id}-v2`,
          shortLabel: 'Simular Abertura',
          title: `Simulador Interativo — ${model.title}`,
          caption:
            'Movimente o controle abaixo para avaliar o funcionamento, enquadramento e vão livre do sistema.',
          kind: 'kinematic',
          kinematic: {
            family: config.simulatorFamily,
            variant: model.simVariant,
            finishId,
            secondaryId,
            initialPercent: 60,
          },
        },
        techCode
          ? {
              id: `${model.id}-v3`,
              shortLabel: 'Esquema Técnico',
              title: `${model.title} — Detalhamento ABNT`,
              caption: `${model.specs} · ${config.safetyBadge}.`,
              kind: 'svg',
              svgCode: techCode,
            }
          : {
              id: `${model.id}-v3`,
              shortLabel: 'Ficha Técnica',
              title: 'Especificações de Engenharia e Normas ABNT',
              caption:
                'Dimensionamento definitivo, ferragens e espessuras validados na medição técnica in loco.*',
              kind: 'technical',
              technical: {
                eyebrow: `${config.indexNumber} · ${model.kicker}`,
                headline: model.title,
                highlights: [
                  {
                    label: 'Conformidade Normativa',
                    value: model.abntRef || config.safetyBadge,
                  },
                  {
                    label: 'Resumo Técnico',
                    value: model.specs,
                  },
                  {
                    label: 'Vidro / Material',
                    value:
                      model.glassSpec ||
                      `${config.shortName} sob medida conforme projeto e avaliação técnica`,
                  },
                  {
                    label: 'Ferragens & Observações',
                    value:
                      model.restrictions ||
                      model.hardwareSpec ||
                      'Ferragens e perfis especificados na conferência técnica presencial.*',
                  },
                ],
              },
            },
      ],
    });
  };

  // Navegação cruzada padronizada entre especialidades
  const crossNavSpecialties = SERVICES_CATALOG.filter((s) => s.slug !== slug).slice(0, 4);

  return (
    <motion.div
      ref={pageRef}
      key={slug}
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -10 }}
      transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
      className="font-lumina bg-[#F5F8FA] text-[#123B60] antialiased selection:bg-[#45B8E8] selection:text-[#123B60]"
    >
      {/* Barra Sub-Navegação Contextual */}
      <div className="bg-[#FFFFFF] border-b border-[#ADB8C2]/50 py-2.5 px-4 sm:px-6 lg:px-8">
        <div className="max-w-[1440px] mx-auto flex flex-wrap items-center justify-between gap-4">
          <nav aria-label="Breadcrumb" className="flex items-center gap-2 text-xs text-[#343D46]">
            <button
              type="button"
              onClick={() => onNavigate('/inicio')}
              className="hover:text-[#123B60] font-medium transition-colors cursor-pointer"
            >
              Início
            </button>
            <ChevronRight className="w-3.5 h-3.5 text-[#ADB8C2]" />
            <span className="text-[#343D46]">Especialidade {config.indexNumber}</span>
            <ChevronRight className="w-3.5 h-3.5 text-[#ADB8C2]" />
            <span className="font-bold text-[#123B60]" aria-current="page">
              {config.shortName}
            </span>
          </nav>

          <div className="hidden md:flex items-center gap-6 text-xs font-semibold text-[#343D46]">
            <button
              type="button"
              onClick={() => scrollToSection('engenharia-vl')}
              className="hover:text-[#123B60] transition-colors cursor-pointer whitespace-nowrap"
            >
              Sistemas &amp; Engenharia
            </button>
            <button
              type="button"
              onClick={() => scrollToSection('modelos')}
              className="hover:text-[#123B60] transition-colors cursor-pointer whitespace-nowrap"
            >
              Modelos ({config.models.length})
            </button>
            <button
              type="button"
              onClick={() => scrollToSection('mais-procurados')}
              className="hover:text-[#123B60] transition-colors cursor-pointer whitespace-nowrap"
            >
              Mais Procurados em Umuarama
            </button>
            <button
              type="button"
              onClick={() => scrollToSection(`simulador-${config.slug}`)}
              className="text-[#123B60] font-bold hover:text-[#45B8E8] transition-colors cursor-pointer whitespace-nowrap flex items-center gap-1.5"
            >
              <SlidersHorizontal className="w-3.5 h-3.5 text-[#45B8E8]" />
              <span>Simulador &amp; Orçamento</span>
            </button>
          </div>
        </div>
      </div>

      {/* 1. HERO SECTION PANORÂMICA 16:9 (Foco à direita + Scrim Navy à esquerda + Diretriz VL) */}
      <section className="relative bg-[#123B60] text-[#FFFFFF] overflow-hidden min-h-[460px] md:min-h-[520px] flex items-center border-t-2 border-[#45B8E8]">
        {/* Background Fotográfico 16:9 com fallback para Simulador Interativo */}
        <div className="absolute inset-0 z-0">
          {!heroImgFailed ? (
            <img
              src={media.heroImageUrl}
              alt={media.alt}
              referrerPolicy="no-referrer"
              onError={() => setHeroImgFailed(true)}
              className="w-full h-full object-cover object-[72%_center] md:object-right"
            />
          ) : (
            <div className="w-full h-full opacity-35 flex items-center justify-end pr-6 sm:pr-12">
              <div className="w-full max-w-2xl aspect-[16/9]">
                <SpecialtyKinematicSimulator
                  family={config.simulatorFamily}
                  variant={config.defaultVariant}
                  finishId={config.finishOptions[0]?.id || 'incolor'}
                  secondaryId={config.secondaryOptions[0]?.id || 'preto'}
                  controlPercent={55}
                  compact
                />
              </div>
            </div>
          )}

          {/* Scrim Direcional Responsivo: Vertical no Mobile / Lateral à Esquerda no Desktop */}
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-[linear-gradient(180deg,rgba(18,59,96,0.90)_0%,rgba(18,59,96,0.75)_55%,rgba(18,59,96,0.94)_100%)] md:bg-[linear-gradient(90deg,rgba(18,59,96,0.96)_0%,rgba(18,59,96,0.72)_45%,rgba(18,59,96,0.15)_100%)]"
          />
        </div>

        <div className="relative z-10 w-full max-w-[1440px] mx-auto px-6 lg:px-8 py-12 md:py-16">
          <div className="max-w-2xl flex flex-col justify-center items-start gap-5">
            <div className="flex flex-wrap items-center gap-2 text-xs font-bold tracking-[0.04em] text-[#45B8E8]">
              <span>{config.eyebrow}</span>
              <span aria-hidden="true" className="text-[#ADB8C2]">
                ·
              </span>
              <span className="text-[#F5F8FA]">Umuarama e região</span>
            </div>

            <h1 className="text-[clamp(2.125rem,4vw,3.25rem)] font-bold text-[#FFFFFF] tracking-[-0.03em] leading-[1.08] text-balance">
              {config.heroTitle}
            </h1>

            <p className="text-base sm:text-[18px] sm:leading-[28px] text-[#F5F8FA]/90 max-w-xl">
              {config.heroLead}
            </p>

            <div className="flex flex-wrap items-center gap-4 pt-1 w-full sm:w-auto">
              <button
                type="button"
                onClick={() => handleOpenBotWithVariant(config.defaultVariant)}
                className="inline-flex items-center justify-center gap-2 bg-[#45B8E8] hover:bg-[#F5F8FA] text-[#123B60] font-bold text-[15px] px-7 py-3.5 rounded-lg transition-all shadow-[0_8px_24px_rgba(69,184,232,0.28)] w-full sm:w-auto text-center cursor-pointer whitespace-nowrap"
              >
                <SlidersHorizontal className="w-5 h-5 text-[#123B60]" />
                <span>{config.heroCtaLabel}*</span>
              </button>

              <button
                type="button"
                onClick={() => scrollToSection('modelos')}
                className="inline-flex items-center justify-center gap-2 bg-[#123B60]/65 hover:bg-[#45B8E8]/15 text-[#FFFFFF] border border-[#45B8E8]/60 font-semibold text-[15px] px-6 py-3.5 rounded-lg transition-all w-full sm:w-auto text-center cursor-pointer whitespace-nowrap"
              >
                <span>Explorar os Modelos</span>
                <ArrowDown className="w-4 h-4 text-[#45B8E8]" />
              </button>
            </div>

            <div className="pt-2 flex flex-wrap items-center justify-between gap-x-6 gap-y-1.5 w-full text-xs text-[#ADB8C2]">
              <span className="inline-flex items-center gap-1.5 text-[#F5F8FA]/90 font-medium">
                <CheckCircle2 className="w-3.5 h-3.5 text-[#45B8E8] shrink-0" />
                <span>
                  {config.heroTrustTitle} · {config.heroTrustSubtitle}
                  {SPECIALTY_EXTRA_FOOTNOTES[slug] ? '***' : ''}
                </span>
              </span>
              <span className="text-[11px] text-[#ADB8C2]/80">
                {media.regionalCaption}
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* Faixa Única de 4 Indicadores */}
      <div className="w-full bg-[#F5F8FA] border-b border-[#ADB8C2]/40 py-6">
        <div className="w-full max-w-[1440px] mx-auto px-6 lg:px-8">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 bg-[#FFFFFF] p-5 sm:p-6 rounded-2xl border border-[#ADB8C2]/60">
            {config.kpis.map((kpi, idx) => (
              <div key={idx} className="flex flex-col">
                <span
                  className={`text-xl sm:text-2xl font-bold tabular-nums ${
                    kpi.accent ? 'text-[#45B8E8]' : 'text-[#123B60]'
                  }`}
                >
                  {kpi.value}
                </span>
                <span className="text-xs font-semibold text-[#343D46] mt-0.5">{kpi.label}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* 2. BLOCO DE CONFIANÇA, ENGENHARIA & FERRAGENS */}
      <section
        id="engenharia-vl"
        data-st-section
        className="w-full bg-[#FFFFFF] py-16 lg:py-20 border-y border-[#ADB8C2]/40"
      >
        <div className="w-full max-w-[1440px] mx-auto px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
            <div className="lg:col-span-5 order-2 lg:order-1">
              <SpecialtyHardwareCarousel
                title={config.hardwareCarouselTitle}
                slides={config.hardwareSlides}
              />
            </div>

            <div className="lg:col-span-7 order-1 lg:order-2">
              <div className="bg-[#F5F8FA] p-7 sm:p-10 rounded-2xl shadow-[0_4px_20px_-2px_rgba(18,59,96,0.06)] border border-[#ADB8C2]/60 flex flex-col gap-4">
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <div className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded bg-[#123B60] text-[#FFFFFF] text-[11px] uppercase tracking-[0.08em] font-bold">
                    <Shield className="w-3.5 h-3.5 text-[#45B8E8]" />
                    <span>{config.safetyBadge}</span>
                  </div>
                  <span className="text-[11px] font-bold uppercase tracking-[0.08em] text-[#123B60]">
                    {config.safetyRightLabel}
                  </span>
                </div>

                <h2 className="text-2xl sm:text-[28px] font-semibold text-[#123B60] tracking-[-0.02em] leading-snug">
                  {config.safetyTitle}
                </h2>

                <p className="text-[15px] leading-relaxed text-[#343D46]">{config.safetyIntro}</p>

                <SpecialtyFluidAnatomy tabs={config.anatomyTabs} />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 3. CATÁLOGO DE MODELOS EM CARDS EMPILHADOS HORIZONTAIS (SEM FILTROS) */}
      <section id="modelos" data-st-section className="w-full bg-[#F5F8FA] py-16 lg:py-24">
        <div className="w-full max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl mb-10 space-y-2">
            <span className="text-xs font-bold uppercase tracking-[0.08em] text-[#123B60]">
              {config.catalogEyebrow}
            </span>
            <h2 className="text-3xl sm:text-[36px] font-bold text-[#123B60] tracking-[-0.025em] leading-tight">
              {config.catalogTitle}
            </h2>
            <p className="text-[15px] text-[#343D46]">
              {config.catalogSubtitle} Clique em qualquer modelo para ampliar as 3 variações em
              carrossel automático.**
            </p>
          </div>

          <div data-st-group className="flex flex-col gap-5">
            {config.models.map((model, idx) => {
              const isExpanded = expandedSpecId === model.id;
              const techCode = resolveModelTechnicalCode(slug, model);
              const finishId =
                config.finishOptions[idx % config.finishOptions.length]?.id || 'incolor';
              const secondaryId =
                config.secondaryOptions[idx % config.secondaryOptions.length]?.id || 'preto';

              return (
                <article
                  key={model.id}
                  data-st-card
                  className="group bg-[#FFFFFF] border border-[#ADB8C2]/45 rounded-xl overflow-hidden hover:shadow-md hover:border-[#45B8E8] transition-all"
                >
                  <div
                    role="button"
                    tabIndex={0}
                    onClick={() => openCarouselForSpecialtyModel(model, idx)}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter' || e.key === ' ') {
                        e.preventDefault();
                        openCarouselForSpecialtyModel(model, idx);
                      }
                    }}
                    aria-label={`Ampliar 3 variações de ${model.kicker} — ${model.title}`}
                    className="flex flex-col md:flex-row cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#45B8E8] focus-visible:ring-inset"
                  >
                    {/* Esquerda (md:w-[38%]): Visual técnico limpo sem selos sobrepostos */}
                    <div
                      className={`md:w-[38%] shrink-0 aspect-[4/3] w-full overflow-hidden border-b md:border-b-0 md:border-r border-[#ADB8C2]/30 ${
                        techCode ? 'bg-[#F5F8FA]' : 'bg-[#123B60]'
                      }`}
                    >
                      {techCode ? (
                        <ModelTechnicalPreviewSvg
                          modelCode={techCode}
                          title={model.title}
                          className="w-full h-full object-cover group-hover:scale-[1.02] transition-transform duration-500"
                        />
                      ) : (
                        <SpecialtyKinematicSimulator
                          family={config.simulatorFamily}
                          variant={model.simVariant}
                          finishId={finishId}
                          secondaryId={secondaryId}
                          controlPercent={60}
                          compact
                        />
                      )}
                    </div>

                    {/* Direita (md:w-[62%]): Conteúdo técnico e comercial de alta densidade */}
                    <div className="md:w-[62%] p-5 sm:p-6 flex flex-col justify-between gap-4">
                      <div className="space-y-2.5">
                        <span className="inline-block text-xs font-semibold tracking-[0.04em] text-[#123B60] font-mono-tech tabular-nums">
                          {model.kicker}
                        </span>

                        <h3 className="text-lg sm:text-[20px] font-bold text-[#123B60] leading-snug">
                          {model.title}
                        </h3>

                        <p className="text-xs sm:text-[13px] font-medium text-[#123B60]/85">
                          {model.specs}
                        </p>

                        <p className="text-xs sm:text-[13px] text-[#343D46] leading-relaxed">
                          {model.technicalDescription || model.description}
                        </p>
                      </div>

                      <div className="flex flex-wrap items-center gap-3 pt-1">
                        <button
                          type="button"
                          onClick={(e) => {
                            e.stopPropagation();
                            handleOpenBotWithVariant(model.simVariant, model);
                          }}
                          className="px-4 py-2 bg-[#123B60] hover:bg-[#45B8E8] text-[#FFFFFF] hover:text-[#123B60] text-xs font-bold rounded-sm transition-colors cursor-pointer whitespace-nowrap"
                        >
                          Simular e Orçar*
                        </button>

                        <button
                          type="button"
                          onClick={(e) => {
                            e.stopPropagation();
                            openCarouselForSpecialtyModel(model, idx);
                          }}
                          className="inline-flex items-center gap-1.5 px-3.5 py-2 border border-[#45B8E8]/70 bg-[#F5F8FA] hover:bg-[#45B8E8] text-[#123B60] text-xs font-semibold rounded-sm transition-colors cursor-pointer whitespace-nowrap"
                        >
                          <Images className="w-3.5 h-3.5 text-[#45B8E8] group-hover:text-[#123B60] transition-colors" />
                          <span>Ver 3 variações</span>
                        </button>

                        <button
                          type="button"
                          onClick={(e) => {
                            e.stopPropagation();
                            setExpandedSpecId(isExpanded ? null : model.id);
                          }}
                          aria-expanded={isExpanded}
                          className="inline-flex items-center gap-1 text-xs font-semibold text-[#123B60] hover:text-[#45B8E8] underline underline-offset-4 transition-colors cursor-pointer"
                        >
                          <span>
                            {isExpanded
                              ? 'Ocultar especificações técnicas'
                              : 'Ver especificações técnicas'}
                          </span>
                          {isExpanded ? (
                            <ChevronUp className="w-3.5 h-3.5" />
                          ) : (
                            <ChevronDown className="w-3.5 h-3.5" />
                          )}
                        </button>
                      </div>
                    </div>
                  </div>

                  {/* Gaveta Técnica Expansível + Prévia Cinemática Interativa */}
                  <AnimatePresence initial={false}>
                    {isExpanded && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.22 }}
                        className="overflow-hidden border-t border-[#ADB8C2]/35 bg-[#F5F8FA]"
                      >
                        <div className="p-5 sm:p-6 grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
                          <dl className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-3 text-xs">
                            <div>
                              <dt className="font-bold text-[#123B60] uppercase tracking-wider text-[10px]">
                                Normas &amp; Segurança
                              </dt>
                              <dd className="text-[#343D46] mt-0.5">
                                {model.abntRef || config.safetyBadge}
                              </dd>
                            </div>
                            <div>
                              <dt className="font-bold text-[#123B60] uppercase tracking-wider text-[10px]">
                                Especificação Técnica
                              </dt>
                              <dd className="text-[#343D46] mt-0.5">{model.specs}</dd>
                            </div>
                            <div>
                              <dt className="font-bold text-[#123B60] uppercase tracking-wider text-[10px]">
                                Vidro / Material
                              </dt>
                              <dd className="text-[#343D46] mt-0.5">
                                {model.glassSpec ||
                                  `${config.shortName} sob medida conforme projeto`}
                              </dd>
                            </div>
                            <div>
                              <dt className="font-bold text-[#123B60] uppercase tracking-wider text-[10px]">
                                Ferragens &amp; Observações
                              </dt>
                              <dd className="text-[#343D46] mt-0.5">
                                {model.restrictions ||
                                  model.hardwareSpec ||
                                  'Definidos na medição técnica presencial in loco.*'}
                              </dd>
                            </div>
                          </dl>

                          <div className="lg:col-span-5 rounded-lg overflow-hidden border border-[#ADB8C2]/45 bg-[#123B60] aspect-[16/10]">
                            <SpecialtyKinematicSimulator
                              family={config.simulatorFamily}
                              variant={model.simVariant}
                              finishId={finishId}
                              secondaryId={secondaryId}
                              controlPercent={65}
                              compact
                            />
                          </div>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </article>
              );
            })}
          </div>

          {config.models.length > 8 && (
            <div className="mt-8 flex justify-center">
              <button
                type="button"
                onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
                className="text-xs font-semibold text-[#123B60] hover:text-[#45B8E8] border border-[#ADB8C2]/60 bg-[#FFFFFF] px-4 py-2 rounded-lg transition-colors cursor-pointer"
              >
                Voltar ao topo ↑
              </button>
            </div>
          )}
        </div>
      </section>

      {/* 4. OS MAIS PROCURADOS EM UMUARAMA (Navy Oficial #123B60) */}
      <section
        id="mais-procurados"
        data-st-section
        className="w-full bg-[#123B60] text-[#FFFFFF] py-16 lg:py-24 relative overflow-hidden"
      >
        <div
          aria-hidden="true"
          className="absolute top-0 right-1/4 w-96 h-96 rounded-full bg-[#45B8E8]/12 blur-[100px] pointer-events-none"
        />
        <div className="w-full max-w-[1440px] mx-auto px-6 lg:px-8 relative z-10">
          <div className="flex flex-col items-center text-center max-w-2xl mx-auto mb-14">
            <span className="text-xs font-bold uppercase tracking-[0.08em] text-[#45B8E8] mb-2">
              Alta Demanda Regional · Noroeste do Paraná
            </span>
            <h2 className="text-3xl sm:text-[40px] font-bold text-[#FFFFFF] tracking-[-0.025em]">
              Os Mais Procurados em Umuarama
            </h2>
            <p className="text-[15px] text-[#F5F8FA]/90 mt-2 leading-relaxed">
              {config.mostWantedSubtitle}
            </p>
          </div>

          <div data-st-group className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16">
            {config.mostWanted.map((card, idx) => (
              <div
                key={card.id}
                data-st-card
                className="bg-[#FFFFFF]/8 backdrop-blur-md p-6 rounded-2xl border border-[#ADB8C2]/25 flex flex-col justify-between hover:bg-[#FFFFFF]/12 transition-all"
              >
                <div>
                  <div className="w-full aspect-[4/3] rounded-xl overflow-hidden mb-5 bg-[#0D2B47] border border-[#ADB8C2]/25">
                    <SpecialtyKinematicSimulator
                      family={config.simulatorFamily}
                      variant={card.simVariant}
                      finishId={
                        config.finishOptions[idx % config.finishOptions.length]?.id || 'incolor'
                      }
                      secondaryId={
                        config.secondaryOptions[idx % config.secondaryOptions.length]?.id || 'preto'
                      }
                      controlPercent={65}
                      compact
                    />
                  </div>
                  <div className="text-[11px] font-bold uppercase tracking-[0.08em] text-[#45B8E8] mb-1.5">
                    {card.tag}
                  </div>
                  <h3 className="text-[18px] font-bold text-[#FFFFFF]">{card.title}</h3>
                  <p className="text-[13px] text-[#F5F8FA]/85 mt-2 leading-relaxed">
                    {card.description}
                  </p>
                </div>

                <div className="pt-4 mt-5 border-t border-[#ADB8C2]/20 flex items-center justify-between">
                  <span className="text-xs font-semibold text-[#ADB8C2]">{card.footerMeta}</span>
                  <button
                    type="button"
                    onClick={() => handleOpenBotWithVariant(card.simVariant)}
                    className="text-xs font-bold text-[#45B8E8] hover:text-[#FFFFFF] inline-flex items-center gap-1 transition-colors cursor-pointer whitespace-nowrap"
                  >
                    <span>Simular este modelo</span>
                    <ChevronRight className="w-4 h-4" />
                  </button>
                </div>
              </div>
            ))}
          </div>

          {/* Action Banner Interno (com Diretriz VL obrigatória) */}
          <div className="w-full bg-[#FFFFFF]/10 backdrop-blur-xl p-8 lg:p-12 rounded-2xl border border-[#45B8E8]/35 flex flex-col lg:flex-row items-center justify-between gap-8 shadow-2xl">
            <div className="flex flex-col gap-2 text-center lg:text-left max-w-xl">
              <div className="text-[11px] font-bold uppercase tracking-[0.08em] text-[#45B8E8]">
                {config.actionBannerEyebrow}
              </div>
              <h3 className="text-2xl sm:text-[28px] font-bold text-[#FFFFFF] tracking-tight">
                {config.actionBannerTitle}
              </h3>
              <p className="text-[15px] text-[#F5F8FA]/90 leading-relaxed">
                {config.actionBannerDesc}
              </p>
            </div>

            <div className="shrink-0 w-full lg:w-auto lg:max-w-md flex flex-col gap-3">
              <button
                type="button"
                onClick={() => scrollToSection(`simulador-${config.slug}`)}
                className="w-full inline-flex items-center justify-center gap-2.5 bg-[#45B8E8] hover:bg-[#F5F8FA] text-[#123B60] font-bold text-base px-8 py-4 rounded-xl shadow-[0_8px_30px_rgba(69,184,232,0.3)] transition-all text-center cursor-pointer whitespace-nowrap"
              >
                <SlidersHorizontal className="w-5 h-5" />
                <span>{config.actionBannerCta}*</span>
              </button>
            </div>
          </div>

          <div className="flex flex-wrap items-center justify-center gap-6 sm:gap-10 text-center pt-10 text-xs font-semibold text-[#ADB8C2]">
            <span className="flex items-center gap-1.5">
              <MapPin className="w-4 h-4 text-[#45B8E8]" />
              {COMPANY_INFO.address.street} · Umuarama - PR e Região
            </span>
            <span className="flex items-center gap-1.5">
              <Phone className="w-4 h-4 text-[#45B8E8]" />
              Atendimento Direto: Diego e Jonathan
            </span>
            <span className="flex items-center gap-1.5">
              <Clock className="w-4 h-4 text-[#45B8E8]" />
              Seg a Sex 08h às 18h · Sáb 08h às 12h
            </span>
          </div>

          <TechnicalDirectiveNotice
            variant="dark"
            specialtySlug={slug}
            className="pt-6 text-center max-w-4xl mx-auto"
          />
        </div>
      </section>

      {/* 5. SIMULADOR INTERATIVO + ENVIO PARA ORÇADOR MULTI-ITENS */}
      <SpecialtyTriageBot
        config={config}
        activeVariant={botVariant}
        onChangeVariant={setBotVariant}
        activeModelId={botModelId}
        onSelectModel={(m) => setBotModelId(m.id)}
        quoteSectionId={`orcador-${slug}`}
      />

      {/* ORÇADOR MULTI-ITENS INTEGRADO */}
      <TechnicalQuoteCart defaultServiceSlug={slug} sectionId={`orcador-${slug}`} />

      {/* 6. FAQ TÉCNICO */}
      <section
        id="duvidas-frequentes"
        data-st-section
        className="py-16 lg:py-20 max-w-5xl mx-auto px-6 lg:px-8 space-y-8"
      >
        <div className="text-center max-w-2xl mx-auto">
          <span className="text-xs font-bold uppercase tracking-[0.08em] text-[#123B60]">
            Tire suas Dúvidas Técnicas
          </span>
          <h2 className="text-2xl sm:text-3xl font-bold text-[#123B60] mt-1">
            Perguntas Frequentes sobre {config.shortName}
          </h2>
        </div>

        <div className="divide-y divide-[#ADB8C2]/40 border border-[#ADB8C2]/60 rounded-2xl bg-[#FFFFFF] overflow-hidden shadow-xs">
          {service.faqs.map((faq, idx) => {
            const isOpen = openFaqIndex === idx;
            return (
              <div key={idx} className="p-5 sm:p-6">
                <button
                  type="button"
                  onClick={() => setOpenFaqIndex(isOpen ? null : idx)}
                  aria-expanded={isOpen}
                  className="w-full flex items-center justify-between gap-4 text-left cursor-pointer"
                >
                  <h3 className="text-base font-bold text-[#123B60]">{faq.question}</h3>
                  <ChevronDown
                    className={`w-5 h-5 text-[#343D46] shrink-0 transition-transform duration-150 ${
                      isOpen ? 'rotate-180 text-[#45B8E8]' : ''
                    }`}
                  />
                </button>
                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: 'auto' }}
                      exit={{ opacity: 0, height: 0 }}
                      transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
                      className="overflow-hidden"
                    >
                      <p className="pt-3 text-sm text-[#343D46] leading-relaxed">{faq.answer}</p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>
      </section>

      {/* 7. OUTRAS ESPECIALIDADES */}
      <section data-st-section className="py-14 bg-[#FFFFFF] border-t border-[#ADB8C2]/50">
        <div className="max-w-[1440px] mx-auto px-6 lg:px-8 space-y-6">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <div className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-[0.08em] text-[#123B60]">
                <Layers className="w-3.5 h-3.5 text-[#45B8E8]" />
                <span>Explore as 15 Especialidades Sob Medida</span>
              </div>
              <h2 className="text-2xl font-bold text-[#123B60] mt-1">
                Soluções Complementares da Vidraçaria Liderança
              </h2>
            </div>
            <button
              type="button"
              onClick={() => onNavigate('/simulador')}
              className="text-xs font-bold text-[#123B60] hover:text-[#45B8E8] transition-colors cursor-pointer"
            >
              Abrir Simulador Completo (/simulador) →
            </button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {crossNavSpecialties.map((item) => {
              const itemMedia = SPECIALTY_MEDIA_REGISTRY[item.slug];
              return (
                <button
                  key={item.slug}
                  type="button"
                  onClick={() => onNavigate(`/servicos/${item.slug}`)}
                  className="text-left rounded-2xl overflow-hidden bg-[#F5F8FA] border border-[#ADB8C2]/60 transition-all hover:shadow-md cursor-pointer flex flex-col"
                >
                  <div className="relative aspect-[16/10] w-full bg-[#123B60] overflow-hidden">
                    {failedCrossNavImages[item.slug] ? (
                      <ArchitecturalIllustration
                        sceneType={item.sceneType}
                        alt={itemMedia.alt}
                        interactiveOpening={false}
                        className="w-full h-full"
                      />
                    ) : (
                      <img
                        src={itemMedia.imageUrl}
                        alt={itemMedia.alt}
                        loading="lazy"
                        referrerPolicy="no-referrer"
                        onError={() =>
                          setFailedCrossNavImages((prev) => ({ ...prev, [item.slug]: true }))
                        }
                        className="w-full h-full object-cover"
                      />
                    )}
                  </div>
                  <div className="p-4 flex-1 flex flex-col justify-between gap-2">
                    <div>
                      <div className="text-[11px] font-mono text-[#343D46]">
                        {item.indexNumber} · Especialidade VL
                      </div>
                      <div className="text-base font-bold text-[#123B60] mt-0.5">
                        {item.shortName}
                      </div>
                    </div>
                    <span className="text-xs font-bold text-[#123B60] inline-flex items-center gap-1">
                      Explorar simulador <ArrowRight className="w-3.5 h-3.5 text-[#45B8E8]" />
                    </span>
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* Modal Reutilizável: Carrossel Automático (4s) com Barra de Progresso #45B8E8 */}
      <ModelVariationCarouselModal
        model={activeCarouselModel}
        onClose={() => setActiveCarouselModel(null)}
        onRequestQuote={(selected) => {
          const found = config.models.find((m) => m.id === selected.id);
          handleOpenBotWithVariant(selected.simVariant, found);
        }}
      />
    </motion.div>
  );
};
