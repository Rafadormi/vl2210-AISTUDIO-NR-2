import React, { useEffect, useRef, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  ArrowRight,
  ArrowDown,
  ChevronDown,
  ChevronUp,
  ShieldCheck,
  CheckCircle2,
  Ruler,
  Wrench,
  Sliders,
} from 'lucide-react';
import { getServiceBySlug } from '../../../domain/catalogData';
import { SPECIALTY_MEDIA_REGISTRY } from '../../../domain/specialtyMedia';
import { SPECIALTY_PAGE_CONFIGS, SpecialtyModelCard } from '../../../domain/specialtyConfigs';
import { applyPageSeo } from '../../../utils/seo';
import { useQuoteCart } from '../../../context/QuoteCartContext';
import { ModelTechnicalPreviewSvg } from '../../../components/ModelTechnicalPreviewSvg';
import { SpecialtyKinematicSimulator } from '../../../components/SpecialtyVisualizers';
import { TechnicalQuoteCart } from '../../../components/TechnicalQuoteCart';
import { useServiceScrollTrigger } from '../../../hooks/useMobileScrollTrigger';

interface PageProps {
  onNavigate: (route: string) => void;
}

const TRUST_STRIP_ITEMS = [
  { icon: ShieldCheck, label: 'Vidro Temperado NBR 14698' },
  { icon: CheckCircle2, label: 'Conformidade ABNT NBR 7199' },
  { icon: Ruler, label: 'Medição Técnica in loco' },
  { icon: Wrench, label: 'Ferragens de Precisão' },
];

const PROCESS_STEPS = [
  {
    number: '01',
    title: 'Conte sua ideia',
    description: 'Fale sobre o seu espaço, foto do vão e o que precisa.',
  },
  {
    number: '02',
    title: 'Defina os detalhes',
    description: 'Avaliamos as dimensões, a abertura ideal e os materiais.',
  },
  {
    number: '03',
    title: 'Solicite seu orçamento',
    description: 'Receba uma proposta detalhada após avaliação e medição técnica.',
  },
];

export const PortasDeVidroPage: React.FC<PageProps> = ({ onNavigate }) => {
  const service = getServiceBySlug('portas-de-vidro')!;
  const config = SPECIALTY_PAGE_CONFIGS['portas-de-vidro'];
  const media = SPECIALTY_MEDIA_REGISTRY['portas-de-vidro'];
  const { preselectServiceModel } = useQuoteCart();

  const [heroImgFailed, setHeroImgFailed] = useState(false);
  const [bannerImgFailed, setBannerImgFailed] = useState(false);
  const [failedCardImages, setFailedCardImages] = useState<Record<string, boolean>>({});
  const [expandedSpecId, setExpandedSpecId] = useState<string | null>(null);
  const [selectedModel, setSelectedModel] = useState<SpecialtyModelCard>(config.models[0]);
  const [simPercent, setSimPercent] = useState<number>(60);
  const pageRef = useRef<HTMLDivElement>(null);

  useServiceScrollTrigger(pageRef, []);

  useEffect(() => {
    applyPageSeo({
      title: service.seoTitle,
      description: service.seoDescription,
      path: `/servicos/${service.slug}`,
      serviceName: service.shortName,
      faqs: service.faqs,
    });
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, [service]);

  const scrollToSection = (id: string) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  const resolveCatalogModelLabel = (model: SpecialtyModelCard): string => {
    const codePrefix = model.code ? `${model.code} · ` : '';
    const exactMatch = service.models.find((m) => m.startsWith(codePrefix));
    return exactMatch || `${codePrefix}${model.title}`;
  };

  const handleSelectForQuote = (model: SpecialtyModelCard) => {
    setSelectedModel(model);
    preselectServiceModel('portas-de-vidro', resolveCatalogModelLabel(model));
    scrollToSection('orcador-portas');
  };

  return (
    <motion.div
      ref={pageRef}
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.22 }}
      className="bg-[#FFFFFF] text-[#343D46] font-sans antialiased"
    >
      {/* A. BREADCRUMB SUPERIOR */}
      <div className="bg-[#F5F8FA] border-b border-[#ADB8C2]/30">
        <div className="max-w-6xl mx-auto px-4 py-2.5 flex flex-wrap items-center justify-between gap-2 text-xs text-[#343D46]">
          <nav aria-label="Breadcrumb" className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={() => onNavigate('/inicio')}
              className="hover:text-[#123B60] transition-colors cursor-pointer"
            >
              Início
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
            <span className="font-semibold text-[#123B60]" aria-current="page">
              Portas de Vidro
            </span>
          </nav>

          <button
            type="button"
            onClick={() => handleSelectForQuote(selectedModel)}
            className="hidden sm:inline-flex items-center gap-1.5 font-medium text-[#123B60] hover:text-[#45B8E8] transition-colors cursor-pointer whitespace-nowrap"
          >
            <Sliders className="w-3.5 h-3.5 text-[#45B8E8]" />
            <span>Simulador &amp; Orçamento</span>
          </button>
        </div>
      </div>

      {/* B. CABEÇALHO HERO PANORÂMICO (16:9 RESPONSIVO) */}
      <section className="relative bg-[#123B60] text-[#FFFFFF] overflow-hidden min-h-[460px] md:min-h-[520px] flex items-center">
        <div className="absolute inset-0 z-0">
          {!heroImgFailed ? (
            <img
              src="/assets/images/heroes/hero_portas_vidro.jpg"
              alt={media.alt}
              referrerPolicy="no-referrer"
              onError={() => setHeroImgFailed(true)}
              className="w-full h-full object-cover object-[72%_center] md:object-right"
            />
          ) : (
            <div className="w-full h-full opacity-35 flex items-center justify-end pr-6 sm:pr-12">
              <div className="w-full max-w-2xl aspect-video">
                <SpecialtyKinematicSimulator
                  family="porta"
                  variant="correr-4folhas"
                  finishId="incolor"
                  secondaryId="preto"
                  controlPercent={58}
                  compact
                />
              </div>
            </div>
          )}

          {/* Scrim Direcional Navy #123B60 (Mobile Vertical / Desktop Lateral) */}
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-[linear-gradient(180deg,rgba(18,59,96,0.90)_0%,rgba(18,59,96,0.76)_55%,rgba(18,59,96,0.94)_100%)] md:bg-[linear-gradient(90deg,rgba(18,59,96,0.96)_0%,rgba(18,59,96,0.74)_45%,rgba(18,59,96,0.15)_100%)]"
          />
        </div>

        <div className="relative z-10 max-w-6xl mx-auto px-4 py-14 md:py-16 w-full">
          <div className="max-w-xl space-y-5">
            <p className="text-[11px] sm:text-xs font-semibold uppercase tracking-[0.14em] text-[#45B8E8]">
              ESPECIALIDADE 06 · UMUARAMA E REGIÃO
            </p>

            <h1 className="font-manrope text-3xl sm:text-5xl font-bold leading-[1.1] tracking-[-0.02em] text-[#FFFFFF]">
              Portas de Vidro Sob Medida
            </h1>

            <p className="text-base sm:text-lg text-[#F5F8FA]/90 leading-relaxed max-w-lg">
              15 sistemas de abertura sob medida em vidro temperado e esquadrias de alumínio para
              integrar ambientes residenciais e comerciais.
            </p>

            <div className="pt-2 flex flex-wrap items-center gap-3.5">
              <button
                type="button"
                onClick={() => handleSelectForQuote(selectedModel)}
                className="inline-flex items-center justify-center gap-2 px-6 py-3 bg-[#45B8E8] hover:bg-[#35a7d8] text-[#123B60] font-semibold text-sm rounded-lg transition-colors shadow-sm cursor-pointer whitespace-nowrap"
              >
                <span>Simular projeto</span>
                <ArrowRight className="w-4 h-4" />
              </button>

              <button
                type="button"
                onClick={() => scrollToSection('modelos-portas')}
                className="inline-flex items-center justify-center gap-2 px-6 py-3 border border-white/50 bg-[#123B60]/40 hover:bg-white/10 text-[#FFFFFF] font-medium text-sm rounded-lg transition-colors cursor-pointer whitespace-nowrap"
              >
                <span>Ver modelos</span>
                <ArrowDown className="w-4 h-4 text-[#45B8E8]" />
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* C. FAIXA TÉCNICA DE CONFIANÇA */}
      <div className="bg-[#1B4970] border-t border-white/10 text-white/90">
        <div className="max-w-6xl mx-auto px-4 py-3.5">
          <ul className="grid grid-cols-2 lg:flex lg:flex-wrap lg:items-center lg:justify-between gap-x-6 gap-y-2.5 text-xs sm:text-sm">
            {TRUST_STRIP_ITEMS.map((item, idx) => {
              const Icon = item.icon;
              return (
                <li key={item.label} className="flex items-center gap-2">
                  <Icon className="w-4 h-4 text-[#45B8E8] shrink-0" aria-hidden="true" />
                  <span className="font-medium text-white/95">{item.label}</span>
                  {idx < TRUST_STRIP_ITEMS.length - 1 && (
                    <span
                      aria-hidden="true"
                      className="hidden lg:inline-block ml-6 text-[#ADB8C2]/50 select-none"
                    >
                      ·
                    </span>
                  )}
                </li>
              );
            })}
          </ul>
        </div>
      </div>

      {/* D. SEÇÃO PRINCIPAL — 15 CARDS EMPILHADOS HORIZONTAIS (06.01 A 06.15) */}
      <section
        id="modelos-portas"
        data-st-section
        className="bg-[#F5F8FA] py-14 scroll-mt-16"
      >
        <div className="max-w-6xl mx-auto px-4">
          <div className="text-center max-w-2xl mx-auto mb-10 space-y-2">
            <h2 className="font-manrope text-2xl sm:text-3xl lg:text-[34px] font-bold text-[#123B60] tracking-[-0.02em]">
              Sistemas de Abertura e Modelos de Portas
            </h2>
            <p className="text-sm sm:text-base text-[#343D46]">
              Soluções de engenharia sob medida em vidro temperado e esquadrias de alumínio.
            </p>
          </div>

          <div data-st-group className="flex flex-col gap-5">
            {config.models.map((card) => {
              const isExpanded = expandedSpecId === card.id;
              const imgFailed = Boolean(failedCardImages[card.id]);
              const modelCode = card.code || '06.01';

              return (
                <article
                  key={card.id}
                  data-st-card
                  className="bg-white border border-[#ADB8C2]/40 rounded-xl overflow-hidden hover:shadow-md hover:border-[#45B8E8]/60 transition-all duration-200"
                >
                  <div className="flex flex-col md:flex-row">
                    {/* Lado Esquerdo (md:w-[38%]): Foto 4:3 sem margens nem selo; fallback automático para ModelTechnicalPreviewSvg */}
                    <div className="md:w-[38%] shrink-0 aspect-[4/3] w-full bg-[#F5F8FA] overflow-hidden border-b md:border-b-0 md:border-r border-[#ADB8C2]/30">
                      {!imgFailed && card.imageUrl ? (
                        <img
                          src={card.imageUrl}
                          alt={card.imageAlt || card.title}
                          loading="lazy"
                          referrerPolicy="no-referrer"
                          onError={() =>
                            setFailedCardImages((prev) => ({ ...prev, [card.id]: true }))
                          }
                          className="w-full h-full object-cover block"
                        />
                      ) : (
                        <ModelTechnicalPreviewSvg
                          modelCode={modelCode}
                          title={card.title}
                          className="w-full h-full object-cover"
                        />
                      )}
                    </div>

                    {/* Lado Direito (md:w-[62%] p-6) */}
                    <div className="md:w-[62%] p-6 flex flex-col justify-between gap-4">
                      <div className="space-y-3">
                        <span className="inline-block bg-[#F5F8FA] border border-[#ADB8C2]/40 text-[#123B60] text-xs font-medium px-3 py-1 rounded-full w-fit tabular-nums">
                          {card.kicker}
                        </span>

                        <h3 className="font-manrope text-xl font-bold text-[#123B60] leading-snug">
                          {card.title}
                        </h3>

                        <div className="text-sm text-[#343D46] space-y-2 leading-relaxed">
                          {card.technicalDescription && (
                            <p className="font-medium text-[#343D46]">
                              {card.technicalDescription}
                            </p>
                          )}
                          <p className="text-[#343D46]/90">{card.description}</p>
                        </div>
                      </div>

                      <div className="flex flex-wrap items-center gap-3 pt-2">
                        <button
                          type="button"
                          onClick={() => handleSelectForQuote(card)}
                          className="bg-[#45B8E8] hover:bg-[#35a7d8] text-[#123B60] font-semibold px-4 py-2 rounded-lg text-sm transition-colors cursor-pointer whitespace-nowrap"
                        >
                          Simular e Orçar*
                        </button>

                        <button
                          type="button"
                          onClick={() => setExpandedSpecId(isExpanded ? null : card.id)}
                          aria-expanded={isExpanded}
                          className="inline-flex items-center gap-1.5 border border-[#ADB8C2] text-[#123B60] hover:bg-[#F5F8FA] font-medium px-4 py-2 rounded-lg text-sm transition-colors cursor-pointer whitespace-nowrap"
                        >
                          <span>Especificações técnicas</span>
                          {isExpanded ? (
                            <ChevronUp className="w-4 h-4 text-[#123B60]" />
                          ) : (
                            <ChevronDown className="w-4 h-4 text-[#123B60]" />
                          )}
                        </button>
                      </div>
                    </div>
                  </div>

                  {/* Painel Expansível de Especificações Técnicas e Restrições de Vão */}
                  <AnimatePresence initial={false}>
                    {isExpanded && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.22 }}
                        className="overflow-hidden border-t border-[#ADB8C2]/35 bg-[#F5F8FA]"
                      >
                        <div className="p-6 grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
                          <dl className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-3.5 text-xs sm:text-sm">
                            <div>
                              <dt className="font-semibold text-[#123B60] text-[11px] uppercase tracking-wider">
                                Normas e Referência ABNT
                              </dt>
                              <dd className="text-[#343D46] mt-0.5 leading-relaxed">
                                {card.abntRef || 'ABNT NBR 7199 & NBR 14698'}
                              </dd>
                            </div>
                            <div>
                              <dt className="font-semibold text-[#123B60] text-[11px] uppercase tracking-wider">
                                Vidro Recomendado
                              </dt>
                              <dd className="text-[#343D46] mt-0.5 leading-relaxed">
                                {card.glassSpec || 'Vidro temperado 8 mm / 10 mm'}
                              </dd>
                            </div>
                            <div>
                              <dt className="font-semibold text-[#123B60] text-[11px] uppercase tracking-wider">
                                Ferragens e Perfis
                              </dt>
                              <dd className="text-[#343D46] mt-0.5 leading-relaxed">
                                {card.hardwareSpec ||
                                  'Esquadrias de alumínio sob medida conforme projeto'}
                              </dd>
                            </div>
                            <div>
                              <dt className="font-semibold text-[#123B60] text-[11px] uppercase tracking-wider">
                                Resumo Técnico
                              </dt>
                              <dd className="text-[#343D46] mt-0.5 leading-relaxed">{card.specs}</dd>
                            </div>
                            {card.restrictions && (
                              <div className="sm:col-span-2 pt-2 border-t border-[#ADB8C2]/35">
                                <dt className="font-semibold text-[#123B60] text-[11px] uppercase tracking-wider">
                                  Restrições de Vão e Observações Técnicas
                                </dt>
                                <dd className="text-[#343D46] mt-0.5 leading-relaxed">
                                  {card.restrictions}
                                </dd>
                              </div>
                            )}
                          </dl>

                          <div className="lg:col-span-5 rounded-xl overflow-hidden border border-[#ADB8C2]/45 bg-[#123B60] aspect-[16/10]">
                            <SpecialtyKinematicSimulator
                              family="porta"
                              variant={card.simVariant}
                              finishId="incolor"
                              secondaryId="preto"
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
        </div>
      </section>

      {/* SIMULADOR DE ABERTURA ATIVO + ORÇADOR INTELIGENTE (INTEGRADO AO QuoteCartContext) */}
      <div className="bg-[#FFFFFF] border-t border-[#ADB8C2]/35">
        <div className="max-w-6xl mx-auto px-4 pt-12 pb-6">
          <div className="bg-[#F5F8FA] border border-[#ADB8C2]/40 rounded-xl p-5 sm:p-6 grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
            <div className="lg:col-span-5 space-y-3">
              <p className="text-xs font-semibold uppercase tracking-wider text-[#123B60]">
                Simulador Interativo · Modelo Selecionado
              </p>
              <h3 className="font-manrope text-lg sm:text-xl font-bold text-[#123B60]">
                {selectedModel.code} · {selectedModel.title}
              </h3>
              <p className="text-xs sm:text-sm text-[#343D46] leading-relaxed">
                {selectedModel.technicalDescription || selectedModel.description}
              </p>
              <div className="pt-1 space-y-1.5">
                <div className="flex items-center justify-between text-xs font-semibold text-[#123B60]">
                  <span>Testar movimento de abertura</span>
                  <span className="font-mono tabular-nums">{simPercent}%</span>
                </div>
                <input
                  type="range"
                  min={0}
                  max={100}
                  value={simPercent}
                  onChange={(e) => setSimPercent(Number(e.target.value))}
                  aria-label="Controlar percentual de abertura da porta"
                  className="w-full accent-[#123B60] cursor-pointer"
                />
              </div>
            </div>
            <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="rounded-xl overflow-hidden border border-[#ADB8C2]/40 bg-white aspect-[4/3]">
                <ModelTechnicalPreviewSvg
                  modelCode={selectedModel.code || '06.01'}
                  title={selectedModel.title}
                />
              </div>
              <div className="rounded-xl overflow-hidden border border-[#ADB8C2]/40 bg-[#123B60] aspect-[4/3]">
                <SpecialtyKinematicSimulator
                  family="porta"
                  variant={selectedModel.simVariant}
                  finishId="incolor"
                  secondaryId="preto"
                  controlPercent={simPercent}
                  compact
                />
              </div>
            </div>
          </div>
        </div>
      </div>

      <TechnicalQuoteCart defaultServiceSlug="portas-de-vidro" sectionId="orcador-portas" />

      {/* E. FLUXO DE ATENDIMENTO EM 3 ETAPAS (FUNDO BRANCO #FFFFFF) */}
      <section className="bg-[#FFFFFF] py-16">
        <div className="max-w-6xl mx-auto px-4">
          <div className="space-y-1.5">
            <p className="text-[11px] font-semibold uppercase tracking-[0.12em] text-[#64748B]">
              SEÇÃO PROCESSO / FLUXO DE ATENDIMENTO
            </p>
            <h2 className="font-manrope text-2xl sm:text-3xl font-bold text-[#123B60] tracking-[-0.02em]">
              Seu projeto começa com uma conversa.
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-10">
            {PROCESS_STEPS.map((step) => (
              <div key={step.number} className="flex items-start gap-4">
                <span className="w-9 h-9 rounded-full bg-[#F5F8FA] border border-[#ADB8C2]/40 text-[#123B60] text-xs font-bold flex items-center justify-center shrink-0 tabular-nums">
                  {step.number}
                </span>
                <div className="space-y-1">
                  <h3 className="font-manrope text-base font-bold text-[#123B60]">{step.title}</h3>
                  <p className="text-sm text-[#343D46] leading-relaxed">{step.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* F. BANNER CTA DE FECHAMENTO (CARD ARREDONDADO rounded-2xl) */}
      <section className="bg-[#FFFFFF] pb-6 px-4">
        <div className="max-w-6xl mx-auto rounded-2xl overflow-hidden relative bg-[#123B60] text-[#FFFFFF] shadow-lg">
          <div className="absolute inset-0 z-0">
            {!bannerImgFailed && (
              <img
                src="/assets/images/heroes/hero_portas_vidro.jpg"
                alt=""
                aria-hidden="true"
                referrerPolicy="no-referrer"
                onError={() => setBannerImgFailed(true)}
                className="w-full h-full object-cover object-right opacity-60"
              />
            )}
            <div
              aria-hidden="true"
              className="absolute inset-0 bg-[linear-gradient(180deg,rgba(18,59,96,0.95)_0%,rgba(18,59,96,0.88)_100%)] md:bg-[linear-gradient(90deg,rgba(18,59,96,0.98)_0%,rgba(18,59,96,0.92)_48%,rgba(18,59,96,0.20)_100%)]"
            />
          </div>

          <div className="relative z-10 px-6 sm:px-10 md:px-12 py-10 sm:py-12">
            <div className="max-w-lg space-y-4">
              <h2 className="font-manrope text-2xl sm:text-3xl font-bold text-[#FFFFFF] leading-tight">
                Vamos transformar seu espaço com portas de vidro?
              </h2>
              <p className="text-sm sm:text-base text-[#F5F8FA]/85 leading-relaxed">
                Projetos sob medida com a qualidade e confiança da Vidraçaria Liderança.
              </p>
              <div className="pt-1">
                <button
                  type="button"
                  onClick={() => handleSelectForQuote(selectedModel)}
                  className="inline-flex items-center gap-2 px-6 py-3 bg-[#45B8E8] hover:bg-[#35a7d8] text-[#123B60] font-semibold text-sm rounded-lg transition-colors shadow-sm cursor-pointer whitespace-nowrap"
                >
                  <span>Conversar sobre meu projeto</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* G. RODAPÉ DE NOTAS TÉCNICAS DISCRETAS (FOOTNOTE COMERCIAL * E **) */}
      <div className="bg-[#FFFFFF] pb-12 px-4">
        <div
          role="note"
          aria-label="Notas técnicas e comerciais"
          className="text-[11px] leading-relaxed text-[#64748B] border-t border-[#ADB8C2]/30 pt-4 mt-6 max-w-6xl mx-auto space-y-1.5"
        >
          <p>
            * Nota Técnica · Diretriz VL (ABNT NBR 7199 &amp; NBR 14698): Medidas, furações,
            espessuras e ferragens são definidas na avaliação técnica. Todo pedido só é efetivado
            após medição presencial in loco. Instalações executadas em conformidade com as normas
            ABNT NBR 7199, NBR 14698 e NBR 14207. A Vidraçaria Liderança atua exclusivamente na
            venda e instalação sob medida, não se responsabilizando por projetos estruturais ou de
            engenharia, que devem contar com responsável técnico (ART/RRT) próprio.
          </p>
          <p>** As imagens representam modelos de referência para instalações sob medida.</p>
        </div>
      </div>
    </motion.div>
  );
};

export default PortasDeVidroPage;
