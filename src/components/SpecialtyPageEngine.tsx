import React, { useEffect, useRef, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Shield,
  ArrowRight,
  ArrowDown,
  ChevronRight,
  ChevronDown,
  MapPin,
  Phone,
  Clock,
  CheckCircle2,
  Bot,
  Eye,
  Layers,
} from 'lucide-react';
import { getServiceBySlug, SERVICES_CATALOG } from '../domain/catalogData';
import { COMPANY_INFO, SPECIALTY_EXTRA_FOOTNOTES } from '../domain/companyData';
import { SPECIALTY_MEDIA_REGISTRY } from '../domain/specialtyMedia';
import { SPECIALTY_PAGE_CONFIGS } from '../domain/specialtyConfigs';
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
import { useServiceScrollTrigger } from '../hooks/useMobileScrollTrigger';

interface SpecialtyPageEngineProps {
  slug: Exclude<ServiceSlug, 'box-para-banheiro'>;
  onNavigate: (route: string) => void;
}

function resolveModelTechnicalCode(
  slug: Exclude<ServiceSlug, 'box-para-banheiro'>,
  simVariant: string
): ModelTechnicalCode | null {
  if (slug === 'portas-de-vidro') {
    const portaMap: Record<string, ModelTechnicalCode> = {
      'correr-2folhas': '06.01',
      'correr-3folhas': '06.02',
      'correr-4folhas': '06.03',
      'correr-6folhas': '06.04',
      'correr-telescopica': '06.05',
      'correr-sobre-parede': '06.06',
      'roll-door-porta': '06.07',
      'parede-movel-hsw': '06.08',
      'giro-simples': '06.09',
      pivotante: '06.10',
      'vai-e-vem': '06.11',
      'articulada-camarao': '06.12',
      osciloparalela: '06.13',
      'acm-persiana': '06.14',
      'automatica-deslizante': '06.15',
    };
    return portaMap[simVariant] || '06.01';
  }
  if (slug === 'fachadas-de-vidro') {
    if (simVariant === 'pele-vidro') return '11.01';
    if (simVariant === 'pe-direito-duplo') return '11.02';
    if (simVariant === 'spider-glass') return '11.03';
    return '11.01';
  }
  if (slug === 'muro-de-vidro') {
    if (simVariant === 'colunas-preto') return '14.01';
    if (simVariant === 'perfil-u' || simVariant === 'fume-privacidade') return '14.02';
    if (simVariant === 'torres-inox') return '14.04';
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

  const [activeFilter, setActiveFilter] = useState<string>('todos');
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(0);
  const [cardSimulatingId, setCardSimulatingId] = useState<string | null>(null);
  const [botVariant, setBotVariant] = useState<string>(config.defaultVariant);
  const [heroImgFailed, setHeroImgFailed] = useState(false);
  const [cardPhotoFailed, setCardPhotoFailed] = useState(false);
  const [failedCrossNavImages, setFailedCrossNavImages] = useState<Record<string, boolean>>({});
  const pageRef = useRef<HTMLDivElement>(null);

  useServiceScrollTrigger(pageRef, [slug, activeFilter]);

  useEffect(() => {
    setActiveFilter('todos');
    setOpenFaqIndex(0);
    setCardSimulatingId(null);
    setBotVariant(config.defaultVariant);
    setHeroImgFailed(false);
    setCardPhotoFailed(false);

    applyPageSeo({
      title: service.seoTitle,
      description: service.seoDescription,
      path: `/servicos/${service.slug}`,
      serviceName: service.shortName,
      faqs: service.faqs,
    });
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [slug, service, config.defaultVariant]);

  const filteredModels = config.models.filter((item) => {
    if (activeFilter === 'todos') return true;
    return item.categories.includes(activeFilter);
  });

  const scrollToSection = (id: string) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  const handleOpenBotWithVariant = (variant: string) => {
    setBotVariant(variant);
    scrollToSection(`bot-triagem-${config.slug}`);
  };

  // Navegação cruzada: garante destaque comercial do Revestimento em ACM (carro-chefe)
  const crossNavSpecialties = (() => {
    const others = SERVICES_CATALOG.filter((s) => s.slug !== slug);
    const acm = others.find((s) => s.slug === 'revestimento-acm');
    const muro = others.find((s) => s.slug === 'muro-de-vidro');
    const box = others.find((s) => s.slug === 'box-para-banheiro');
    const prioritized = [acm, muro, box, ...others].filter(
      (item, idx, arr): item is NonNullable<typeof item> =>
        Boolean(item) && arr.findIndex((x) => x?.slug === item?.slug) === idx
    );
    return prioritized.slice(0, 4);
  })();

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
              onClick={() => scrollToSection(`bot-triagem-${config.slug}`)}
              className="text-[#123B60] font-bold hover:text-[#45B8E8] transition-colors cursor-pointer whitespace-nowrap flex items-center gap-1.5"
            >
              <Bot className="w-3.5 h-3.5 text-[#45B8E8]" />
              <span>Simulador &amp; Triagem</span>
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
                <Bot className="w-5 h-5 text-[#123B60]" />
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
                {media.illustrativeCaption}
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

      {/* 3. CATÁLOGO FILTRÁVEL DE MODELOS COM DESENHO TÉCNICO / PLANTA & 3D / REFERÊNCIA IA */}
      <section id="modelos" data-st-section className="w-full bg-[#F5F8FA] py-16 lg:py-24">
        <div className="w-full max-w-[1440px] mx-auto px-6 lg:px-8">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
            <div className="max-w-xl">
              <span className="text-xs font-bold uppercase tracking-[0.08em] text-[#123B60]">
                {config.catalogEyebrow}
              </span>
              <h2 className="text-3xl sm:text-[40px] font-bold text-[#123B60] tracking-[-0.025em] leading-tight mt-1">
                {config.catalogTitle}
              </h2>
              <p className="text-[15px] text-[#343D46] mt-2">{config.catalogSubtitle}</p>
            </div>

            <div
              role="tablist"
              aria-label={`Filtrar modelos de ${config.shortName}`}
              className="flex flex-wrap gap-2 bg-[#FFFFFF] border border-[#ADB8C2]/60 p-1.5 rounded-xl self-start lg:self-auto"
            >
              {config.filters.map((tab) => {
                const isActive = activeFilter === tab.id;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => setActiveFilter(tab.id)}
                    className={`px-4 py-2 rounded-lg text-xs font-semibold transition-all cursor-pointer whitespace-nowrap ${
                      isActive
                        ? 'bg-[#123B60] text-[#FFFFFF] shadow-xs'
                        : 'text-[#343D46] hover:bg-[#F5F8FA]'
                    }`}
                  >
                    {tab.label}
                  </button>
                );
              })}
            </div>
          </div>

          <div data-st-group className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {filteredModels.map((model, idx) => {
              const showPhotoMode = cardSimulatingId === model.id;
              const techCode = resolveModelTechnicalCode(slug, model.simVariant);

              return (
                <div
                  key={model.id}
                  data-st-card
                  className="bg-[#FFFFFF] rounded-2xl overflow-hidden shadow-[0_4px_20px_-2px_rgba(18,59,96,0.05)] hover:shadow-[0_16px_40px_-6px_rgba(18,59,96,0.12)] border border-[#ADB8C2]/60 transition-all flex flex-col group"
                >
                  <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#123B60]">
                    {showPhotoMode && !cardPhotoFailed ? (
                      <>
                        <img
                          src={media.imageUrl}
                          alt={`${model.title} — ${media.alt}`}
                          referrerPolicy="no-referrer"
                          onError={() => setCardPhotoFailed(true)}
                          className="w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-500"
                        />
                        <span className="absolute bottom-2 left-2 px-2 py-0.5 rounded bg-[#123B60]/85 text-[10px] text-[#F5F8FA]">
                          {media.provenanceLabel}**
                        </span>
                      </>
                    ) : techCode ? (
                      <ModelTechnicalPreviewSvg modelCode={techCode} title={model.title} />
                    ) : (
                      <SpecialtyKinematicSimulator
                        family={config.simulatorFamily}
                        variant={model.simVariant}
                        finishId={
                          config.finishOptions[idx % config.finishOptions.length]?.id || 'incolor'
                        }
                        secondaryId={
                          config.secondaryOptions[idx % config.secondaryOptions.length]?.id ||
                          'preto'
                        }
                        controlPercent={60}
                        compact
                      />
                    )}

                    <button
                      type="button"
                      onClick={() => setCardSimulatingId(showPhotoMode ? null : model.id)}
                      className="absolute top-3 right-3 z-10 inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#123B60]/90 hover:bg-[#45B8E8] hover:text-[#123B60] text-[#FFFFFF] text-[11px] font-bold backdrop-blur-md border border-[#ADB8C2]/40 transition-colors cursor-pointer whitespace-nowrap"
                    >
                      <Eye className="w-3.5 h-3.5" />
                      <span>
                        {showPhotoMode
                          ? techCode
                            ? 'Ver Projeto Técnico'
                            : 'Ver Planta & 3D'
                          : 'Ver Referência IA'}
                      </span>
                    </button>
                  </div>

                  <div className="p-6 flex flex-col flex-1 justify-between gap-4">
                    <div>
                      <span className="text-[11px] font-bold tracking-[0.04em] text-[#45B8E8] bg-[#123B60] px-2 py-0.5 rounded inline-block">
                        {model.kicker}
                      </span>
                      <h3 className="text-[18px] font-bold text-[#123B60] mt-2">{model.title}</h3>
                      <p className="text-[13px] text-[#343D46] mt-2 leading-relaxed">
                        {model.description}
                      </p>
                    </div>

                    <div className="pt-3 border-t border-[#ADB8C2]/40 space-y-3">
                      <div className="text-[11px] text-[#343D46] font-medium">{model.specs}</div>
                      <button
                        type="button"
                        onClick={() => handleOpenBotWithVariant(model.simVariant)}
                        className="w-full inline-flex items-center justify-between text-[#123B60] hover:text-[#45B8E8] font-bold text-[13px] pt-1 transition-colors cursor-pointer"
                      >
                        <span>Orçar este modelo</span>
                        <ArrowRight className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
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
                onClick={() => scrollToSection(`bot-triagem-${config.slug}`)}
                className="w-full inline-flex items-center justify-center gap-2.5 bg-[#45B8E8] hover:bg-[#F5F8FA] text-[#123B60] font-bold text-base px-8 py-4 rounded-xl shadow-[0_8px_30px_rgba(69,184,232,0.3)] transition-all text-center cursor-pointer whitespace-nowrap"
              >
                <Bot className="w-5 h-5" />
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

      {/* 5. SIMULADOR INTERATIVO + BOT DE TRIAGEM INTERNO (ZERO WHATSAPP EXTERNO) */}
      <SpecialtyTriageBot
        config={config}
        activeVariant={botVariant}
        onChangeVariant={setBotVariant}
      />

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

      {/* 7. OUTRAS ESPECIALIDADES (DESTAQUE COMERCIAL PARA REVESTIMENTO EM ACM) */}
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
              onClick={() => onNavigate('/test-home')}
              className="text-xs font-bold text-[#123B60] hover:text-[#45B8E8] transition-colors cursor-pointer"
            >
              Ver Vitrine Editorial Blackout (/test-home) →
            </button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {crossNavSpecialties.map((item) => {
              const itemMedia = SPECIALTY_MEDIA_REGISTRY[item.slug];
              const isAcm = item.slug === 'revestimento-acm';
              return (
                <button
                  key={item.slug}
                  type="button"
                  onClick={() => onNavigate(`/servicos/${item.slug}`)}
                  className={`text-left rounded-2xl overflow-hidden bg-[#F5F8FA] border transition-all hover:shadow-md cursor-pointer flex flex-col ${
                    isAcm ? 'border-[#45B8E8] ring-1 ring-[#45B8E8]/35' : 'border-[#ADB8C2]/60'
                  }`}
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
                    <span className="absolute bottom-2 left-2 px-2 py-0.5 rounded bg-[#123B60]/85 text-[10px] text-[#F5F8FA]">
                      {itemMedia.provenanceLabel}**
                    </span>
                  </div>
                  <div className="p-4 flex-1 flex flex-col justify-between gap-2">
                    <div>
                      <div className="text-[11px] font-mono text-[#343D46]">
                        {item.indexNumber}
                        {isAcm ? ' · Carro-Chefe Comercial' : ' · Especialidade VL'}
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
    </motion.div>
  );
};
