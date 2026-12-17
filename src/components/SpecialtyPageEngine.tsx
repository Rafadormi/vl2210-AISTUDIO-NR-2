import React, { useEffect, useState } from 'react';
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
import { COMPANY_INFO } from '../domain/companyData';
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

interface SpecialtyPageEngineProps {
  slug: Exclude<ServiceSlug, 'box-para-banheiro'>;
  onNavigate: (route: string) => void;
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

  useEffect(() => {
    setActiveFilter('todos');
    setOpenFaqIndex(0);
    setCardSimulatingId(null);
    setBotVariant(config.defaultVariant);
    setHeroImgFailed(false);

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
      key={slug}
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -10 }}
      transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
      className="font-lumina bg-[#F8F9FF] text-[#1B2F42] antialiased selection:bg-[#00AEEF] selection:text-[#00414F]"
    >
      {/* Barra Sub-Navegação Contextual */}
      <div className="bg-[#F1F4FB] border-b border-[#C7CDD1]/60 py-2.5 px-4 sm:px-6 lg:px-8">
        <div className="max-w-[1440px] mx-auto flex flex-wrap items-center justify-between gap-4">
          <nav aria-label="Breadcrumb" className="flex items-center gap-2 text-xs text-[#2B343B]">
            <button
              type="button"
              onClick={() => onNavigate('/inicio')}
              className="hover:text-[#0090D6] font-medium transition-colors cursor-pointer"
            >
              Início
            </button>
            <ChevronRight className="w-3.5 h-3.5 text-[#6D797E]" />
            <span className="text-[#6D797E]">Especialidade {config.indexNumber}</span>
            <ChevronRight className="w-3.5 h-3.5 text-[#6D797E]" />
            <span className="font-bold text-[#1B2F42]" aria-current="page">
              {config.shortName}
            </span>
          </nav>

          <div className="hidden md:flex items-center gap-6 text-xs font-semibold text-[#2B343B]">
            <button
              type="button"
              onClick={() => scrollToSection('engenharia-vl')}
              className="hover:text-[#0090D6] transition-colors cursor-pointer whitespace-nowrap"
            >
              Sistemas &amp; Engenharia
            </button>
            <button
              type="button"
              onClick={() => scrollToSection('modelos')}
              className="hover:text-[#0090D6] transition-colors cursor-pointer whitespace-nowrap"
            >
              Modelos ({config.models.length})
            </button>
            <button
              type="button"
              onClick={() => scrollToSection('mais-procurados')}
              className="hover:text-[#0090D6] transition-colors cursor-pointer whitespace-nowrap"
            >
              Mais Procurados em Umuarama
            </button>
            <button
              type="button"
              onClick={() => scrollToSection(`bot-triagem-${config.slug}`)}
              className="text-[#0090D6] font-bold hover:underline transition-colors cursor-pointer whitespace-nowrap flex items-center gap-1.5"
            >
              <Bot className="w-3.5 h-3.5" />
              <span>Simulador &amp; Triagem</span>
            </button>
          </div>
        </div>
      </div>

      {/* 1. HERO SECTION (Dual-Column Editorial + Faixa Única de 4 Indicadores) */}
      <section className="w-full bg-[#F8F9FF] py-10 lg:py-16 overflow-hidden relative">
        <div
          aria-hidden="true"
          className="absolute -top-40 -right-40 w-96 h-96 rounded-full bg-[#00AEEF]/10 blur-3xl pointer-events-none"
        />
        <div className="w-full max-w-[1440px] mx-auto px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
            {/* Left Column */}
            <div className="lg:col-span-6 flex flex-col justify-center items-start gap-5 z-10">
              <div className="flex flex-wrap items-center gap-2 text-xs font-bold tracking-[0.04em] text-[#0090D6]">
                <span>{config.eyebrow}</span>
                <span aria-hidden="true">·</span>
                <span className="text-[#2B343B]">Umuarama e 41 Cidades</span>
              </div>

              <h1 className="text-[34px] sm:text-[44px] lg:text-[52px] font-bold text-[#1B2F42] tracking-[-0.03em] leading-[1.1] text-balance">
                {config.heroTitle}
              </h1>

              <p className="text-base sm:text-[18px] sm:leading-[28px] text-[#2B343B] max-w-xl">
                {config.heroLead}
              </p>

              <div className="flex flex-wrap items-center gap-4 pt-2 w-full sm:w-auto">
                <button
                  type="button"
                  onClick={() => handleOpenBotWithVariant(config.defaultVariant)}
                  className="inline-flex items-center justify-center gap-2 bg-[#00AEEF] hover:bg-[#0090D6] text-[#FFFFFF] font-semibold text-[15px] px-7 py-3.5 rounded-lg transition-all shadow-[0_4px_20px_rgba(0,180,216,0.32)] w-full sm:w-auto text-center cursor-pointer whitespace-nowrap"
                >
                  <Bot className="w-5 h-5" />
                  <span>{config.heroCtaLabel}</span>
                </button>

                <button
                  type="button"
                  onClick={() => scrollToSection('modelos')}
                  className="inline-flex items-center justify-center gap-2 bg-[#FFFFFF] hover:bg-[#EBEFF5] text-[#1B2F42] border border-[#1B2F42]/15 font-semibold text-[15px] px-6 py-3.5 rounded-lg shadow-xs transition-all w-full sm:w-auto text-center cursor-pointer whitespace-nowrap"
                >
                  <span>Explorar os Modelos</span>
                  <ArrowDown className="w-4 h-4 text-[#0090D6]" />
                </button>
              </div>
            </div>

            {/* Right Visual Column (Imagem Regional Provisória IA com Indicação de Procedência) */}
            <div className="lg:col-span-6 relative flex flex-col">
              <div className="relative w-full h-full min-h-[320px] sm:min-h-[390px] aspect-[16/10] lg:aspect-auto rounded-2xl overflow-hidden shadow-[0_16px_40px_-6px_rgba(23,27,32,0.12)] bg-[#1B2F42]">
                {!heroImgFailed ? (
                  <img
                    src={media.imageUrl}
                    alt={media.alt}
                    onError={() => setHeroImgFailed(true)}
                    className="w-full h-full object-cover"
                  />
                ) : (
                  <SpecialtyKinematicSimulator
                    family={config.simulatorFamily}
                    variant={config.defaultVariant}
                    finishId={config.finishOptions[0]?.id || 'incolor'}
                    secondaryId={config.secondaryOptions[0]?.id || 'preto'}
                    controlPercent={55}
                    compact
                  />
                )}

                <div className="absolute bottom-4 left-4 right-4 sm:right-auto bg-[#F8F9FF]/94 backdrop-blur-md p-4 rounded-xl shadow-lg border border-white/75 flex items-center gap-3.5">
                  <div className="w-10 h-10 rounded-lg bg-[#00AEEF]/15 flex items-center justify-center text-[#0090D6] shrink-0">
                    <CheckCircle2 className="w-5 h-5" />
                  </div>
                  <div className="flex flex-col min-w-0">
                    <span className="text-[15px] font-bold text-[#1B2F42] truncate">
                      {config.heroTrustTitle}
                    </span>
                    <span className="text-xs text-[#2B343B]">{config.heroTrustSubtitle}</span>
                  </div>
                </div>
              </div>

              {/* Indicação discreta de procedência da imagem ilustrativa provisória */}
              <div className="mt-2 flex flex-wrap items-center justify-between gap-2 px-1 text-[11px] text-[#6D797E]">
                <span>{media.provenanceLabel}</span>
                <span>{media.regionalCaption}</span>
              </div>
            </div>
          </div>

          {/* Faixa Única de 4 Indicadores */}
          <div className="mt-10 grid grid-cols-2 lg:grid-cols-4 gap-4 bg-[#F1F4FB] p-5 sm:p-6 rounded-2xl border border-[#C7CDD1]/50">
            {config.kpis.map((kpi, idx) => (
              <div key={idx} className="flex flex-col">
                <span
                  className={`text-xl sm:text-2xl font-bold tabular-nums ${
                    kpi.accent ? 'text-[#0090D6]' : 'text-[#1B2F42]'
                  }`}
                >
                  {kpi.value}
                </span>
                <span className="text-xs font-semibold text-[#2B343B] mt-0.5">{kpi.label}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 2. BLOCO DE CONFIANÇA, ENGENHARIA & FERRAGENS */}
      <section
        id="engenharia-vl"
        className="w-full bg-[#F1F4FB] py-16 lg:py-20 border-y border-[#C7CDD1]/40"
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
              <div className="bg-[#FFFFFF] p-7 sm:p-10 rounded-2xl shadow-[0_4px_20px_-2px_rgba(23,27,32,0.05)] border border-[#1B2F42]/5 flex flex-col gap-4">
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <div className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded bg-[#1B2F42] text-[#FFFFFF] text-[11px] uppercase tracking-[0.08em] font-bold">
                    <Shield className="w-3.5 h-3.5 text-[#00AEEF]" />
                    <span>{config.safetyBadge}</span>
                  </div>
                  <span className="text-[11px] font-bold uppercase tracking-[0.08em] text-[#0090D6]">
                    {config.safetyRightLabel}
                  </span>
                </div>

                <h2 className="text-2xl sm:text-[28px] font-semibold text-[#1B2F42] tracking-[-0.02em] leading-snug">
                  {config.safetyTitle}
                </h2>

                <p className="text-[15px] leading-relaxed text-[#2B343B]">{config.safetyIntro}</p>

                <SpecialtyFluidAnatomy tabs={config.anatomyTabs} />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 3. CATÁLOGO FILTRÁVEL DE MODELOS COM ALTERNÂNCIA FOTO / PLANTA & 3D */}
      <section id="modelos" className="w-full bg-[#F8F9FF] py-16 lg:py-24">
        <div className="w-full max-w-[1440px] mx-auto px-6 lg:px-8">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
            <div className="max-w-xl">
              <span className="text-xs font-bold uppercase tracking-[0.08em] text-[#0090D6]">
                {config.catalogEyebrow}
              </span>
              <h2 className="text-3xl sm:text-[40px] font-bold text-[#1B2F42] tracking-[-0.025em] leading-tight mt-1">
                {config.catalogTitle}
              </h2>
              <p className="text-[15px] text-[#2B343B] mt-2">{config.catalogSubtitle}</p>
            </div>

            <div
              role="tablist"
              aria-label={`Filtrar modelos de ${config.shortName}`}
              className="flex flex-wrap gap-2 bg-[#E5E8EF] p-1.5 rounded-xl self-start lg:self-auto"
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
                        ? 'bg-[#00AEEF] text-[#FFFFFF] shadow-xs'
                        : 'text-[#1B2F42] hover:bg-[#FFFFFF]/70'
                    }`}
                  >
                    {tab.label}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {filteredModels.map((model, idx) => {
              const showPhotoMode = cardSimulatingId === model.id;
              return (
                <div
                  key={model.id}
                  className="bg-[#FFFFFF] rounded-2xl overflow-hidden shadow-[0_4px_20px_-2px_rgba(23,27,32,0.04)] hover:shadow-[0_16px_40px_-6px_rgba(23,27,32,0.09)] border border-[#1B2F42]/5 transition-all flex flex-col group"
                >
                  <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#1B2F42]">
                    {showPhotoMode && !heroImgFailed ? (
                      <>
                        <img
                          src={media.imageUrl}
                          alt={`${model.title} — ${media.provenanceLabel}`}
                          className="w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-500"
                        />
                        <span className="absolute bottom-2 left-2 px-2 py-0.5 rounded bg-black/65 text-[10px] text-white/90">
                          {media.provenanceLabel}
                        </span>
                      </>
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
                      className="absolute top-3 right-3 z-10 inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#1B2F42]/88 hover:bg-[#00AEEF] text-white text-[11px] font-bold backdrop-blur-md border border-white/20 transition-colors cursor-pointer whitespace-nowrap"
                    >
                      <Eye className="w-3.5 h-3.5 text-[#7ED6F7]" />
                      <span>{showPhotoMode ? 'Ver Planta & 3D' : 'Ver Referência IA'}</span>
                    </button>
                  </div>

                  <div className="p-6 flex flex-col flex-1 justify-between gap-4">
                    <div>
                      <span className="text-[11px] font-bold tracking-[0.04em] text-[#0090D6]">
                        {model.kicker}
                      </span>
                      <h3 className="text-[18px] font-bold text-[#1B2F42] mt-1">{model.title}</h3>
                      <p className="text-[13px] text-[#2B343B] mt-2 leading-relaxed">
                        {model.description}
                      </p>
                    </div>

                    <div className="pt-3 border-t border-[#EBEFF5] space-y-3">
                      <div className="text-[11px] text-[#6D797E] font-medium">{model.specs}</div>
                      <button
                        type="button"
                        onClick={() => handleOpenBotWithVariant(model.simVariant)}
                        className="w-full inline-flex items-center justify-between text-[#0090D6] hover:text-[#00AEEF] font-bold text-[13px] pt-1 transition-colors cursor-pointer"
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

      {/* 4. OS MAIS PROCURADOS EM UMUARAMA (Deep Petrol Navy #1B2F42) */}
      <section
        id="mais-procurados"
        className="w-full bg-gradient-to-b from-[#1B2F42] via-[#0C2438] to-[#1B2F42] text-[#FFFFFF] py-16 lg:py-24 relative overflow-hidden"
      >
        <div
          aria-hidden="true"
          className="absolute top-0 right-1/4 w-96 h-96 rounded-full bg-[#00AEEF]/10 blur-[100px] pointer-events-none"
        />
        <div className="w-full max-w-[1440px] mx-auto px-6 lg:px-8 relative z-10">
          <div className="flex flex-col items-center text-center max-w-2xl mx-auto mb-14">
            <span className="text-xs font-bold uppercase tracking-[0.08em] text-[#7ED6F7] mb-2">
              Alta Demanda Regional · Noroeste do Paraná
            </span>
            <h2 className="text-3xl sm:text-[40px] font-bold text-[#FFFFFF] tracking-[-0.025em]">
              Os Mais Procurados em Umuarama
            </h2>
            <p className="text-[15px] text-[#E0E2E9] mt-2 leading-relaxed">
              {config.mostWantedSubtitle}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16">
            {config.mostWanted.map((card, idx) => (
              <div
                key={card.id}
                className="bg-[#E0E2E9]/10 backdrop-blur-md p-6 rounded-2xl border border-white/10 flex flex-col justify-between hover:bg-[#E0E2E9]/15 transition-all"
              >
                <div>
                  <div className="w-full aspect-[4/3] rounded-xl overflow-hidden mb-5 bg-[#0A1F31] border border-white/10">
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
                  <div className="text-[11px] font-bold uppercase tracking-[0.08em] text-[#7ED6F7] mb-1.5">
                    {card.tag}
                  </div>
                  <h3 className="text-[18px] font-bold text-[#FFFFFF]">{card.title}</h3>
                  <p className="text-[13px] text-[#E0E2E9] mt-2 leading-relaxed">
                    {card.description}
                  </p>
                </div>

                <div className="pt-4 mt-5 border-t border-white/10 flex items-center justify-between">
                  <span className="text-xs font-semibold text-[#D7DAE1]">{card.footerMeta}</span>
                  <button
                    type="button"
                    onClick={() => handleOpenBotWithVariant(card.simVariant)}
                    className="text-xs font-bold text-[#7ED6F7] hover:text-[#FFFFFF] inline-flex items-center gap-1 transition-colors cursor-pointer whitespace-nowrap"
                  >
                    <span>Simular este modelo</span>
                    <ChevronRight className="w-4 h-4" />
                  </button>
                </div>
              </div>
            ))}
          </div>

          {/* Action Banner Interno (sem redirecionar ao WhatsApp) */}
          <div className="w-full bg-gradient-to-r from-[#E0E2E9]/12 via-[#E0E2E9]/18 to-[#E0E2E9]/12 backdrop-blur-xl p-8 lg:p-12 rounded-2xl border border-white/15 flex flex-col lg:flex-row items-center justify-between gap-8 shadow-2xl">
            <div className="flex flex-col gap-2 text-center lg:text-left max-w-xl">
              <div className="text-[11px] font-bold uppercase tracking-[0.08em] text-[#7ED6F7]">
                {config.actionBannerEyebrow}
              </div>
              <h3 className="text-2xl sm:text-[28px] font-bold text-[#FFFFFF] tracking-tight">
                {config.actionBannerTitle}
              </h3>
              <p className="text-[15px] text-[#E0E2E9] leading-relaxed">
                {config.actionBannerDesc}
              </p>
            </div>

            <div className="shrink-0 w-full lg:w-auto">
              <button
                type="button"
                onClick={() => scrollToSection(`bot-triagem-${config.slug}`)}
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 bg-[#00AEEF] hover:bg-[#0090D6] text-[#FFFFFF] font-semibold text-base px-8 py-4 rounded-xl shadow-[0_8px_30px_rgba(0,180,216,0.35)] transition-all text-center cursor-pointer whitespace-nowrap"
              >
                <Bot className="w-5 h-5" />
                <span>{config.actionBannerCta}</span>
              </button>
            </div>
          </div>

          <div className="flex flex-wrap items-center justify-center gap-6 sm:gap-10 text-center pt-10 text-xs font-semibold text-[#D7DAE1]">
            <span className="flex items-center gap-1.5">
              <MapPin className="w-4 h-4 text-[#00AEEF]" />
              {COMPANY_INFO.address.street} · Umuarama - PR (41 Cidades)
            </span>
            <span className="flex items-center gap-1.5">
              <Phone className="w-4 h-4 text-[#00AEEF]" />
              Atendimento Direto: Diego e Jonathan
            </span>
            <span className="flex items-center gap-1.5">
              <Clock className="w-4 h-4 text-[#00AEEF]" />
              Seg a Sex 08h às 18h · Sáb 08h às 12h
            </span>
          </div>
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
        className="py-16 lg:py-20 max-w-5xl mx-auto px-6 lg:px-8 space-y-8"
      >
        <div className="text-center max-w-2xl mx-auto">
          <span className="text-xs font-bold uppercase tracking-[0.08em] text-[#0090D6]">
            Tire suas Dúvidas Técnicas
          </span>
          <h2 className="text-2xl sm:text-3xl font-bold text-[#1B2F42] mt-1">
            Perguntas Frequentes sobre {config.shortName}
          </h2>
        </div>

        <div className="divide-y divide-[#C7CDD1]/50 border border-[#C7CDD1]/60 rounded-2xl bg-[#FFFFFF] overflow-hidden shadow-xs">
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
                  <h3 className="text-base font-bold text-[#1B2F42]">{faq.question}</h3>
                  <ChevronDown
                    className={`w-5 h-5 text-[#2B343B] shrink-0 transition-transform duration-150 ${
                      isOpen ? 'rotate-180 text-[#0090D6]' : ''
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
                      <p className="pt-3 text-sm text-[#2B343B] leading-relaxed">{faq.answer}</p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>
      </section>

      {/* 7. OUTRAS ESPECIALIDADES (DESTAQUE COMERCIAL PARA REVESTIMENTO EM ACM) */}
      <section className="py-14 bg-[#F1F4FB] border-t border-[#C7CDD1]/50">
        <div className="max-w-[1440px] mx-auto px-6 lg:px-8 space-y-6">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <div className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-[0.08em] text-[#0090D6]">
                <Layers className="w-3.5 h-3.5" />
                <span>Explore as 15 Especialidades Sob Medida</span>
              </div>
              <h2 className="text-2xl font-bold text-[#1B2F42] mt-1">
                Soluções Complementares da Vidraçaria Liderança
              </h2>
            </div>
            <button
              type="button"
              onClick={() => onNavigate('/test-home')}
              className="text-xs font-bold text-[#0090D6] hover:text-[#1B2F42] transition-colors cursor-pointer"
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
                  className={`text-left rounded-2xl overflow-hidden bg-white border transition-all hover:shadow-md cursor-pointer flex flex-col ${
                    isAcm ? 'border-[#00AEEF]/60 ring-1 ring-[#00AEEF]/25' : 'border-[#C7CDD1]/60'
                  }`}
                >
                  <div className="relative aspect-[16/10] w-full bg-[#1B2F42] overflow-hidden">
                    <img
                      src={itemMedia.imageUrl}
                      alt={itemMedia.alt}
                      loading="lazy"
                      className="w-full h-full object-cover"
                    />
                    <span className="absolute bottom-2 left-2 px-2 py-0.5 rounded bg-black/65 text-[10px] text-white/90">
                      {itemMedia.provenanceLabel}
                    </span>
                  </div>
                  <div className="p-4 flex-1 flex flex-col justify-between gap-2">
                    <div>
                      <div className="text-[11px] font-mono text-[#6D797E]">
                        {item.indexNumber}
                        {isAcm ? ' · Carro-Chefe Comercial' : ' · Especialidade VL'}
                      </div>
                      <div className="text-base font-bold text-[#1B2F42] mt-0.5">
                        {item.shortName}
                      </div>
                    </div>
                    <span className="text-xs font-bold text-[#0090D6] inline-flex items-center gap-1">
                      Explorar simulador <ArrowRight className="w-3.5 h-3.5" />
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
