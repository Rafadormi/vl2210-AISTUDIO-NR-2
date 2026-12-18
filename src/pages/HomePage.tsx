import React, { useEffect, useMemo, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  ArrowRight,
  MapPin,
  Phone,
  Instagram,
  Play,
  Search,
  X,
  Camera,
} from 'lucide-react';
import { COMPANY_INFO } from '../domain/companyData';
import { SERVICES_CATALOG } from '../domain/catalogData';
import {
  HOME_HERO_MEDIA,
  SPECIALTY_MEDIA_REGISTRY,
  EDITORIAL_FEATURED_ORDER,
} from '../domain/specialtyMedia';
import { ServiceSlug } from '../domain/types';
import { applyPageSeo } from '../utils/seo';
import { ArchitecturalIllustration } from '../components/ArchitecturalIllustration';
import { OpeningEffectsShowcase } from '../components/OpeningEffectsShowcase';
import { TechnicalQuoteCart } from '../components/TechnicalQuoteCart';
import { TechnicalDirectiveNotice } from '../components/TechnicalDirectiveNotice';

interface HomePageProps {
  onNavigate: (route: string) => void;
  onSelectServiceForQuote: (slug: ServiceSlug) => void;
}

export const HomePage: React.FC<HomePageProps> = ({
  onNavigate,
  onSelectServiceForQuote,
}) => {
  const [selectedCategoryFilter, setSelectedCategoryFilter] = useState<
    'todas' | 'residencial' | 'comercial' | 'estrutural'
  >('todas');
  const [searchQuery, setSearchQuery] = useState('');
  const [interactivePreviewMap, setInteractivePreviewMap] = useState<
    Record<string, boolean>
  >({});
  const [failedImages, setFailedImages] = useState<Record<string, boolean>>({});
  const [heroImgFailed, setHeroImgFailed] = useState(false);
  const [heroDoorsOpened, setHeroDoorsOpened] = useState(false);

  useEffect(() => {
    if (!window.location.hash) {
      window.scrollTo({ top: 0, left: 0, behavior: 'auto' });
    }
    applyPageSeo({
      title: 'Vidraçaria Liderança | Vidros e Esquadrias Sob Medida em Umuarama - PR',
      description:
        'Box, espelhos, fachadas, portas, janelas e esquadrias de alumínio com acabamento profissional para residências e empresas em Umuarama e região. Atuando desde 2018.',
      path: '/',
    });
    const timer = setTimeout(() => setHeroDoorsOpened(true), 180);
    return () => clearTimeout(timer);
  }, []);

  const replayHeroOpeningEffect = () => {
    setHeroDoorsOpened(false);
    setTimeout(() => setHeroDoorsOpened(true), 650);
  };

  const scrollToServices = () => {
    const el = document.getElementById('catalogo-servicos');
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  const scrollToOrcador = () => {
    const el = document.getElementById('orcador-tecnico');
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  const matchesCategory = (
    slug: ServiceSlug,
    category: 'todas' | 'residencial' | 'comercial' | 'estrutural'
  ) => {
    if (category === 'todas') return true;
    if (category === 'residencial') {
      return [
        'box-para-banheiro',
        'espelhos-sob-medida',
        'fechamento-de-sacada',
        'janelas-e-troca-de-vidro',
        'esquadrias-de-aluminio',
        'muro-de-vidro',
      ].includes(slug);
    }
    if (category === 'comercial') {
      return [
        'revestimento-acm',
        'fachadas-de-vidro',
        'vitrines-comerciais',
        'divisorias-de-vidro',
        'portas-de-vidro',
        'vidro-temperado',
      ].includes(slug);
    }
    return [
      'revestimento-acm',
      'muro-de-vidro',
      'guarda-corpo-de-vidro',
      'cobertura-de-vidro',
      'fachadas-de-vidro',
      'manutencao-de-vidros',
    ].includes(slug);
  };

  const orderedCatalog = useMemo(() => {
    const orderMap = new Map<ServiceSlug, number>(
      EDITORIAL_FEATURED_ORDER.map((slug, idx) => [slug, idx])
    );
    return [...SERVICES_CATALOG].sort(
      (a, b) => (orderMap.get(a.slug) ?? 99) - (orderMap.get(b.slug) ?? 99)
    );
  }, []);

  const categoryTabs = useMemo(
    () =>
      (
        [
          { id: 'todas', label: 'Todas' },
          { id: 'residencial', label: 'Para Casa' },
          { id: 'comercial', label: 'Empresas & ACM' },
          { id: 'estrutural', label: 'Estrutural & Fachadas' },
        ] as const
      ).map((tab) => ({
        ...tab,
        count: orderedCatalog.filter((s) => matchesCategory(s.slug, tab.id)).length,
      })),
    [orderedCatalog]
  );

  const filteredServices = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return orderedCatalog.filter((service) => {
      if (!matchesCategory(service.slug, selectedCategoryFilter)) return false;
      if (!q) return true;
      return (
        service.shortName.toLowerCase().includes(q) ||
        service.heroSubtitle.toLowerCase().includes(q) ||
        service.models.some((m) => m.toLowerCase().includes(q)) ||
        service.indexNumber.includes(q)
      );
    });
  }, [orderedCatalog, selectedCategoryFilter, searchQuery]);

  const toggleCardPreviewMode = (slug: ServiceSlug) => {
    setInteractivePreviewMap((prev) => ({ ...prev, [slug]: !prev[slug] }));
  };

  const portfolioShowcases = [
    {
      title: 'Fachada Residencial & Esquadrias Sob Medida',
      location: 'Condomínio em Umuarama - PR',
      specs: 'Vidro de Controle Solar · Perfis Pretos · Ampla Luminosidade',
      slug: 'fachadas-de-vidro' as ServiceSlug,
      sceneType: 'fachadas' as const,
    },
    {
      title: 'Envidraçamento de Sacada Panorâmica (Cortina de Vidro)',
      location: 'Edifício na Zona V, Umuarama - PR',
      specs: 'Abertura Total no Canto · Proteção contra Vento e Chuva',
      slug: 'fechamento-de-sacada' as ServiceSlug,
      sceneType: 'sacada' as const,
    },
    {
      title: 'Guarda-Corpo Embutido em Escada e Mezanino',
      location: 'Residência de Alto Padrão — Umuarama',
      specs: 'Vidro Laminado de Segurança · Visual Limpo e Sofisticado',
      slug: 'guarda-corpo-de-vidro' as ServiceSlug,
      sceneType: 'guarda-corpo' as const,
    },
    {
      title: 'Box Elegance com Roldanas Aparentes & Espelho LED',
      location: 'Suíte Master — Umuarama',
      specs: 'Deslizamento Suave · Iluminação LED Quente Sob Medida',
      slug: 'box-para-banheiro' as ServiceSlug,
      sceneType: 'box-banheiro' as const,
    },
  ];

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.35 }}
      className="bg-[#FFFFFF]"
    >
      {/* SEÇÃO HERO PANORÂMICA 16:9 COM EFEITO DE ABERTURA DE PORTAS DE VIDRO */}
      <section className="relative bg-[#123B60] text-[#FFFFFF] overflow-hidden min-h-[460px] md:min-h-[520px] flex items-center border-t-2 border-[#45B8E8]">
        {/* Portas de Vidro Deslizantes que se Abrem na Entrada do Site */}
        <div
          aria-hidden="true"
          className={`pointer-events-none absolute inset-y-0 left-0 w-1/2 z-30 bg-gradient-to-r from-[#123B60] via-[#123B60]/90 to-[#45B8E8]/25 border-r-2 border-white/40 backdrop-blur-md flex items-center justify-end pr-6 transition-transform duration-1000 ease-out ${
            heroDoorsOpened ? '-translate-x-full' : 'translate-x-0'
          }`}
        >
          <div className="w-2.5 h-28 rounded-full bg-white/60" />
        </div>
        <div
          aria-hidden="true"
          className={`pointer-events-none absolute inset-y-0 right-0 w-1/2 z-30 bg-gradient-to-l from-[#123B60] via-[#123B60]/90 to-[#45B8E8]/25 border-l-2 border-white/40 backdrop-blur-md flex items-center justify-start pl-6 transition-transform duration-1000 ease-out ${
            heroDoorsOpened ? 'translate-x-full' : 'translate-x-0'
          }`}
        >
          <div className="w-2.5 h-28 rounded-full bg-white/60" />
        </div>

        {/* Background Fotográfico 16:9 Regional (Enquadramento focado à direita + Scrim Navy responsivo à esquerda) */}
        <div className="absolute inset-0 z-0">
          {!heroImgFailed ? (
            <img
              src={HOME_HERO_MEDIA.imageUrl}
              alt={HOME_HERO_MEDIA.alt}
              referrerPolicy="no-referrer"
              onError={() => setHeroImgFailed(true)}
              className="w-full h-full object-cover object-[72%_center] md:object-right opacity-90"
            />
          ) : (
            <div className="w-full h-full opacity-35 flex items-center justify-end pr-8">
              <div className="w-full max-w-2xl aspect-[16/9]">
                <ArchitecturalIllustration
                  sceneType="fachadas"
                  alt={HOME_HERO_MEDIA.alt}
                  interactiveOpening={false}
                />
              </div>
            </div>
          )}
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-[linear-gradient(180deg,rgba(18,59,96,0.90)_0%,rgba(18,59,96,0.75)_55%,rgba(18,59,96,0.94)_100%)] md:bg-[linear-gradient(90deg,rgba(18,59,96,0.96)_0%,rgba(18,59,96,0.72)_45%,rgba(18,59,96,0.15)_100%)]"
          />
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 md:py-16 w-full">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.15, ease: [0.16, 1, 0.3, 1] }}
            className="max-w-2xl space-y-5"
          >
            <div className="flex flex-wrap items-center gap-3 text-xs sm:text-sm font-semibold text-[#ADB8C2]">
              <span className="text-[#45B8E8] uppercase tracking-wider">
                Alto Padrão em Umuarama-PR
              </span>
              <span aria-hidden="true">·</span>
              <span>{COMPANY_INFO.historyMetric}</span>
              <span aria-hidden="true">·</span>
              <button
                type="button"
                onClick={replayHeroOpeningEffect}
                className="inline-flex items-center gap-1 text-[#ADB8C2] hover:text-white underline underline-offset-4 cursor-pointer"
              >
                <Play className="w-3 h-3 text-[#45B8E8]" />
                <span>Ver Efeito de Abertura</span>
              </button>
            </div>

            <h1 className="text-[clamp(2.125rem,4vw,3.5rem)] font-extrabold tracking-tight leading-[1.08] text-[#FFFFFF] text-balance">
              Vidros e esquadrias{' '}
              <span className="text-[#45B8E8]">sob medida em Umuarama</span>
            </h1>

            <p className="text-base sm:text-lg lg:text-xl text-[#F5F8FA]/90 leading-relaxed max-w-2xl">
              Revestimento em ACM, box, espelhos, fachadas, muros de vidro e esquadrias com acabamento profissional para residências e empresas.
            </p>

            <div className="pt-1 flex flex-wrap items-center gap-4">
              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                type="button"
                onClick={scrollToOrcador}
                className="px-7 py-4 bg-[#45B8E8] hover:bg-[#F5F8FA] text-[#123B60] font-bold text-sm sm:text-base rounded-sm transition-colors inline-flex items-center gap-2 whitespace-nowrap cursor-pointer shadow-lg"
              >
                <span>Solicitar orçamento*</span>
                <ArrowRight className="w-4 h-4" />
              </motion.button>

              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                type="button"
                onClick={scrollToServices}
                className="px-7 py-4 border border-[#45B8E8]/60 bg-[#123B60]/60 hover:bg-[#45B8E8]/15 text-[#FFFFFF] font-semibold text-sm sm:text-base rounded-sm transition-colors whitespace-nowrap cursor-pointer"
              >
                Conhecer serviços
              </motion.button>
            </div>

            <div className="pt-2 flex flex-wrap items-center justify-between gap-2 text-xs text-[#ADB8C2]/85">
              <span>
                {COMPANY_INFO.address.full} · WhatsApp {COMPANY_INFO.whatsapp.displayPhone}
              </span>
              <span className="text-[11px] text-[#ADB8C2]/75">
                {HOME_HERO_MEDIA.illustrativeCaption}
              </span>
            </div>
          </motion.div>
        </div>
      </section>

      {/* FAIXA DE DIFERENCIAIS AMIGÁVEL (Navy Liderança #123B60) */}
      <section className="bg-[#123B60] text-[#FFFFFF] border-y border-[#ADB8C2]/20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-7">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 divide-y sm:divide-y-0 sm:divide-x divide-white/15">
            <div className="pt-3 sm:pt-0 sm:px-4 first:pl-0 first:pt-0">
              <p className="text-xs text-[#45B8E8]">Experiência Local</p>
              <p className="text-base font-bold text-white mt-0.5">
                {COMPANY_INFO.historyMetric}
              </p>
              <p className="text-xs text-[#ADB8C2] mt-0.5">
                Sede própria na Zona V em Umuarama - PR
              </p>
            </div>

            <div className="pt-3 sm:pt-0 sm:px-4">
              <p className="text-xs text-[#45B8E8]">Medição no Local</p>
              <p className="text-base font-bold text-white mt-0.5">
                {COMPANY_INFO.regionServed}
              </p>
              <p className="text-xs text-[#ADB8C2] mt-0.5">
                Projetos residenciais, comerciais e corporativos
              </p>
            </div>

            <div className="pt-3 sm:pt-0 sm:px-4">
              <p className="text-xs text-[#45B8E8]">Qualidade e Rigor</p>
              <p className="text-base font-bold text-white mt-0.5">
                Padrão VL de Segurança
              </p>
              <p className="text-xs text-[#ADB8C2] mt-0.5">
                Materiais certificados e instalação cuidadosa
              </p>
            </div>

            <div className="pt-3 sm:pt-0 sm:px-4">
              <p className="text-xs text-[#45B8E8]">Atendimento Direto</p>
              <p className="text-base font-bold text-white mt-0.5">
                WhatsApp {COMPANY_INFO.whatsapp.displayPhone}
              </p>
              <p className="text-xs text-[#ADB8C2] mt-0.5">
                Orçamento rápido com número de protocolo
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CATÁLOGO DAS 15 ESPECIALIDADES COM SELEÇÃO ARQUITETÔNICA E PRÉVIA INTERATIVA */}
      <section
        id="catalogo-servicos"
        className="py-16 sm:py-24 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 scroll-mt-16"
      >
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.45 }}
          className="flex flex-col gap-6 pb-8 mb-10 border-b border-[#ADB8C2]/50"
        >
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4">
            <div className="max-w-2xl">
              <p className="text-xs font-semibold tracking-wide text-[#343D46]">
                Catálogo Técnico · 15 Especialidades Sob Medida
              </p>
              <h2 className="text-3xl sm:text-4xl font-extrabold text-[#123B60] tracking-tight mt-1 text-balance">
                Soluções em Vidros, ACM e Esquadrias
              </h2>
            </div>

            <div className="flex flex-wrap items-center gap-3 text-xs sm:text-sm text-[#343D46]">
              <span className="tabular-nums font-medium">
                Exibindo <strong className="text-[#123B60]">{filteredServices.length}</strong> de{' '}
                {orderedCatalog.length} especialidades
              </span>
              {(selectedCategoryFilter !== 'todas' || searchQuery.trim() !== '') && (
                <>
                  <span aria-hidden="true" className="text-[#ADB8C2]">
                    ·
                  </span>
                  <button
                    type="button"
                    onClick={() => {
                      setSelectedCategoryFilter('todas');
                      setSearchQuery('');
                    }}
                    className="font-semibold text-[#123B60] hover:text-[#45B8E8] underline underline-offset-4 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                  >
                    Limpar filtros
                  </button>
                </>
              )}
            </div>
          </div>

          {/* Barra de Seleção Segmentada + Filtro Rápido */}
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-3 p-2 bg-[#F5F8FA] border border-[#ADB8C2]/80 rounded-sm">
            <div
              role="group"
              aria-label="Filtrar especialidades por ambiente"
              className="flex flex-wrap items-center gap-1.5"
            >
              {categoryTabs.map((tab) => {
                const isActive = selectedCategoryFilter === tab.id;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    aria-pressed={isActive}
                    onClick={() => setSelectedCategoryFilter(tab.id)}
                    className={`relative px-4 py-2.5 text-xs sm:text-sm font-semibold rounded-xs transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#45B8E8] ${
                      isActive
                        ? 'text-white'
                        : 'text-[#343D46] hover:text-[#123B60] hover:bg-white/80'
                    }`}
                  >
                    {isActive && (
                      <motion.span
                        layoutId="catalogActiveFilterBg"
                        transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
                        className="absolute inset-0 bg-[#123B60] rounded-xs border-b-2 border-[#45B8E8]"
                        aria-hidden="true"
                      />
                    )}
                    <span className="relative z-10 inline-flex items-center gap-2">
                      <span>{tab.label}</span>
                      <span
                        className={`tabular-nums text-[11px] font-bold ${
                          isActive ? 'text-[#45B8E8]' : 'text-[#343D46]/70'
                        }`}
                      >
                        {tab.count}
                      </span>
                    </span>
                  </button>
                );
              })}
            </div>

            <div className="relative w-full lg:w-80 shrink-0">
              <Search
                className="w-4 h-4 text-[#343D46]/70 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
                aria-hidden="true"
              />
              <input
                type="search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Buscar por modelo, ACM, box, sacada..."
                aria-label="Buscar especialidade ou modelo"
                className="w-full pl-10 pr-9 py-2.5 text-xs sm:text-sm bg-white text-[#123B60] placeholder:text-[#343D46]/60 border border-[#ADB8C2] rounded-xs focus:outline-none focus:border-[#45B8E8] focus:ring-1 focus:ring-[#45B8E8] transition-colors"
              />
              {searchQuery && (
                <button
                  type="button"
                  onClick={() => setSearchQuery('')}
                  aria-label="Limpar busca"
                  className="absolute right-2.5 top-1/2 -translate-y-1/2 p-1 text-[#343D46] hover:text-[#123B60] cursor-pointer"
                >
                  <X className="w-3.5 h-3.5" />
                </button>
              )}
            </div>
          </div>
        </motion.div>

        {filteredServices.length === 0 ? (
          <div className="p-12 text-center bg-[#F5F8FA] border border-[#ADB8C2]/80 rounded-sm space-y-3">
            <p className="text-base font-bold text-[#123B60]">
              Nenhuma especialidade encontrada para "{searchQuery}"
            </p>
            <p className="text-sm text-[#343D46]">
              Tente outro termo ou restaure a visualização completa das 15 soluções sob medida.
            </p>
            <button
              type="button"
              onClick={() => {
                setSelectedCategoryFilter('todas');
                setSearchQuery('');
              }}
              className="mt-2 px-5 py-2.5 bg-[#123B60] hover:bg-[#45B8E8] text-white hover:text-[#123B60] text-xs font-bold rounded-sm transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              Ver todas as 15 especialidades
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
            <AnimatePresence mode="popLayout">
              {filteredServices.map((service, idx) => {
                const media = SPECIALTY_MEDIA_REGISTRY[service.slug];
                const hasFailedImage = Boolean(failedImages[service.slug]);
                const isInteractiveMode =
                  hasFailedImage || Boolean(interactivePreviewMap[service.slug]);
                const isFlagshipWide =
                  service.slug === 'revestimento-acm' &&
                  searchQuery.trim() === '' &&
                  selectedCategoryFilter !== 'residencial';

                if (isFlagshipWide) {
                  return (
                    <motion.article
                      layout
                      key={service.slug}
                      role="link"
                      tabIndex={0}
                      aria-label={`Abrir página de ${service.shortName}`}
                      onClick={() => onNavigate(`/servicos/${service.slug}`)}
                      onKeyDown={(e) => {
                        if (e.target === e.currentTarget && (e.key === 'Enter' || e.key === ' ')) {
                          e.preventDefault();
                          onNavigate(`/servicos/${service.slug}`);
                        }
                      }}
                      initial={{ opacity: 0, y: 18 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, scale: 0.98 }}
                      transition={{ duration: 0.25 }}
                      className="md:col-span-2 group relative cursor-pointer bg-[#FFFFFF] border border-[#ADB8C2]/90 hover:border-[#45B8E8] rounded-sm overflow-hidden grid grid-cols-1 md:grid-cols-12 items-stretch transition-all duration-200 ease-[cubic-bezier(0.16,1,0.3,1)] hover:-translate-y-1.5 hover:shadow-[0_18px_38px_-10px_rgba(18,59,96,0.2)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#45B8E8]"
                    >
                      <span
                        aria-hidden="true"
                        className="pointer-events-none absolute top-0 inset-x-0 h-[3px] z-30 bg-[#45B8E8] origin-left scale-x-0 group-hover:scale-x-100 transition-transform duration-300 ease-out"
                      />

                      <div className="md:col-span-7 relative min-h-[260px] md:min-h-full bg-[#123B60] overflow-hidden">
                        {isInteractiveMode ? (
                          <div className="w-full h-full min-h-[260px]">
                            <ArchitecturalIllustration
                              sceneType={service.sceneType}
                              alt={service.h1Title}
                              width={800}
                              height={500}
                              variantIndex={idx}
                              interactiveOpening={true}
                              className="w-full h-full min-h-[260px]"
                            />
                          </div>
                        ) : (
                          <>
                            <img
                              src={media.imageUrl}
                              alt={media.alt}
                              referrerPolicy="no-referrer"
                              onError={() =>
                                setFailedImages((prev) => ({ ...prev, [service.slug]: true }))
                              }
                              className="w-full h-full object-cover group-hover:scale-[1.06] transition-transform duration-500 ease-out"
                            />
                            <div className="absolute inset-0 bg-gradient-to-t from-[#123B60]/85 via-[#123B60]/20 to-transparent group-hover:via-[#123B60]/35 transition-colors duration-300 pointer-events-none" />

                            <div
                              aria-hidden="true"
                              className="pointer-events-none absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-200"
                            >
                              <span className="inline-flex items-center gap-2 px-4 py-2 rounded-xs bg-[#123B60]/90 text-[#FFFFFF] text-xs font-bold border border-[#45B8E8]/70 backdrop-blur-xs translate-y-2 group-hover:translate-y-0 transition-transform duration-200 shadow-lg">
                                <span>Explorar {service.shortName}</span>
                                <ArrowRight className="w-3.5 h-3.5 text-[#45B8E8]" />
                              </span>
                            </div>

                            <div className="absolute bottom-3 left-4 right-36 text-[11px] text-[#F5F8FA]/90 truncate pointer-events-none">
                              {media.illustrativeCaption}
                            </div>
                          </>
                        )}

                        {!hasFailedImage && (
                          <button
                            type="button"
                            onClick={(e) => {
                              e.stopPropagation();
                              toggleCardPreviewMode(service.slug);
                            }}
                            className={`absolute ${
                              isInteractiveMode ? 'top-3 right-3' : 'bottom-3 right-3'
                            } z-20 inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold rounded-xs bg-[#123B60]/90 hover:bg-[#45B8E8] text-white hover:text-[#123B60] border border-white/20 backdrop-blur-xs transition-colors whitespace-nowrap shrink-0 cursor-pointer`}
                          >
                            {isInteractiveMode ? (
                              <>
                                <Camera className="w-3.5 h-3.5" />
                                <span>Ver Foto</span>
                              </>
                            ) : (
                              <>
                                <Play className="w-3.5 h-3.5" />
                                <span>Simular Sistema</span>
                              </>
                            )}
                          </button>
                        )}
                      </div>

                      <div className="md:col-span-5 p-6 sm:p-7 flex flex-col justify-between bg-[#FFFFFF] group-hover:bg-[#F5F8FA]/40 transition-colors duration-200">
                        <div className="space-y-3">
                          <div className="flex items-center justify-between text-xs text-[#343D46]">
                            <span className="font-mono-tech font-bold text-[#123B60] tabular-nums">
                              {service.indexNumber} · Carro-Chefe Comercial
                            </span>
                            <span className="tabular-nums text-[#343D46]/80">
                              {service.models.length} sistemas
                            </span>
                          </div>

                          <h3 className="text-2xl font-extrabold text-[#123B60] group-hover:text-[#45B8E8] tracking-tight transition-colors duration-200">
                            {service.shortName}
                          </h3>

                          <p className="text-sm text-[#343D46] leading-relaxed">
                            {service.heroSubtitle}
                          </p>

                          <div className="pt-3 border-t border-[#ADB8C2]/45 space-y-1.5 text-xs text-[#343D46]">
                            <div>
                              <span className="font-semibold text-[#123B60]">Espessuras: </span>
                              {service.thicknessOptions.join(' · ')}
                            </div>
                            <div>
                              <span className="font-semibold text-[#123B60]">Modelos: </span>
                              {service.models.slice(0, 3).join(' · ')}
                            </div>
                          </div>
                        </div>

                        <div className="pt-5 mt-5 border-t border-[#ADB8C2]/50 flex items-center justify-between gap-3">
                          <span className="inline-flex items-center gap-1.5 text-xs font-bold text-[#123B60] group-hover:text-[#45B8E8] transition-colors whitespace-nowrap shrink-0">
                            <span>Ver Linha ACM</span>
                            <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform duration-200" />
                          </span>

                          <button
                            type="button"
                            onClick={(e) => {
                              e.stopPropagation();
                              onSelectServiceForQuote(service.slug);
                              scrollToOrcador();
                            }}
                            className="relative z-10 px-4 py-2 rounded-xs bg-[#123B60] hover:bg-[#45B8E8] text-white hover:text-[#123B60] text-xs font-bold transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                          >
                            + Simular Medida
                          </button>
                        </div>
                      </div>
                    </motion.article>
                  );
                }

                return (
                  <motion.article
                    layout
                    key={service.slug}
                    role="link"
                    tabIndex={0}
                    aria-label={`Abrir página de ${service.shortName}`}
                    onClick={() => onNavigate(`/servicos/${service.slug}`)}
                    onKeyDown={(e) => {
                      if (e.target === e.currentTarget && (e.key === 'Enter' || e.key === ' ')) {
                        e.preventDefault();
                        onNavigate(`/servicos/${service.slug}`);
                      }
                    }}
                    initial={{ opacity: 0, y: 18 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, scale: 0.98 }}
                    transition={{ duration: 0.22 }}
                    className="group relative cursor-pointer bg-[#FFFFFF] border border-[#ADB8C2]/80 hover:border-[#45B8E8] rounded-sm overflow-hidden flex flex-col justify-between transition-all duration-200 ease-[cubic-bezier(0.16,1,0.3,1)] hover:-translate-y-1.5 hover:shadow-[0_18px_38px_-10px_rgba(18,59,96,0.18)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#45B8E8]"
                  >
                    <span
                      aria-hidden="true"
                      className="pointer-events-none absolute top-0 inset-x-0 h-[3px] z-30 bg-[#45B8E8] origin-left scale-x-0 group-hover:scale-x-100 transition-transform duration-300 ease-out"
                    />

                    <div>
                      <div className="relative aspect-16/10 bg-[#123B60] overflow-hidden">
                        {isInteractiveMode ? (
                          <div className="w-full h-full">
                            <ArchitecturalIllustration
                              sceneType={service.sceneType}
                              alt={service.h1Title}
                              width={600}
                              height={380}
                              variantIndex={idx}
                              interactiveOpening={true}
                              className="w-full h-full"
                            />
                          </div>
                        ) : (
                          <>
                            <img
                              src={media.imageUrl}
                              alt={media.alt}
                              referrerPolicy="no-referrer"
                              onError={() =>
                                setFailedImages((prev) => ({ ...prev, [service.slug]: true }))
                              }
                              className="w-full h-full object-cover group-hover:scale-[1.06] transition-transform duration-500 ease-out"
                            />
                            <div className="absolute inset-0 bg-gradient-to-t from-[#123B60]/80 via-[#123B60]/15 to-transparent group-hover:via-[#123B60]/35 transition-colors duration-300 pointer-events-none" />

                            <div
                              aria-hidden="true"
                              className="pointer-events-none absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-200"
                            >
                              <span className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xs bg-[#123B60]/90 text-[#FFFFFF] text-xs font-bold border border-[#45B8E8]/70 backdrop-blur-xs translate-y-2 group-hover:translate-y-0 transition-transform duration-200 shadow-lg">
                                <span>Ver Modelos</span>
                                <ArrowRight className="w-3.5 h-3.5 text-[#45B8E8]" />
                              </span>
                            </div>

                            <div className="absolute bottom-2.5 left-3 right-32 text-[11px] text-[#F5F8FA]/90 truncate pointer-events-none">
                              {media.illustrativeCaption}
                            </div>
                          </>
                        )}

                        {!hasFailedImage && (
                          <button
                            type="button"
                            onClick={(e) => {
                              e.stopPropagation();
                              toggleCardPreviewMode(service.slug);
                            }}
                            className={`absolute ${
                              isInteractiveMode ? 'top-2.5 right-2.5' : 'bottom-2.5 right-2.5'
                            } z-20 inline-flex items-center gap-1.5 px-2.5 py-1 text-[11px] font-semibold rounded-xs bg-[#123B60]/90 hover:bg-[#45B8E8] text-white hover:text-[#123B60] border border-white/20 backdrop-blur-xs transition-colors whitespace-nowrap shrink-0 cursor-pointer`}
                          >
                            {isInteractiveMode ? (
                              <>
                                <Camera className="w-3 h-3" />
                                <span>Ver Foto</span>
                              </>
                            ) : (
                              <>
                                <Play className="w-3 h-3" />
                                <span>Simular Abertura</span>
                              </>
                            )}
                          </button>
                        )}
                      </div>

                      <div className="p-6 space-y-3">
                        <div className="flex items-center justify-between text-xs text-[#343D46]">
                          <span className="font-mono-tech font-bold text-[#123B60] tabular-nums">
                            {service.indexNumber} · {service.abntNormCode.replace('Padrão VL · ', '')}
                          </span>
                          <span className="tabular-nums text-[#343D46]/80">
                            {service.models.length} modelos
                          </span>
                        </div>

                        <h3 className="text-xl font-bold text-[#123B60] group-hover:text-[#45B8E8] transition-colors duration-200">
                          {service.shortName}
                        </h3>

                        <p className="text-sm text-[#343D46] leading-relaxed line-clamp-3">
                          {service.heroSubtitle}
                        </p>

                        <div className="pt-3 border-t border-[#ADB8C2]/40 text-xs text-[#343D46]/90">
                          <span className="font-semibold text-[#123B60]">Opções: </span>
                          {service.models.slice(0, 2).join(' · ')}
                        </div>
                      </div>
                    </div>

                    <div className="px-6 py-4 bg-[#F5F8FA] group-hover:bg-[#123B60]/5 border-t border-[#ADB8C2]/60 flex items-center justify-between gap-3 transition-colors duration-200">
                      <span className="inline-flex items-center gap-1.5 text-xs font-bold text-[#123B60] group-hover:text-[#45B8E8] transition-colors whitespace-nowrap shrink-0">
                        <span>Ver Modelos e Detalhes</span>
                        <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform duration-200" />
                      </span>

                      <button
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation();
                          onSelectServiceForQuote(service.slug);
                          scrollToOrcador();
                        }}
                        className="relative z-10 px-4 py-2 rounded-xs bg-[#123B60] hover:bg-[#45B8E8] text-white hover:text-[#123B60] text-xs font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                      >
                        + Simular
                      </button>
                    </div>
                  </motion.article>
                );
              })}
            </AnimatePresence>
          </div>
        )}
      </section>

      {/* SIMULADOR INTERATIVO DE MODELOS E EFEITOS DE ABERTURA */}
      <div id="efeitos-abertura" className="scroll-mt-16">
        <OpeningEffectsShowcase
          onSelectForQuote={(slug) => onSelectServiceForQuote(slug)}
          onNavigate={onNavigate}
        />
      </div>

      {/* ORÇADOR INTELIGENTE MULTI-ITENS COM GERAÇÃO DE PROTOCOLO */}
      <TechnicalQuoteCart sectionId="orcador-tecnico" />

      {/* PORTFÓLIO DE AMBIENTES */}
      <section
        id="portfolio"
        className="py-16 sm:py-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 scroll-mt-16 space-y-10"
      >
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.55 }}
          className="flex flex-col md:flex-row md:items-end justify-between gap-4"
        >
          <div className="max-w-2xl">
            <span className="text-xs font-bold uppercase tracking-wider text-[#123B60]">
              Inspirações para Residências e Empresas
            </span>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-[#123B60] tracking-tight mt-1">
              Ambientes e Projetos em Umuarama
            </h2>
            <p className="text-sm sm:text-base text-[#343D46] mt-2">
              Acabamento elegante, materiais de alta durabilidade e instalação cuidadosa.
            </p>
          </div>
          <p className="text-xs text-[#343D46]/75">
            {COMPANY_INFO.illustrativeDisclaimer}
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-7">
          {portfolioShowcases.map((item, idx) => (
            <motion.div
              key={idx}
              role="link"
              tabIndex={0}
              aria-label={`Abrir página de ${item.title}`}
              onClick={() => onNavigate(`/servicos/${item.slug}`)}
              onKeyDown={(e) => {
                if (e.target === e.currentTarget && (e.key === 'Enter' || e.key === ' ')) {
                  e.preventDefault();
                  onNavigate(`/servicos/${item.slug}`);
                }
              }}
              initial={{ opacity: 0, y: 26 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.5, delay: (idx % 2) * 0.1 }}
              className="group relative cursor-pointer border border-[#ADB8C2]/80 hover:border-[#45B8E8] rounded-sm overflow-hidden bg-[#FFFFFF] flex flex-col justify-between transition-all duration-200 ease-[cubic-bezier(0.16,1,0.3,1)] hover:-translate-y-1.5 hover:shadow-[0_18px_38px_-10px_rgba(18,59,96,0.18)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#45B8E8]"
            >
              <span
                aria-hidden="true"
                className="pointer-events-none absolute top-0 inset-x-0 h-[3px] z-30 bg-[#45B8E8] origin-left scale-x-0 group-hover:scale-x-100 transition-transform duration-300 ease-out"
              />
              <ArchitecturalIllustration
                sceneType={item.sceneType}
                alt={item.title}
                width={800}
                height={500}
                variantIndex={idx}
                interactiveOpening={true}
                showDisclaimer={true}
                className="aspect-16/10"
              />
              <div className="p-6 space-y-3 group-hover:bg-[#F5F8FA]/50 transition-colors duration-200">
                <div className="text-xs text-[#343D46]/80">{item.location}</div>
                <h3 className="text-xl font-bold text-[#123B60] group-hover:text-[#45B8E8] transition-colors duration-200">
                  {item.title}
                </h3>
                <p className="text-xs sm:text-sm text-[#343D46] font-medium">
                  {item.specs}
                </p>
                <div className="pt-2">
                  <span className="inline-flex items-center gap-1.5 text-xs font-bold text-[#123B60] group-hover:text-[#45B8E8] transition-colors">
                    <span>Ver todos os modelos desta linha</span>
                    <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform duration-200" />
                  </span>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* SEÇÃO SOBRE NÓS, CONTATO E LOCALIZAÇÃO EM UMUARAMA (PALETA AZUL v1.0 + NOTA TÉCNICA VL) */}
      <section id="sobre-nos" className="py-16 bg-[#F5F8FA] border-t border-[#ADB8C2] scroll-mt-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.55 }}
            className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center"
          >
            <div className="lg:col-span-7 space-y-4">
              <span className="text-xs font-semibold text-[#123B60]">
                {COMPANY_INFO.historyMetric} · {COMPANY_INFO.regionServed}
              </span>
              <h2 className="text-2xl sm:text-3xl font-extrabold text-[#123B60]">
                Conte com a Vidraçaria Liderança em Umuarama
              </h2>
              <p className="text-sm sm:text-base text-[#343D46] leading-relaxed">
                Estamos na {COMPANY_INFO.address.full}. Entre em contato pelo nosso WhatsApp para tirar dúvidas, enviar medidas ou agendar uma visita técnica sem compromisso.
              </p>

              <div className="pt-2 flex flex-wrap items-center gap-4">
                <a
                  href={`https://wa.me/${COMPANY_INFO.whatsapp.number}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-3 px-6 py-4 rounded-sm bg-[#123B60] hover:bg-[#343D46] text-white font-bold text-sm transition-colors shadow-md border border-[#45B8E8]/50"
                >
                  <Phone className="w-4 h-4 text-[#45B8E8]" />
                  <span>Chamar no WhatsApp {COMPANY_INFO.whatsapp.displayPhone}*</span>
                </a>

                <a
                  href={COMPANY_INFO.social.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-5 py-4 rounded-sm bg-white border border-[#ADB8C2] hover:border-[#45B8E8] text-[#123B60] font-semibold text-sm transition-colors"
                >
                  <Instagram className="w-4 h-4 text-[#123B60]" />
                  <span>{COMPANY_INFO.social.instagramHandle}</span>
                </a>
              </div>
            </div>

            <div className="lg:col-span-5 bg-[#123B60] text-white rounded-sm p-6 sm:p-8 space-y-4 border-t-2 border-[#45B8E8]">
              <div className="flex items-center gap-2 text-xs text-[#45B8E8]">
                <MapPin className="w-4 h-4 text-[#45B8E8]" />
                <span>Endereço e Horário de Atendimento</span>
              </div>
              <h3 className="text-lg font-bold text-white">
                {COMPANY_INFO.address.street} - {COMPANY_INFO.address.neighborhood}
              </h3>
              <p className="text-sm text-[#ADB8C2]">
                {COMPANY_INFO.address.city} - {COMPANY_INFO.address.state}, CEP {COMPANY_INFO.address.zipCode}
              </p>
              <p className="text-xs text-[#ADB8C2]/85">
                Segunda a Sexta: 08:00 às 18:00 · Sábado: 08:00 às 12:00
              </p>

              <div className="pt-2">
                <a
                  href={`https://www.google.com/maps/search/?api=1&query=${COMPANY_INFO.address.googleMapsQuery}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-block px-5 py-2.5 bg-[#45B8E8] hover:bg-[#F5F8FA] text-[#123B60] text-xs font-bold rounded-sm transition-colors"
                >
                  Abrir Localização no Google Maps
                </a>
              </div>
            </div>
          </motion.div>

          <TechnicalDirectiveNotice className="pt-8" />
        </div>
      </section>
    </motion.div>
  );
};
