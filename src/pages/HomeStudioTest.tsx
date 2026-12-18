import React, { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowRight, ArrowUpRight, Menu, X, MapPin, ShieldCheck, Compass } from 'lucide-react';
import { SERVICES_CATALOG, getServiceBySlug } from '../domain/catalogData';
import {
  SPECIALTY_MEDIA_REGISTRY,
  EDITORIAL_FEATURED_ORDER,
  HOME_HERO_MEDIA,
} from '../domain/specialtyMedia';
import { COMPANY_INFO } from '../domain/companyData';
import { applyPageSeo } from '../utils/seo';
import { TechnicalDirectiveNotice } from '../components/TechnicalDirectiveNotice';
import { ArchitecturalIllustration } from '../components/ArchitecturalIllustration';

gsap.registerPlugin(ScrollTrigger);

interface HomeStudioTestProps {
  onNavigate?: (route: string) => void;
}

const COVERAGE_TIERS = [
  {
    code: '01 · IMEDIATO',
    title: 'Umuarama + 6 Distritos',
    rate: 'Medição sem taxa de deslocamento',
    leadTime: 'Atendimento técnico em 24h',
    places: 'Umuarama · Serra dos Dourados · Lovat · Roberto Silveira · Santa Eliza · Vila Nova União',
    accent: '#45B8E8',
  },
  {
    code: '02 · DIRETO',
    title: '24 Municípios AMERIOS / RMU',
    rate: 'Deslocamento programado por rota',
    leadTime: 'Agendamento em 48–72h',
    places: 'Cruzeiro do Oeste · Altônia · Tapejara · Maria Helena · Douradina · Pérola · Iporã · Cianorte',
    accent: '#45B8E8',
  },
  {
    code: '03 · REGULAR',
    title: '7 Portos & Veraneio Rio Paraná',
    rate: 'Roteiro técnico de obra e lazer',
    leadTime: 'Medição em 3–5 dias úteis',
    places: 'Porto Camargo · Porto Figueira · Vila Yara · Porto Brasílio · Ilha Grande · Porto São José',
    accent: '#ADB8C2',
  },
  {
    code: '04 · CONSULTA',
    title: '4 Localidades Especiais & MS',
    rate: 'Logística dedicada sob projeto',
    leadTime: 'Agenda técnica combinada',
    places: 'Porto Caiuá (MS) · Porto Santo Antônio · Prainha da Amizade · Obras Corporativas Regionais',
    accent: '#ADB8C2',
  },
];

export const HomeStudioTest: React.FC<HomeStudioTestProps> = ({ onNavigate }) => {
  const pinSectionRef = useRef<HTMLElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeCardIndex, setActiveCardIndex] = useState(0);
  const [scrollProgress, setScrollProgress] = useState(0);
  const [reducedMotion, setReducedMotion] = useState(false);
  const [isMobileViewport, setIsMobileViewport] = useState(false);
  const [heroImgFailed, setHeroImgFailed] = useState(false);
  const [acmImgFailed, setAcmImgFailed] = useState(false);
  const [failedCardImages, setFailedCardImages] = useState<Record<string, boolean>>({});

  const navigate = (route: string) => {
    setMobileMenuOpen(false);
    if (onNavigate) {
      onNavigate(route);
    } else if (typeof window !== 'undefined') {
      window.history.pushState({}, '', route);
      window.dispatchEvent(new PopStateEvent('popstate'));
    }
  };

  // Monta a lista editorial das 15 especialidades priorizando ACM na abertura sem alterar os índices 01–15
  const orderedSpecialties = EDITORIAL_FEATURED_ORDER.map((slug) => {
    const service = getServiceBySlug(slug);
    const media = SPECIALTY_MEDIA_REGISTRY[slug];
    return service && media ? { service, media } : null;
  }).filter(
    (entry): entry is { service: (typeof SERVICES_CATALOG)[number]; media: (typeof SPECIALTY_MEDIA_REGISTRY)[keyof typeof SPECIALTY_MEDIA_REGISTRY] } =>
      entry !== null
  );

  const acmService = getServiceBySlug('revestimento-acm')!;
  const acmMedia = SPECIALTY_MEDIA_REGISTRY['revestimento-acm'];

  useEffect(() => {
    applyPageSeo({
      title: 'Vidraçaria Liderança · Vitrine Editorial 15 Especialidades | Umuarama - PR',
      description:
        'Revestimento em ACM, box sob medida, esquadrias de alumínio, muros de vidro e fachadas arquitetônicas em Umuarama e região no Noroeste do Paraná.',
      path: '/test-home',
    });
    window.scrollTo({ top: 0 });
  }, []);

  useEffect(() => {
    ScrollTrigger.config({
      ignoreMobileResize: true,
      limitCallbacks: true,
    });

    const mediaQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    const prefersReduced = mediaQuery.matches;
    setReducedMotion(prefersReduced);

    const mobileMq = window.matchMedia('(max-width: 1023px)');
    const syncMobileState = () => setIsMobileViewport(mobileMq.matches);
    syncMobileState();
    mobileMq.addEventListener('change', syncMobileState);

    if (prefersReduced) {
      return () => mobileMq.removeEventListener('change', syncMobileState);
    }

    const section = pinSectionRef.current;
    const track = trackRef.current;
    if (!section || !track) {
      return () => mobileMq.removeEventListener('change', syncMobileState);
    }

    const mm = gsap.matchMedia();

    mm.add('(min-width: 1024px)', () => {
      const getScrollAmount = () => Math.max(0, track.scrollWidth - window.innerWidth + 64);

      gsap.to(track, {
        x: () => -getScrollAmount(),
        ease: 'none',
        force3D: true,
        scrollTrigger: {
          trigger: section,
          start: 'top top',
          end: () => `+=${getScrollAmount()}`,
          scrub: 0.65,
          pin: true,
          anticipatePin: 1,
          fastScrollEnd: true,
          invalidateOnRefresh: true,
          onUpdate: (self) => {
            setScrollProgress(self.progress);
            const idx = Math.min(
              orderedSpecialties.length - 1,
              Math.floor(self.progress * orderedSpecialties.length)
            );
            setActiveCardIndex(idx);
          },
        },
      });
    });

    mm.add('(max-width: 1023px)', () => {
      gsap.fromTo(
        section,
        { autoAlpha: 0, y: 16 },
        {
          autoAlpha: 1,
          y: 0,
          duration: 0.45,
          ease: 'power2.out',
          force3D: true,
          clearProps: 'transform,opacity,visibility',
          scrollTrigger: {
            trigger: section,
            start: 'top 92%',
            once: true,
            fastScrollEnd: true,
          },
        }
      );
    });

    let resizeTimer: number | undefined;
    const handleResize = () => {
      window.clearTimeout(resizeTimer);
      resizeTimer = window.setTimeout(() => ScrollTrigger.refresh(), 160);
    };
    window.addEventListener('resize', handleResize);

    return () => {
      window.clearTimeout(resizeTimer);
      window.removeEventListener('resize', handleResize);
      mobileMq.removeEventListener('change', syncMobileState);
      mm.revert();
    };
  }, [orderedSpecialties.length]);

  const handleMobileTrackScroll = (e: React.UIEvent<HTMLDivElement>) => {
    if (!isMobileViewport) return;
    const el = e.currentTarget;
    const maxScroll = Math.max(1, el.scrollWidth - el.clientWidth);
    const progress = Math.min(1, Math.max(0, el.scrollLeft / maxScroll));
    setScrollProgress(progress);
    const idx = Math.min(
      orderedSpecialties.length - 1,
      Math.round(progress * (orderedSpecialties.length - 1))
    );
    setActiveCardIndex(idx);
  };

  const scrollToAnchor = (id: string) => {
    setMobileMenuOpen(false);
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen bg-[#151515] text-[#EAEAEA] font-sans antialiased selection:bg-[#45B8E8] selection:text-[#123B60]">
      {/* 1. HEADER MINIMALISTA FIXO (3 Zonas · Linha Única · Zero Quebra) */}
      <header className="fixed top-0 left-0 right-0 z-50 bg-[#151515]/92 backdrop-blur-md border-b border-[#ADB8C2]/15">
        <div aria-hidden="true" className="h-[2px] w-full bg-[#45B8E8]" />
        <div className="max-w-[1440px] mx-auto h-16 sm:h-20 px-5 sm:px-8 lg:px-12 flex items-center justify-between gap-6">
          {/* Zona 1: Assinatura Oficial VL */}
          <button
            type="button"
            onClick={() => scrollToAnchor('hero-editorial')}
            className="flex items-center gap-3 text-left whitespace-nowrap shrink-0 cursor-pointer group"
          >
            <span className="inline-flex items-center justify-center bg-white rounded-[3px] p-1 h-10 w-10 shrink-0 border border-[#ADB8C2]/40">
              <img
                src={COMPANY_INFO.logoHorizontal}
                alt="VL Vidraçaria Liderança"
                className="w-full h-full object-contain"
              />
            </span>
            <div className="flex flex-col leading-none">
              <span className="font-display text-base sm:text-lg font-bold tracking-[0.14em] text-[#EAEAEA] group-hover:text-[#45B8E8] transition-colors">
                LIDERANÇA
              </span>
              <span className="hidden sm:inline-block font-mono text-[9px] tracking-[0.16em] text-[#45B8E8]/85 uppercase mt-1">
                TRANSPARÊNCIA QUE TRANSFORMA
              </span>
            </div>
          </button>

          {/* Zona 2: 4 Links em Linha Única */}
          <nav
            aria-label="Navegação Editorial"
            className="hidden lg:flex items-center gap-8 font-mono text-xs tracking-[0.12em] uppercase text-[#ADB8C2]/85"
          >
            <button
              type="button"
              onClick={() => scrollToAnchor('acm-destaque')}
              className="hover:text-[#45B8E8] transition-colors whitespace-nowrap cursor-pointer"
            >
              ACM Destaque
            </button>
            <button
              type="button"
              onClick={() => scrollToAnchor('works-section')}
              className="hover:text-[#45B8E8] transition-colors whitespace-nowrap cursor-pointer"
            >
              15 Especialidades
            </button>
            <button
              type="button"
              onClick={() => scrollToAnchor('studio-section')}
              className="hover:text-[#45B8E8] transition-colors whitespace-nowrap cursor-pointer"
            >
              Estúdio
            </button>
            <button
              type="button"
              onClick={() => scrollToAnchor('cobertura-section')}
              className="hover:text-[#45B8E8] transition-colors whitespace-nowrap cursor-pointer"
            >
              Umuarama e Região
            </button>
          </nav>

          {/* Zona 3: 1 CTA Principal Azul Vidro (#45B8E8) + Hambúrguer Mobile */}
          <div className="flex items-center gap-3 shrink-0">
            <button
              type="button"
              onClick={() => navigate('/servicos/revestimento-acm')}
              className="inline-flex items-center gap-2 px-4 sm:px-5 py-2.5 bg-[#45B8E8] hover:bg-[#F5F8FA] text-[#123B60] font-mono text-[11px] sm:text-xs font-bold tracking-[0.08em] uppercase rounded-[3px] transition-colors whitespace-nowrap cursor-pointer"
            >
              <span>Iniciar Triagem</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </button>

            <button
              type="button"
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              aria-label={mobileMenuOpen ? 'Fechar menu' : 'Abrir menu'}
              aria-expanded={mobileMenuOpen}
              className="lg:hidden w-10 h-10 inline-flex items-center justify-center border border-white/15 rounded-[3px] text-[#EAEAEA] hover:bg-white/5 cursor-pointer"
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>

        {/* Menu Mobile */}
        {mobileMenuOpen && (
          <div className="lg:hidden bg-[#151515] border-b border-white/10 px-6 py-6 space-y-4">
            <div className="flex flex-col gap-3 font-mono text-xs tracking-[0.12em] uppercase text-[#ADB8C2]">
              <button
                type="button"
                onClick={() => scrollToAnchor('acm-destaque')}
                className="text-left py-2 hover:text-[#45B8E8] cursor-pointer"
              >
                14 · Revestimento em ACM (Carro-Chefe)
              </button>
              <button
                type="button"
                onClick={() => scrollToAnchor('works-section')}
                className="text-left py-2 hover:text-[#45B8E8] cursor-pointer"
              >
                15 Especialidades Sob Medida
              </button>
              <button
                type="button"
                onClick={() => scrollToAnchor('studio-section')}
                className="text-left py-2 hover:text-[#45B8E8] cursor-pointer"
              >
                Estúdio &amp; Oficina Umuarama
              </button>
              <button
                type="button"
                onClick={() => scrollToAnchor('cobertura-section')}
                className="text-left py-2 hover:text-[#45B8E8] cursor-pointer"
              >
                Cobertura Regional
              </button>
              <button
                type="button"
                onClick={() => navigate('/inicio')}
                className="text-left py-2 text-[#45B8E8] hover:text-white cursor-pointer border-t border-white/10 pt-3"
              >
                Alternar para Site Institucional Claro →
              </button>
            </div>
          </div>
        )}
      </header>

      {/* 2. HERO IMERSIVO EDITORIAL BLACKOUT */}
      <section
        id="hero-editorial"
        className="relative min-h-screen pt-28 pb-16 sm:pt-36 sm:pb-24 px-5 sm:px-8 lg:px-12 flex flex-col justify-between border-b border-white/[0.08] overflow-hidden"
      >
        <div className="absolute inset-0 z-0 pointer-events-none">
          {heroImgFailed ? (
            <ArchitecturalIllustration
              sceneType="hero-architecture"
              alt={HOME_HERO_MEDIA.alt}
              interactiveOpening={false}
              className="w-full h-full opacity-25"
            />
          ) : (
            <img
              src={HOME_HERO_MEDIA.imageUrl}
              alt={HOME_HERO_MEDIA.alt}
              referrerPolicy="no-referrer"
              onError={() => setHeroImgFailed(true)}
              className="w-full h-full object-cover object-right opacity-25"
            />
          )}
          <div className="absolute inset-0 bg-gradient-to-r from-[#151515] via-[#151515]/90 to-[#151515]/60" />
          <div className="absolute inset-0 bg-gradient-to-t from-[#151515] via-transparent to-[#151515]/50" />
        </div>

        <div className="relative z-10 max-w-[1440px] w-full mx-auto flex-1 flex flex-col justify-center">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-10 items-end">
            <div className="lg:col-span-8 space-y-7">
              <p className="font-mono text-xs tracking-[0.16em] uppercase text-[#45B8E8]">
                Umuarama · Noroeste do Paraná · 15 Especialidades Arquitetônicas · Desde 2018
              </p>

              <h1 className="font-display text-5xl sm:text-7xl lg:text-[88px] font-light tracking-[-0.035em] leading-[0.98] text-[#EAEAEA]">
                ACM, Vidros e{' '}
                <span className="font-bold text-white">Esquadrias</span>{' '}
                de Precisão.
              </h1>

              <p className="max-w-2xl text-base sm:text-lg text-[#ADB8C2] leading-relaxed font-light">
                Da fachada corporativa em alumínio composto ACM ao box sob medida e muro de vidro
                temperado. Medição técnica conferida pessoalmente por Diego e Jonathan em Umuarama
                e região, com oficina própria na Zona V.
              </p>

              <div className="pt-1 flex flex-wrap items-center gap-4">
                <button
                  type="button"
                  onClick={() => navigate('/servicos/revestimento-acm')}
                  className="inline-flex items-center gap-3 px-6 py-4 bg-[#45B8E8] hover:bg-[#F5F8FA] text-[#123B60] font-mono text-xs font-bold uppercase tracking-[0.1em] rounded-[3px] transition-colors cursor-pointer"
                >
                  <span>Explorar Carro-Chefe: ACM*</span>
                  <ArrowRight className="w-4 h-4" />
                </button>

                <button
                  type="button"
                  onClick={() => scrollToAnchor('works-section')}
                  className="inline-flex items-center gap-3 px-6 py-4 border border-[#45B8E8]/45 hover:border-[#45B8E8] hover:bg-[#45B8E8]/10 text-[#EAEAEA] font-mono text-xs uppercase tracking-[0.1em] rounded-[3px] transition-colors cursor-pointer"
                >
                  <span>Percorrer 15 Especialidades</span>
                </button>
              </div>
            </div>

            {/* Coluna Direita: Índice de Acesso Direto aos Destaques */}
            <div className="lg:col-span-4 border-t lg:border-t-0 lg:border-l border-white/10 pt-8 lg:pt-0 lg:pl-8 space-y-5">
              <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#45B8E8]">
                Acessos Prioritários
              </p>

              <div className="divide-y divide-white/10">
                {[
                  {
                    code: '14',
                    label: 'Revestimento em ACM',
                    note: 'Carro-Chefe · Fachadas & Marquises',
                    route: '/servicos/revestimento-acm',
                  },
                  {
                    code: '01',
                    label: 'Box para Banheiro',
                    note: '7 Modelos · Simulador 3D',
                    route: '/servicos/box-para-banheiro',
                  },
                  {
                    code: '15',
                    label: 'Muro de Vidro',
                    note: 'Temperado 10mm · Fachadas de Residências',
                    route: '/servicos/muro-de-vidro',
                  },
                  {
                    code: '08',
                    label: 'Esquadrias de Alumínio',
                    note: 'Esquadrias de Alumínio Sob Medida',
                    route: '/servicos/esquadrias-de-aluminio',
                  },
                ].map((item) => (
                  <button
                    key={item.code}
                    type="button"
                    onClick={() => navigate(item.route)}
                    className="w-full py-3.5 flex items-center justify-between gap-4 text-left group cursor-pointer"
                  >
                    <div className="min-w-0">
                      <div className="flex items-baseline gap-2.5">
                        <span className="font-mono text-xs text-[#45B8E8]">{item.code}</span>
                        <span className="font-display text-base font-medium text-[#EAEAEA] group-hover:text-[#45B8E8] truncate">
                          {item.label}
                        </span>
                      </div>
                      <p className="text-xs text-[#ADB8C2]/75 mt-0.5 pl-6">{item.note}</p>
                    </div>
                    <ArrowUpRight className="w-4 h-4 text-[#ADB8C2]/55 group-hover:text-[#45B8E8] shrink-0 transition-colors" />
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Rodapé do Hero com Metadados Limpos */}
        <div className="relative z-10 max-w-[1440px] w-full mx-auto pt-12 mt-12 border-t border-white/[0.08] flex flex-wrap items-center justify-between gap-6 font-mono text-[11px] uppercase tracking-[0.12em] text-[#ADB8C2]/75">
          <span>7–12 Dias Úteis · Prazo Médio</span>
          <span>Umuarama e Região · Noroeste PR</span>
          <span>Simulador &amp; Triagem Interna VL</span>
          <button
            type="button"
            onClick={() => navigate('/inicio')}
            className="text-[#45B8E8] hover:text-white underline underline-offset-4 cursor-pointer"
          >
            Versão Institucional Clara
          </button>
        </div>
      </section>

      {/* 3. DESTAQUE COMERCIAL: REVESTIMENTO EM ACM (CARRO-CHEFE) */}
      <section
        id="acm-destaque"
        className="py-20 sm:py-28 px-5 sm:px-8 lg:px-12 border-b border-white/[0.08] bg-[#123B60]/35"
      >
        <div className="max-w-[1440px] mx-auto grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
          <div className="lg:col-span-6 space-y-6">
            <p className="font-mono text-xs uppercase tracking-[0.16em] text-[#45B8E8]">
              Especialidade 14 · Carro-Chefe Comercial
            </p>
            <h2 className="font-display text-3xl sm:text-5xl font-bold tracking-[-0.03em] leading-[1.06] text-white">
              Revestimento em ACM para Fachadas Comerciais e Residenciais
            </h2>
            <p className="text-sm sm:text-base text-[#ADB8C2] leading-relaxed">
              {acmService.heroSubtitle} Painéis de alumínio composto 3mm e 4mm com usinagem CNC,
              dobras em bandeja, subestrutura metálica nivelada a laser e junta seca selada com PU
              estrutural — acabamento limpo sem parafusos aparentes.
            </p>

            <div className="grid grid-cols-2 gap-6 pt-3 border-t border-white/10">
              <div>
                <p className="font-mono text-xs text-[#45B8E8]/85 uppercase">Sistema</p>
                <p className="font-display text-lg font-semibold text-white mt-1">
                  Bandeja Usinada CNC
                </p>
                <p className="text-xs text-[#ADB8C2]/85 mt-0.5">
                  Fixação oculta em subestrutura de alumínio
                </p>
              </div>
              <div>
                <p className="font-mono text-xs text-[#45B8E8]/85 uppercase">Acabamento</p>
                <p className="font-display text-lg font-semibold text-white mt-1">
                  Pintura PVDF &amp; Amadeirado
                </p>
                <p className="text-xs text-[#ADB8C2]/85 mt-0.5">
                  Preto fosco, grafite, prata, branco e textura madeira
                </p>
              </div>
            </div>

            <div className="pt-2 flex flex-wrap items-center gap-4">
              <button
                type="button"
                onClick={() => navigate('/servicos/revestimento-acm')}
                className="inline-flex items-center gap-3 px-6 py-3.5 bg-[#45B8E8] hover:bg-[#F5F8FA] text-[#123B60] font-mono text-xs font-bold uppercase tracking-[0.1em] rounded-[3px] transition-colors cursor-pointer"
              >
                <span>Abrir Página &amp; Simulador ACM</span>
                <ArrowRight className="w-4 h-4" />
              </button>
              <span className="font-mono text-[11px] text-[#ADB8C2]/75">
                Planta · Corte de Junta · Bot Interno
              </span>
            </div>
          </div>

          <div className="lg:col-span-6">
            <div className="relative aspect-[16/9] w-full overflow-hidden rounded-[4px] border border-[#ADB8C2]/20 bg-[#123B60]">
              {acmImgFailed ? (
                <ArchitecturalIllustration
                  sceneType="revestimento-acm"
                  alt={acmMedia.alt}
                  interactiveOpening={true}
                  className="w-full h-full"
                />
              ) : (
                <img
                  src={acmMedia.heroImageUrl}
                  alt={acmMedia.alt}
                  referrerPolicy="no-referrer"
                  onError={() => setAcmImgFailed(true)}
                  className="w-full h-full object-cover object-right"
                />
              )}
            </div>
            <div className="mt-3 flex flex-wrap items-center justify-between gap-2 font-mono text-[11px] text-[#ADB8C2]/70">
              <span>{acmMedia.provenanceLabel}**</span>
              <span>{acmMedia.regionalCaption}</span>
            </div>
          </div>
        </div>
      </section>

      {/* 4. SEÇÃO DE SCROLL HORIZONTAL IMERSIVO (GSAP ScrollTrigger · Todas as 15 Especialidades) */}
      <section
        id="works-section"
        ref={pinSectionRef}
        className={`relative bg-[#151515] border-b border-white/[0.08] ${
          reducedMotion || isMobileViewport
            ? 'py-16 sm:py-20'
            : 'h-screen overflow-hidden flex flex-col justify-between'
        }`}
      >
        {/* Cabeçalho da Faixa Horizontal */}
        <div
          className={`w-full max-w-[1440px] mx-auto flex flex-col sm:flex-row sm:items-end justify-between gap-4 z-10 px-5 sm:px-8 lg:px-12 ${
            reducedMotion || isMobileViewport ? 'mb-8' : 'pt-24 sm:pt-28'
          }`}
        >
          <div>
            <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#45B8E8]">
              Catálogo Interativo · 15 Especialidades Sob Medida
            </p>
            <h2 className="font-display text-2xl sm:text-4xl font-light text-white tracking-[-0.025em] mt-1">
              Cada especialidade com simulador próprio e triagem técnica
            </h2>
          </div>

          <div className="flex items-center gap-5 font-mono text-xs text-[#ADB8C2]">
            <span>
              {String(activeCardIndex + 1).padStart(2, '0')} / {String(orderedSpecialties.length).padStart(2, '0')}
            </span>
            {!reducedMotion && (
              <div className="w-28 sm:w-36 h-[2px] bg-white/15 overflow-hidden">
                <div
                  className="h-full bg-[#45B8E8] transition-all duration-100"
                  style={{ width: `${Math.max(7, scrollProgress * 100)}%` }}
                />
              </div>
            )}
          </div>
        </div>

        {/* Trilha Horizontal GSAP (Desktop) ou Carrossel Touch Nativo Snap-X (Mobile) */}
        <div
          ref={trackRef}
          onScroll={handleMobileTrackScroll}
          className={
            reducedMotion
              ? 'max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8'
              : isMobileViewport
              ? 'flex items-stretch gap-5 px-5 sm:px-8 overflow-x-auto snap-x snap-mandatory scroll-smooth pb-4'
              : 'flex items-center gap-8 sm:gap-10 px-5 sm:px-8 lg:px-12 w-max my-auto py-6'
          }
        >
          {orderedSpecialties.map(({ service, media }) => {
            const isAcm = service.slug === 'revestimento-acm';
            const isMuro = service.slug === 'muro-de-vidro';
            return (
              <article
                key={service.slug}
                onClick={() => navigate(`/servicos/${service.slug}`)}
                className={`group cursor-pointer flex flex-col justify-between bg-[#123B60]/28 border transition-all duration-300 rounded-[4px] overflow-hidden ${
                  isAcm
                    ? 'border-[#45B8E8]/65 hover:border-[#45B8E8]'
                    : 'border-[#ADB8C2]/20 hover:border-[#45B8E8]/60'
                } ${
                  reducedMotion
                    ? 'w-full'
                    : isMobileViewport
                    ? 'w-[84vw] sm:w-[420px] shrink-0 snap-center'
                    : 'w-[84vw] sm:w-[460px] lg:w-[500px] shrink-0'
                }`}
              >
                <div>
                  <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#123B60]">
                    {failedCardImages[service.slug] ? (
                      <ArchitecturalIllustration
                        sceneType={service.sceneType}
                        alt={media.alt}
                        interactiveOpening={false}
                        className="w-full h-full"
                      />
                    ) : (
                      <img
                        src={media.imageUrl}
                        alt={media.alt}
                        loading="lazy"
                        referrerPolicy="no-referrer"
                        onError={() =>
                          setFailedCardImages((prev) => ({ ...prev, [service.slug]: true }))
                        }
                        className="w-full h-full object-cover group-hover:scale-[1.04] transition-transform duration-700"
                      />
                    )}
                  </div>

                  <div className="p-6 sm:p-7 space-y-3">
                    <div className="flex items-center justify-between gap-3 font-mono text-[11px] uppercase tracking-[0.12em]">
                      <span className={isAcm ? 'text-[#45B8E8] font-semibold' : 'text-[#45B8E8]/85'}>
                        {service.indexNumber}
                        {isAcm
                          ? ' · Carro-Chefe Comercial'
                          : isMuro
                          ? ' · Fachada Residencial'
                          : ' · Sob Medida'}
                      </span>
                      <span className="text-[#ADB8C2]/65 normal-case tracking-normal text-[10px]">
                        {media.provenanceLabel}**
                      </span>
                    </div>

                    <h3 className="font-display text-2xl sm:text-[26px] font-bold text-white tracking-[-0.02em] group-hover:text-[#45B8E8] transition-colors">
                      {service.shortName}
                    </h3>

                    <p className="text-xs sm:text-sm text-[#ADB8C2] leading-relaxed line-clamp-2">
                      {service.heroSubtitle}
                    </p>

                    <p className="font-mono text-[11px] text-[#ADB8C2]/70 pt-1 truncate">
                      {service.models.slice(0, 3).join(' · ')}
                    </p>
                  </div>
                </div>

                <div className="px-6 sm:px-7 py-4 border-t border-white/[0.08] flex items-center justify-between text-xs font-mono uppercase tracking-[0.1em]">
                  <span className="text-[#EAEAEA]/85 group-hover:text-[#45B8E8] transition-colors">
                    Abrir Simulador &amp; Triagem
                  </span>
                  <ArrowUpRight className="w-4 h-4 text-[#45B8E8] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                </div>
              </article>
            );
          })}
        </div>

        {/* Rodapé discreto da seção */}
        {!reducedMotion && (
          <div className="w-full max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12 pb-2 lg:pb-6 pt-3 lg:pt-0 flex items-center justify-between font-mono text-[11px] text-[#ADB8C2]/60">
            <span>
              {isMobileViewport
                ? 'Deslize para o lado para percorrer as 15 especialidades'
                : 'Role verticalmente para percorrer as 15 especialidades'}
            </span>
            <span className="hidden sm:inline">Clique em qualquer cartão para abrir a página técnica completa</span>
          </div>
        )}
      </section>

      {/* 5. SEÇÃO STUDIO (Quem Executa em Umuarama) */}
      <section
        id="studio-section"
        className="py-24 sm:py-32 px-5 sm:px-8 lg:px-12 border-b border-white/[0.08]"
      >
        <div className="max-w-[1440px] mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16">
          <div className="lg:col-span-5 space-y-5">
            <p className="font-mono text-xs uppercase tracking-[0.16em] text-[#45B8E8]">
              O Estúdio &amp; Oficina · Zona V
            </p>
            <h2 className="font-display text-3xl sm:text-5xl font-light text-white tracking-[-0.03em] leading-[1.08]">
              Medida conferida no local por quem instala.
            </h2>
          </div>

          <div className="lg:col-span-7 space-y-8">
            <p className="text-base sm:text-lg text-[#ADB8C2] leading-relaxed font-light">
              Desde 2018 na Av. Rio Grande do Norte, 5543 em Umuarama, Diego e Jonathan acompanham
              diretamente cada obra — do levantamento de prumo e nível até a usinagem de ACM,
              montagem de esquadrias em oficina própria e pedido de têmpera industrial a 650°C.
              Sem intermediários e sem surpresas no fechamento do vão.
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 pt-6 border-t border-white/10">
              <div className="space-y-2">
                <Compass className="w-5 h-5 text-[#45B8E8]" />
                <h3 className="font-display text-base font-bold text-white">
                  Precisão Milimétrica
                </h3>
                <p className="text-xs text-[#ADB8C2]/85 leading-relaxed">
                  Vidro temperado não pode ser cortado após sair do forno industrial. A medição
                  técnica local elimina folgas e desalinhamentos.
                </p>
              </div>
              <div className="space-y-2">
                <ShieldCheck className="w-5 h-5 text-[#45B8E8]" />
                <h3 className="font-display text-base font-bold text-white">
                  Escopo Transparente
                </h3>
                <p className="text-xs text-[#ADB8C2]/85 leading-relaxed">
                  Executamos vidro, alumínio, ferragens mecânicas e ACM sob medida. Não trabalhamos
                  com automação motorizada ou sensores em portas.
                </p>
              </div>
              <div className="space-y-2">
                <MapPin className="w-5 h-5 text-[#45B8E8]" />
                <h3 className="font-display text-base font-bold text-white">
                  Oficina em Umuarama
                </h3>
                <p className="text-xs text-[#ADB8C2]/85 leading-relaxed">
                  Corte de barras de 6m, montagem de quadros, dobra de ACM e revisão de ferragens
                  direto na sede da Zona V.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 6. SEÇÃO COBERTURA REGIONAL (Umuarama e Noroeste do Paraná) */}
      <section
        id="cobertura-section"
        className="py-24 sm:py-28 px-5 sm:px-8 lg:px-12 border-b border-white/[0.08] bg-[#123B60]/35"
      >
        <div className="max-w-[1440px] mx-auto space-y-12">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
            <div className="max-w-2xl space-y-3">
              <p className="font-mono text-xs uppercase tracking-[0.16em] text-[#45B8E8]">
                Raio de Atendimento · Noroeste do Paraná
              </p>
              <h2 className="font-display text-3xl sm:text-5xl font-light text-white tracking-[-0.03em]">
                Umuarama e região — do Noroeste PR aos portos do Rio Paraná
              </h2>
            </div>
            <p className="text-sm text-[#ADB8C2]/85 max-w-md">
              Atendimento programado com frota adaptada para transporte vertical de chapas de
              vidro temperado, perfis de alumínio e bandejas de ACM.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {COVERAGE_TIERS.map((tier) => (
              <div
                key={tier.code}
                className="p-6 bg-[#123B60]/65 border border-[#ADB8C2]/20 rounded-[4px] flex flex-col justify-between gap-6"
              >
                <div className="space-y-3">
                  <span
                    className="font-mono text-[11px] uppercase tracking-[0.14em] block"
                    style={{ color: tier.accent }}
                  >
                    {tier.code}
                  </span>
                  <h3 className="font-display text-xl font-bold text-white">{tier.title}</h3>
                  <p className="text-xs text-[#ADB8C2]/90 leading-relaxed">{tier.places}</p>
                </div>

                <div className="pt-4 border-t border-white/10 space-y-1 font-mono text-[11px]">
                  <p className="text-white">{tier.leadTime}</p>
                  <p className="text-[#ADB8C2]/70">{tier.rate}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 7. RODAPÉ EDITORIAL SILENCIOSO */}
      <footer className="py-16 sm:py-20 px-5 sm:px-8 lg:px-12 bg-[#151515] border-t-2 border-[#45B8E8]">
        <div className="max-w-[1440px] mx-auto space-y-12">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 pb-12 border-b border-white/10">
            <div className="space-y-4 max-w-xl">
              <p className="font-mono text-xs uppercase tracking-[0.16em] text-[#45B8E8]">
                Triagem Técnica Interna · Sem Redirecionamento Externo
              </p>
              <h2 className="font-display text-3xl sm:text-5xl font-light text-white tracking-[-0.03em]">
                Pronto para especificar sua obra?
              </h2>
            </div>

            <div className="flex flex-wrap gap-3">
              <button
                type="button"
                onClick={() => navigate('/servicos/revestimento-acm')}
                className="px-6 py-3.5 bg-[#45B8E8] hover:bg-[#F5F8FA] text-[#123B60] font-mono text-xs font-bold uppercase tracking-[0.1em] rounded-[3px] transition-colors cursor-pointer"
              >
                Simular Revestimento em ACM*
              </button>
              <button
                type="button"
                onClick={() => navigate('/servicos/box-para-banheiro')}
                className="px-6 py-3.5 border border-[#45B8E8]/45 hover:border-[#45B8E8] hover:bg-[#45B8E8]/10 text-[#EAEAEA] font-mono text-xs uppercase tracking-[0.1em] rounded-[3px] transition-colors cursor-pointer"
              >
                Simular Box para Banheiro*
              </button>
              <button
                type="button"
                onClick={() => navigate('/servicos/muro-de-vidro')}
                className="px-6 py-3.5 border border-[#45B8E8]/45 hover:border-[#45B8E8] hover:bg-[#45B8E8]/10 text-[#EAEAEA] font-mono text-xs uppercase tracking-[0.1em] rounded-[3px] transition-colors cursor-pointer"
              >
                Simular Muro de Vidro*
              </button>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-xs text-[#ADB8C2]/80 items-start">
            <div className="flex items-start gap-4">
              <div className="bg-white rounded-[4px] p-1.5 w-16 h-16 shrink-0 border border-[#ADB8C2]/30">
                <img
                  src={COMPANY_INFO.logoHorizontal}
                  alt="Vidraçaria Liderança"
                  className="w-full h-full object-contain"
                />
              </div>
              <div className="space-y-1.5">
                <p className="font-display text-sm font-bold text-white tracking-[0.12em]">
                  VIDRAÇARIA LIDERANÇA
                </p>
                <p>{COMPANY_INFO.address.full}</p>
                <p>Seg–Sex 08h–18h · Sáb 08h–12h · CNPJ 31.766.824/0001-09</p>
              </div>
            </div>

            <div className="space-y-1.5">
              <p className="font-mono text-[11px] uppercase tracking-[0.12em] text-[#45B8E8]">
                Acesso Rápido
              </p>
              <div className="flex flex-wrap gap-x-4 gap-y-1.5">
                <button
                  type="button"
                  onClick={() => navigate('/inicio')}
                  className="hover:text-[#45B8E8] transition-colors cursor-pointer"
                >
                  Home Institucional Clara
                </button>
                <button
                  type="button"
                  onClick={() => navigate('/servicos/revestimento-acm')}
                  className="hover:text-[#45B8E8] transition-colors cursor-pointer"
                >
                  Revestimento em ACM
                </button>
                <button
                  type="button"
                  onClick={() => navigate('/servicos/muro-de-vidro')}
                  className="hover:text-[#45B8E8] transition-colors cursor-pointer"
                >
                  Muro de Vidro
                </button>
                <button
                  type="button"
                  onClick={() => navigate('/servicos/box-para-banheiro')}
                  className="hover:text-[#45B8E8] transition-colors cursor-pointer"
                >
                  Box para Banheiro
                </button>
              </div>
            </div>

            <div className="space-y-1.5 md:text-right">
              <p className="font-mono text-[11px] uppercase tracking-[0.12em] text-[#45B8E8]">
                Atendimento Regional
              </p>
              <p>
                Projetos sob medida para residências, comércios e obras em Umuarama e Noroeste do
                Paraná. Fotografias de referência arquitetônica**.
              </p>
            </div>
          </div>

          <TechnicalDirectiveNotice variant="dark" className="pt-2" />
        </div>
      </footer>
    </div>
  );
};

export default HomeStudioTest;
