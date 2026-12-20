import React, { useEffect, useMemo, useRef, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  ArrowRight,
  ArrowDown,
  ArrowUp,
  ChevronDown,
  ChevronUp,
  Images,
  SlidersHorizontal,
} from 'lucide-react';
import { getServiceBySlug } from '../domain/catalogData';
import { SPECIALTY_ABNT_NORMS, SPECIALTY_EXTRA_FOOTNOTES } from '../domain/companyData';
import { SPECIALTY_MEDIA_REGISTRY } from '../domain/specialtyMedia';
import { getModelMediaBundle } from '../domain/modelMediaRegistry';
import { SPECIALTY_PAGE_CONFIGS, type SpecialtyModelCard } from '../domain/specialtyConfigs';
import { ServiceSlug } from '../domain/types';
import { applyPageSeo } from '../utils/seo';
import { SpecialtyKinematicSimulator } from './SpecialtyVisualizers';
import { TechnicalDirectiveNotice } from './TechnicalDirectiveNotice';
import { ModelTechnicalPreviewSvg, ModelTechnicalCode } from './ModelTechnicalPreviewSvg';
import {
  ModelVariationCarouselModal,
  type CarouselModelItem,
  type ModelVariationSlide,
} from './ModelVariationCarouselModal';
import { TechnicalQuoteCart } from './TechnicalQuoteCart';
import { MaintenanceQuoteCart } from './MaintenanceQuoteCart';
import { useQuoteCart } from '../context/QuoteCartContext';
import { useServiceScrollTrigger } from '../hooks/useMobileScrollTrigger';

interface SpecialtyPageEngineProps {
  slug: Exclude<ServiceSlug, 'box-para-banheiro'>;
  onNavigate: (route: string) => void;
  hideSimulator?: boolean;
}

const HIDDEN_MODEL_CODES = new Set(['06.17', '09.03']);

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
  hideSimulator = false,
}) => {
  const service = getServiceBySlug(slug)!;
  const config = SPECIALTY_PAGE_CONFIGS[slug];
  const media = SPECIALTY_MEDIA_REGISTRY[slug];
  const { preselectServiceModel } = useQuoteCart();

  const activeModels = useMemo(
    () => config.models.filter((m) => !m.code || !HIDDEN_MODEL_CODES.has(m.code)),
    [config.models]
  );

  const [heroImgFailed, setHeroImgFailed] = useState(false);
  const [bannerImgFailed, setBannerImgFailed] = useState(false);
  const [failedCardImages, setFailedCardImages] = useState<Record<string, boolean>>({});
  const [expandedSpecId, setExpandedSpecId] = useState<string | null>(null);
  const [activeCarouselModel, setActiveCarouselModel] = useState<CarouselModelItem | null>(null);

  const [selectedModelId, setSelectedModelId] = useState<string>(activeModels[0]?.id || '');
  const [simFinishId, setSimFinishId] = useState<string>(
    config.finishOptions[0]?.id || 'incolor'
  );
  const [simSecondaryId, setSimSecondaryId] = useState<string>(
    config.secondaryOptions[0]?.id || 'preto'
  );
  const [simControlPercent, setSimControlPercent] = useState<number>(62);

  const pageRef = useRef<HTMLDivElement>(null);

  useServiceScrollTrigger(pageRef, [slug]);

  const selectedModel =
    activeModels.find((m) => m.id === selectedModelId) || activeModels[0];

  const activeFinishId = config.finishOptions.some((o) => o.id === simFinishId)
    ? simFinishId
    : config.finishOptions[0]?.id || 'incolor';

  const activeSecondaryId = config.secondaryOptions.some((o) => o.id === simSecondaryId)
    ? simSecondaryId
    : config.secondaryOptions[0]?.id || 'preto';

  useEffect(() => {
    setHeroImgFailed(false);
    setBannerImgFailed(false);
    setFailedCardImages({});
    setExpandedSpecId(null);
    setActiveCarouselModel(null);
    setSelectedModelId(activeModels[0]?.id || '');
    setSimFinishId(config.finishOptions[0]?.id || 'incolor');
    setSimSecondaryId(config.secondaryOptions[0]?.id || 'preto');
    setSimControlPercent(62);

    applyPageSeo({
      title: service.seoTitle,
      description: service.seoDescription,
      path: `/servicos/${service.slug}`,
      serviceName: service.shortName,
      faqs: service.faqs,
    });
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, [slug, service, activeModels, config.finishOptions, config.secondaryOptions]);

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
    return byTitle || (model.code ? `${model.code} · ${model.title}` : model.title);
  };

  const handleSelectModelForQuote = (
    model: SpecialtyModelCard,
    targetSection: string = `orcador-${slug}`
  ) => {
    setSelectedModelId(model.id);
    const catalogLabel = resolveCatalogModelLabel(model);
    if (catalogLabel) {
      preselectServiceModel(slug, catalogLabel);
    }
    scrollToSection(targetSection);
  };

  const openCarouselForSpecialtyModel = (model: SpecialtyModelCard, idx: number) => {
    const techCode = resolveModelTechnicalCode(slug, model) ?? undefined;
    const modelMedia = getModelMediaBundle(model.code);
    const finishId = config.finishOptions[idx % config.finishOptions.length]?.id || 'incolor';
    const secondaryId =
      config.secondaryOptions[idx % config.secondaryOptions.length]?.id || 'preto';
    const specialtyNorm = SPECIALTY_ABNT_NORMS[slug] || config.safetyBadge;

    const hasFullPhotoTriplet = Boolean(
      modelMedia?.extraSlides && modelMedia.extraSlides.length >= 2
    );

    const slides: ModelVariationSlide[] =
      hasFullPhotoTriplet && modelMedia?.extraSlides
        ? [
            {
              id: `${model.id}-v1`,
              shortLabel: 'Vista Principal',
              title: `${model.title} — Aplicação Sob Medida`,
              caption: model.technicalDescription || model.description,
              kind: 'image',
              imageUrl: modelMedia.coverUrl,
              imageAlt: modelMedia.coverAlt,
            },
            {
              id: `${model.id}-v2`,
              shortLabel: modelMedia.extraSlides[0].shortLabel,
              title: modelMedia.extraSlides[0].title,
              caption: modelMedia.extraSlides[0].caption,
              kind: 'image',
              imageUrl: modelMedia.extraSlides[0].imageUrl,
              imageAlt: modelMedia.extraSlides[0].imageAlt,
            },
            {
              id: `${model.id}-v3`,
              shortLabel: modelMedia.extraSlides[1].shortLabel,
              title: modelMedia.extraSlides[1].title,
              caption: modelMedia.extraSlides[1].caption,
              kind: 'image',
              imageUrl: modelMedia.extraSlides[1].imageUrl,
              imageAlt: modelMedia.extraSlides[1].imageAlt,
            },
          ]
        : [
            modelMedia
              ? {
                  id: `${model.id}-v1`,
                  shortLabel: 'Referência Visual',
                  title: `${model.title} — Aplicação Sob Medida`,
                  caption: model.technicalDescription || model.description,
                  kind: 'image',
                  imageUrl: modelMedia.coverUrl,
                  imageAlt: modelMedia.coverAlt,
                }
              : techCode
                ? {
                    id: `${model.id}-v1`,
                    shortLabel: 'Esquema Técnico',
                    title: `${model.title} — Planta & Desenho Técnico`,
                    caption: model.technicalDescription || model.description,
                    kind: 'svg',
                    svgCode: techCode,
                  }
                : {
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
                'Movimente o controle abaixo para observar o funcionamento, o enquadramento e o comportamento do sistema.',
              kind: 'kinematic',
              kinematic: {
                family: config.simulatorFamily,
                variant: model.simVariant,
                finishId,
                secondaryId,
                initialPercent: 60,
              },
            },
            {
              id: `${model.id}-v3`,
              shortLabel: 'Ficha Técnica ABNT',
              title: 'Especificações de Engenharia e Normas ABNT',
              caption:
                'Dimensionamento definitivo, ferragens e espessuras validados na medição técnica presencial in loco.*',
              kind: 'technical',
              technical: {
                eyebrow: model.kicker,
                headline: model.title,
                highlights: [
                  {
                    label: 'Normas Aplicáveis',
                    value: model.abntRef || specialtyNorm,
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
                      'Definidos na medição técnica presencial in loco.*',
                  },
                ],
              },
            },
          ];

    setActiveCarouselModel({
      id: model.id,
      codeTag: model.kicker,
      title: model.title,
      subtitle: model.specs,
      simVariant: model.simVariant,
      fallbackFamily: config.simulatorFamily,
      fallbackSvgCode: techCode,
      slides,
    });
  };

  const conversationSteps = [
    {
      number: '01',
      title: 'Conte sua ideia',
      description: `Envie fotos do ambiente e as medidas aproximadas para o seu projeto de ${config.shortName.toLowerCase()}.`,
    },
    {
      number: '02',
      title: 'Defina os detalhes',
      description:
        'Avaliamos a especificação técnica, ferragens, acabamentos e normas ABNT compatíveis com o vão.',
    },
    {
      number: '03',
      title: 'Solicite seu orçamento',
      description: 'Receba a proposta técnica detalhada após avaliação e medição presencial in loco.',
    },
  ];

  const specialtyNorm = SPECIALTY_ABNT_NORMS[slug] || config.safetyBadge;
  const hasExtraFootnote = Boolean(SPECIALTY_EXTRA_FOOTNOTES[slug]);

  return (
    <motion.div
      ref={pageRef}
      key={slug}
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.25 }}
      className="bg-[#F5F8FA] text-[#343D46]"
    >
      {/* 1. SUB-NAVEGAÇÃO ESTRUTURAL (BREADCRUMB PADRÃO GUARDA-CORPO) */}
      <div className="bg-[#FFFFFF] border-b border-[#ADB8C2]/35">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-3 flex flex-wrap items-center justify-between gap-3 text-xs text-[#343D46]">
          <nav aria-label="Navegação estrutural" className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={() => onNavigate('/')}
              className="font-semibold text-[#123B60] hover:text-[#45B8E8] transition-colors cursor-pointer"
            >
              ← Catálogo Geral (Página Mãe)
            </button>
            <span className="text-[#ADB8C2]" aria-hidden="true">
              /
            </span>
            <button
              type="button"
              onClick={() => onNavigate('/#catalogo-servicos')}
              className="hover:text-[#123B60] transition-colors cursor-pointer"
            >
              Especialidades
            </button>
            <span className="text-[#ADB8C2]" aria-hidden="true">
              /
            </span>
            <span className="font-bold text-[#123B60]" aria-current="page">
              {config.shortName}
            </span>
          </nav>

          <button
            type="button"
            onClick={() => scrollToSection(`orcador-${slug}`)}
            className="hidden sm:inline-flex items-center gap-1.5 font-semibold text-[#123B60] hover:text-[#45B8E8] transition-colors cursor-pointer"
          >
            <SlidersHorizontal className="w-3.5 h-3.5 text-[#45B8E8]" />
            <span>
              {slug === 'manutencao-de-vidros'
                ? 'Solicitar Manutenção'
                : hideSimulator
                  ? 'Orçador & Orçamento'
                  : 'Simulador & Orçamento'}
            </span>
          </button>
        </div>
      </div>

      {/* 2. HERO PANORÂMICO 16:9 (ARQUIVO HERO ORIGINAL PRESERVADO) */}
      <section className="relative bg-[#123B60] text-[#FFFFFF] overflow-hidden min-h-[460px] md:min-h-[520px] flex items-center">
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
              <div className="w-full max-w-2xl aspect-video">
                <SpecialtyKinematicSimulator
                  family={config.simulatorFamily}
                  variant={config.defaultVariant}
                  finishId={activeFinishId}
                  secondaryId={activeSecondaryId}
                  controlPercent={55}
                  compact
                />
              </div>
            </div>
          )}

          {/* Scrim Direcional Navy #123B60 (Vertical Mobile / Lateral Desktop) */}
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-[linear-gradient(180deg,rgba(18,59,96,0.92)_0%,rgba(18,59,96,0.78)_55%,rgba(18,59,96,0.95)_100%)] md:bg-[linear-gradient(90deg,rgba(18,59,96,0.96)_0%,rgba(18,59,96,0.75)_45%,rgba(18,59,96,0.15)_100%)]"
          />
        </div>

        <div className="relative z-10 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-14 md:py-16 w-full">
          <div className="max-w-xl space-y-4">
            <p className="text-[11px] sm:text-xs font-bold uppercase tracking-[0.14em] text-[#45B8E8]">
              ESPECIALIDADE {config.indexNumber} · UMUARAMA E REGIÃO
            </p>

            <h1 className="font-editorial text-3xl sm:text-4xl lg:text-[44px] font-semibold leading-[1.12] tracking-[-0.015em] text-[#FFFFFF]">
              {config.heroTitle}
            </h1>

            <p className="text-base sm:text-lg font-medium text-[#45B8E8] leading-snug">
              {service.heroSubtitle}
            </p>

            <p className="text-sm sm:text-[15px] text-[#F5F8FA]/90 leading-relaxed">
              {config.heroLead} Especificação sob medida em conformidade com {specialtyNorm} em
              Umuarama e região.{hasExtraFootnote ? '***' : '*'}
            </p>

            <div className="pt-3 flex flex-wrap items-center gap-3.5">
              <button
                type="button"
                onClick={() =>
                  selectedModel && handleSelectModelForQuote(selectedModel, `orcador-${slug}`)
                }
                className="inline-flex items-center justify-center gap-2 px-6 py-3 bg-[#45B8E8] hover:bg-[#FFFFFF] text-[#123B60] font-bold text-sm rounded-sm transition-colors shadow-md cursor-pointer whitespace-nowrap"
              >
                <span>Solicitar orçamento*</span>
                <ArrowRight className="w-4 h-4" />
              </button>

              <button
                type="button"
                onClick={() => scrollToSection('modelos')}
                className="inline-flex items-center justify-center gap-2 px-6 py-3 border border-white/55 bg-[#123B60]/45 hover:bg-white/10 text-[#FFFFFF] font-semibold text-sm rounded-sm transition-colors cursor-pointer whitespace-nowrap"
              >
                <span>Ver modelos</span>
                <ArrowDown className="w-4 h-4 text-[#45B8E8]" />
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* 3. CATÁLOGO EMPILHADO HORIZONTAL (SEM FILTROS OCULTANDO MODELOS) */}
      <section
        id="modelos"
        data-st-section
        className="py-12 sm:py-16 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 scroll-mt-16"
      >
        <div className="mb-8 sm:mb-10 space-y-2">
          <h2 className="font-editorial text-2xl sm:text-3xl lg:text-[34px] font-semibold text-[#123B60] tracking-[-0.015em]">
            {config.catalogTitle}
          </h2>
          <p className="text-sm sm:text-base text-[#343D46]">
            {config.catalogSubtitle} Clique em qualquer modelo para abrir o carrossel automático de
            4s.**
          </p>
        </div>

        <div data-st-group>
          {activeModels.map((model, idx) => {
            const isExpanded = expandedSpecId === model.id;
            const techCode = resolveModelTechnicalCode(slug, model);
            const modelMedia = getModelMediaBundle(model.code);
            const showPhoto = Boolean(modelMedia && !failedCardImages[model.id]);
            const finishId =
              config.finishOptions[idx % config.finishOptions.length]?.id || 'incolor';
            const secondaryId =
              config.secondaryOptions[idx % config.secondaryOptions.length]?.id || 'preto';

            return (
              <article
                key={model.id}
                data-st-card
                className="group bg-[#FFFFFF] border border-[#ADB8C2]/40 rounded-lg overflow-hidden mb-6 hover:shadow-md hover:border-[#45B8E8] transition-all"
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
                  aria-label={`Ampliar detalhes e variações de ${model.kicker} — ${model.title}`}
                  className="flex flex-col md:flex-row cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#45B8E8] focus-visible:ring-inset"
                >
                  {/* Esquerda (md:w-[38%]): Foto 4:3 limpa ou fallback técnico/cinemático */}
                  <div
                    className={`md:w-[38%] shrink-0 aspect-[4/3] md:aspect-auto md:min-h-[230px] overflow-hidden border-b md:border-b-0 md:border-r border-[#ADB8C2]/30 ${
                      showPhoto || techCode ? 'bg-[#F5F8FA]' : 'bg-[#123B60]'
                    }`}
                  >
                    {showPhoto && modelMedia ? (
                      <img
                        src={modelMedia.coverUrl}
                        alt={modelMedia.coverAlt}
                        loading="lazy"
                        referrerPolicy="no-referrer"
                        onError={() =>
                          setFailedCardImages((prev) => ({ ...prev, [model.id]: true }))
                        }
                        className="w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-500"
                      />
                    ) : techCode ? (
                      <ModelTechnicalPreviewSvg
                        modelCode={techCode}
                        title={model.title}
                        className="w-full h-full object-cover group-hover:scale-[1.02] transition-transform duration-500"
                      />
                    ) : (
                      <div className="w-full h-full flex items-center justify-center p-2 bg-[#123B60]">
                        <SpecialtyKinematicSimulator
                          family={config.simulatorFamily}
                          variant={model.simVariant}
                          finishId={finishId}
                          secondaryId={secondaryId}
                          controlPercent={60}
                          compact
                        />
                      </div>
                    )}
                  </div>

                  {/* Direita (md:w-[62%] p-6): Conteúdo técnico, comercial e ações */}
                  <div className="md:w-[62%] p-5 sm:p-6 flex flex-col justify-between gap-4">
                    <div>
                      <p className="text-xs font-semibold text-[#123B60] font-mono-tech tabular-nums mb-2">
                        {model.kicker}
                      </p>

                      <h3 className="text-lg sm:text-[19px] font-bold text-[#123B60] leading-snug mb-3">
                        {model.title}
                      </h3>

                      <div className="grid grid-cols-1 lg:grid-cols-2 gap-3.5 lg:gap-6 text-xs sm:text-[13px] leading-relaxed">
                        <p className="text-[#343D46] font-medium">{model.specs}</p>
                        <p className="text-[#343D46]/90">
                          {model.technicalDescription || model.description}
                        </p>
                      </div>
                    </div>

                    <div className="flex flex-wrap items-center gap-3.5 sm:gap-4 pt-1">
                      <button
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation();
                          handleSelectModelForQuote(model, `orcador-${slug}`);
                        }}
                        className="px-4 py-2 bg-[#45B8E8] hover:bg-[#123B60] text-[#123B60] hover:text-[#FFFFFF] text-xs font-bold rounded-sm transition-colors cursor-pointer whitespace-nowrap"
                      >
                        Solicitar orçamento*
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
                            ? 'Ocultar explicação técnica'
                            : 'Ver explicação técnica'}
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

                {/* Gaveta Técnica Expansível + Simulador Compacto Sob Demanda */}
                <AnimatePresence initial={false}>
                  {isExpanded && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.25 }}
                      className="overflow-hidden border-t border-[#ADB8C2]/35 bg-[#F5F8FA]"
                    >
                      <div className="p-5 sm:p-6 grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
                        <dl className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-3 text-xs">
                          <div>
                            <dt className="font-bold text-[#123B60] uppercase tracking-wider text-[10px]">
                              Normas Aplicáveis
                            </dt>
                            <dd className="text-[#343D46] mt-0.5">
                              {model.abntRef || specialtyNorm}
                            </dd>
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
                              Ferragens e Perfis
                            </dt>
                            <dd className="text-[#343D46] mt-0.5">
                              {model.hardwareSpec ||
                                'Perfis e ferragens sob medida conforme avaliação técnica in loco*'}
                            </dd>
                          </div>
                          <div>
                            <dt className="font-bold text-[#123B60] uppercase tracking-wider text-[10px]">
                              Operação &amp; Diretriz Técnica
                            </dt>
                            <dd className="text-[#343D46] mt-0.5">
                              {model.restrictions ||
                                'Conferência técnica presencial de medidas, prumo e esquadro antes da fabricação.*'}
                            </dd>
                          </div>
                          <div className="sm:col-span-2">
                            <dt className="font-bold text-[#123B60] uppercase tracking-wider text-[10px]">
                              Resumo do Sistema
                            </dt>
                            <dd className="text-[#343D46] mt-0.5">{model.specs}</dd>
                          </div>
                        </dl>

                        <div className="lg:col-span-5 rounded-md overflow-hidden border border-[#ADB8C2]/45 bg-[#123B60] aspect-[16/10]">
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

        <div className="pt-2 flex justify-end">
          <button
            type="button"
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#123B60] hover:text-[#45B8E8] transition-colors cursor-pointer"
          >
            <ArrowUp className="w-3.5 h-3.5" />
            <span>Voltar ao topo</span>
          </button>
        </div>
      </section>

      {/* 5. SIMULADOR INTERATIVO COMPACTO OPCIONAL (SEM TRIAGEM VL- PÚBLICA) */}
      {!hideSimulator && selectedModel && (
        <section
          id={`simulador-${slug}`}
          className="bg-[#FFFFFF] border-t border-[#ADB8C2]/35 py-10 scroll-mt-16"
        >
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="bg-[#F5F8FA] border border-[#ADB8C2]/45 rounded-lg p-5 sm:p-6 grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
              <div className="lg:col-span-5 space-y-4">
                <div>
                  <p className="text-[11px] font-bold uppercase tracking-[0.12em] text-[#123B60] font-mono-tech tabular-nums">
                    Simulador Interativo · {selectedModel.code || config.indexNumber}
                  </p>
                  <h3 className="text-lg sm:text-xl font-bold text-[#123B60] mt-1">
                    {selectedModel.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-[#343D46] mt-1.5 leading-relaxed">
                    {selectedModel.specs}
                  </p>
                </div>

                <div className="space-y-2">
                  <label
                    htmlFor={`sim-model-select-${slug}`}
                    className="block text-xs font-semibold text-[#123B60]"
                  >
                    Modelo da Especialidade
                  </label>
                  <select
                    id={`sim-model-select-${slug}`}
                    value={selectedModel.id}
                    onChange={(e) => {
                      const found = activeModels.find((m) => m.id === e.target.value);
                      if (found) {
                        setSelectedModelId(found.id);
                        preselectServiceModel(slug, resolveCatalogModelLabel(found));
                      }
                    }}
                    className="w-full border border-[#ADB8C2] rounded-sm px-3 py-2 text-xs sm:text-sm text-[#123B60] bg-white focus:outline-none focus:border-[#45B8E8]"
                  >
                    {activeModels.map((m) => (
                      <option key={m.id} value={m.id}>
                        {m.code ? `${m.code} · ${m.title}` : m.title}
                      </option>
                    ))}
                  </select>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div>
                    <span className="block text-xs font-semibold text-[#123B60] mb-1.5">
                      {slug === 'revestimento-acm'
                        ? 'Acabamento em ACM'
                        : slug === 'espelhos-sob-medida'
                          ? 'Tonalidade do Espelho'
                          : 'Vidro / Acabamento'}
                    </span>
                    <div className="flex flex-wrap gap-1.5">
                      {config.finishOptions.map((opt) => (
                        <button
                          key={opt.id}
                          type="button"
                          onClick={() => setSimFinishId(opt.id)}
                          className={`px-2.5 py-1 text-[11px] font-semibold rounded-sm border transition-colors cursor-pointer ${
                            activeFinishId === opt.id
                              ? 'bg-[#123B60] text-white border-[#123B60]'
                              : 'bg-white text-[#343D46] border-[#ADB8C2] hover:border-[#45B8E8]'
                          }`}
                        >
                          {opt.label}
                        </button>
                      ))}
                    </div>
                  </div>

                  <div>
                    <span className="block text-xs font-semibold text-[#123B60] mb-1.5">
                      {config.secondaryOptionLabel}
                    </span>
                    <div className="flex flex-wrap gap-1.5">
                      {config.secondaryOptions.map((opt) => (
                        <button
                          key={opt.id}
                          type="button"
                          onClick={() => setSimSecondaryId(opt.id)}
                          className={`px-2.5 py-1 text-[11px] font-semibold rounded-sm border transition-colors cursor-pointer ${
                            activeSecondaryId === opt.id
                              ? 'bg-[#123B60] text-white border-[#123B60]'
                              : 'bg-white text-[#343D46] border-[#ADB8C2] hover:border-[#45B8E8]'
                          }`}
                        >
                          {opt.label}
                        </button>
                      ))}
                    </div>
                  </div>
                </div>

                <div className="space-y-1.5">
                  <div className="flex items-center justify-between text-xs font-semibold text-[#123B60]">
                    <span>Simular abertura e funcionamento</span>
                    <span className="font-mono-tech tabular-nums">{simControlPercent}%</span>
                  </div>
                  <input
                    type="range"
                    min={0}
                    max={100}
                    value={simControlPercent}
                    onChange={(e) => setSimControlPercent(Number(e.target.value))}
                    aria-label="Simular abertura e funcionamento do sistema"
                    className="w-full accent-[#123B60] cursor-pointer"
                  />
                </div>

                <button
                  type="button"
                  onClick={() => handleSelectModelForQuote(selectedModel, `orcador-${slug}`)}
                  className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-5 py-2.5 bg-[#45B8E8] hover:bg-[#123B60] text-[#123B60] hover:text-[#FFFFFF] font-bold text-xs sm:text-sm rounded-sm transition-colors cursor-pointer"
                >
                  <span>Levar configuração para o orçamento*</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>

              <div className="lg:col-span-7 rounded-lg overflow-hidden border border-[#ADB8C2]/45 bg-[#123B60] aspect-[16/10]">
                <SpecialtyKinematicSimulator
                  family={config.simulatorFamily}
                  variant={selectedModel.simVariant}
                  finishId={activeFinishId}
                  secondaryId={activeSecondaryId}
                  controlPercent={simControlPercent}
                />
              </div>
            </div>
          </div>
        </section>
      )}

      {/* 6. ORÇADOR MULTI-ITENS INTEGRADO (OU FORMULÁRIO DEDICADO PARA MANUTENÇÃO/REFORMA) */}
      {slug === 'manutencao-de-vidros' ? (
        <MaintenanceQuoteCart sectionId={`orcador-${slug}`} />
      ) : (
        <TechnicalQuoteCart defaultServiceSlug={slug} sectionId={`orcador-${slug}`} />
      )}

      {/* 7. FLUXO EDITORIAL EM 3 PASSOS ("Seu projeto começa com uma conversa.") */}
      <section className="bg-[#FFFFFF] border-t border-[#ADB8C2]/30 py-14 sm:py-16">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
            <div className="lg:col-span-4">
              <h2 className="font-editorial text-2xl sm:text-3xl font-semibold text-[#123B60] leading-tight">
                Seu projeto começa com uma conversa.
              </h2>
            </div>

            <div className="lg:col-span-8 grid grid-cols-1 sm:grid-cols-3 gap-6">
              {conversationSteps.map((step) => (
                <div key={step.number} className="flex items-start gap-3.5">
                  <span className="font-editorial text-3xl sm:text-4xl font-medium text-[#ADB8C2] leading-none select-none tabular-nums">
                    {step.number}
                  </span>
                  <div className="space-y-1">
                    <h3 className="text-sm font-bold text-[#123B60]">{step.title}</h3>
                    <p className="text-xs text-[#343D46]/85 leading-relaxed">
                      {step.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 8. BANNER FULL-BLEED DE FECHAMENTO */}
      <section className="relative bg-[#123B60] text-[#FFFFFF] overflow-hidden">
        <div className="absolute inset-0 z-0">
          {!bannerImgFailed && (
            <img
              src={media.heroImageUrl}
              alt=""
              aria-hidden="true"
              referrerPolicy="no-referrer"
              onError={() => setBannerImgFailed(true)}
              className="w-full h-full object-cover object-right opacity-55"
            />
          )}
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-[linear-gradient(180deg,rgba(18,59,96,0.94)_0%,rgba(18,59,96,0.88)_100%)] md:bg-[linear-gradient(90deg,rgba(18,59,96,0.98)_0%,rgba(18,59,96,0.92)_48%,rgba(18,59,96,0.20)_100%)]"
          />
        </div>

        <div className="relative z-10 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-14">
          <div className="max-w-2xl space-y-4">
            <h2 className="font-editorial text-2xl sm:text-3xl font-semibold text-[#FFFFFF] leading-tight">
              {config.actionBannerTitle}
            </h2>
            <p className="text-sm text-[#F5F8FA]/85 leading-relaxed">
              {config.actionBannerDesc}
            </p>
            <TechnicalDirectiveNotice variant="dark" specialtySlug={slug} className="pt-1" />
            <div className="pt-1">
              <button
                type="button"
                onClick={() =>
                  selectedModel && handleSelectModelForQuote(selectedModel, `orcador-${slug}`)
                }
                className="inline-flex items-center gap-2 px-6 py-3 bg-[#45B8E8] hover:bg-[#FFFFFF] text-[#123B60] font-bold text-sm rounded-sm transition-colors shadow-md cursor-pointer"
              >
                <span>Conversar sobre meu projeto*</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* 9. RODAPÉ DE NOTAS TÉCNICAS (*, **, ***) */}
      <div className="bg-[#FFFFFF] pt-8 pb-10">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <TechnicalDirectiveNotice
            specialtySlug={slug}
            className="border-t border-gray-200 pt-4"
          />
        </div>
      </div>

      {/* 4. PAINEL DESLIZANTE DA DIREITA: CARROSSEL AUTOMÁTICO (4s) COM BARRA #45B8E8 */}
      <ModelVariationCarouselModal
        model={activeCarouselModel}
        onClose={() => setActiveCarouselModel(null)}
        onRequestQuote={(selected) => {
          const found = activeModels.find((m) => m.id === selected.id) || selectedModel;
          if (found) handleSelectModelForQuote(found, `orcador-${slug}`);
        }}
      />
    </motion.div>
  );
};

export default SpecialtyPageEngine;
