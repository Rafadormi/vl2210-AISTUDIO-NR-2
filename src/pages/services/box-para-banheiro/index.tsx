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
} from 'lucide-react';
import { getServiceBySlug, SERVICES_CATALOG } from '../../../domain/catalogData';
import { SPECIALTY_MEDIA_REGISTRY } from '../../../domain/specialtyMedia';
import { COMPANY_INFO } from '../../../domain/companyData';
import { applyPageSeo } from '../../../utils/seo';
import {
  HardwareSystemsCarousel,
  FluidSafetyAnatomy,
  BoxKinematicSimulator,
  BoxTriageBot,
  BoxModelVariant,
} from './BoxVisualizerStudio';
import { TechnicalDirectiveNotice } from '../../../components/TechnicalDirectiveNotice';
import { ModelTechnicalPreviewSvg, ModelTechnicalCode } from '../../../components/ModelTechnicalPreviewSvg';

interface PageProps {
  onNavigate: (route: string) => void;
}

interface BoxCatalogModel {
  id: string;
  modelCode: ModelTechnicalCode;
  variant: BoxModelVariant;
  category: ('elegance' | 'compactos' | 'piso-teto')[];
  kicker: string;
  title: string;
  description: string;
  specs: string;
}

const BOX_MODELS_DATA: BoxCatalogModel[] = [
  {
    id: 'box-padrao',
    modelCode: '01.01',
    variant: 'padrao',
    category: ['compactos'],
    kicker: 'Clássico · Mais Pedido no Brasil',
    title: 'Box Padrão (De Correr)',
    description:
      'Trilho superior fechado em alumínio anodizado (branco, preto fosco, brilhante ou champagne) com roldanas duplas embutidas e vedação anti-vazamento.',
    specs: 'Temperado 8mm · 1 Fixo + 1 Correr · Trilho Embutido',
  },
  {
    id: 'box-canto',
    modelCode: '01.05',
    variant: 'canto',
    category: ['compactos'],
    kicker: 'Otimização de Espaço · Quina 90°',
    title: 'Box de Canto (Em L)',
    description:
      'Ideal para banheiros quadrados ou chuveiros posicionados no canto. Duas folhas fixas laterais e duas portas de correr que se encontram em ângulo de 90°.',
    specs: 'Temperado 8mm · 2 Fixos + 2 Correr · Abertura Central no Vértice',
  },
  {
    id: 'box-articulado',
    modelCode: '01.06',
    variant: 'articulado',
    category: ['compactos'],
    kicker: 'Vãos Estreitos · Dobra em V',
    title: 'Box Articulado (Camarão)',
    description:
      'Sistema pantográfico com dobradiças em inox ou latão que recolhe as duas folhas dobradas contra a parede, liberando até 90% da passagem.',
    specs: 'Temperado 8mm · 2 Folhas Dobráveis · Ideal para Vãos de 70 a 95cm',
  },
  {
    id: 'box-elegance',
    modelCode: '01.04',
    variant: 'elegance',
    category: ['elegance'],
    kicker: 'Linha Arquitetura · Suítes',
    title: 'Roldanas Aparentes (Elegance)',
    description:
      'Roldanas maciças aparentes em Aço Inox 304 escovado ou preto fosco deslizando sobre varão estrutural superior. Design leve sem perfil fechado.',
    specs: 'Temperado 8mm · Roldana Inox 304 Maciça · Rolamento Blindado',
  },
  {
    id: 'box-piso-teto',
    modelCode: '01.12',
    variant: 'piso-teto',
    category: ['piso-teto', 'elegance'],
    kicker: 'Efeito Sauna · Fechamento Total',
    title: 'Box Piso ao Teto (Thermal)',
    description:
      'Fechamento contínuo do piso até o forro de gesso ou laje. Mantém o calor do banho dentro da área molhada e evita embaçar o espelho do banheiro.',
    specs: 'Temperado 10mm ou Laminado · Vedação Integral até o Teto',
  },
  {
    id: 'box-curvo',
    modelCode: '01.curvo',
    variant: 'curvo',
    category: ['elegance'],
    kicker: 'Exclusividade Orgânica',
    title: 'Box Vidro Curvo',
    description:
      'Vidro temperado termoformado em raio curvo contínuo, acompanhando cantos arredondados com deslize suave e aproveitamento ergonômico.',
    specs: 'Temperado Curvo Sob Medida · Trilho Radial · Projeto Especial',
  },
  {
    id: 'box-walkin',
    modelCode: '01.15',
    variant: 'walkin',
    category: ['elegance', 'piso-teto'],
    kicker: 'Painel Fixo Único · Sem Portas',
    title: 'Box Walk-in / Painel Fixo',
    description:
      'Apenas um painel fixo estrutural com perfil U discreto no piso e na parede, deixando a passagem livre sem portas ou roldanas móveis. Fácil de limpar.',
    specs: 'Temperado 8mm ou 10mm · Fixação Estrutural · Entrada Livre',
  },
];

const MOST_WANTED_UMUARAMA: {
  id: string;
  modelCode: ModelTechnicalCode;
  variant: BoxModelVariant;
  tag: string;
  title: string;
  description: string;
  footerMeta: string;
}[] = [
  {
    id: 'mw-padrao',
    modelCode: '01.01',
    variant: 'padrao',
    tag: 'Instalação Ágil em Umuarama',
    title: 'Box Padrão Incolor 8mm',
    description:
      'Perfis de alumínio em branco, preto fosco, brilhante ou champagne. O clássico resistente com vedação impecável e melhor custo-benefício.',
    footerMeta: 'Melhor custo-benefício',
  },
  {
    id: 'mw-elegance',
    modelCode: '01.04',
    variant: 'elegance',
    tag: 'Mais vendido em suítes',
    title: 'Box Elegance Roldanas Inox',
    description:
      'Ferragens em aço inox 304 maciço escovado ou preto fosco. Vidro temperado 8mm incolor, fumê ou verde.',
    footerMeta: 'Sob medida rápida',
  },
  {
    id: 'mw-piso-teto',
    modelCode: '01.12',
    variant: 'piso-teto',
    tag: 'Projeto de Alto Padrão',
    title: 'Box Piso ao Teto Float',
    description:
      'Fechamento até o forro com opções em vidro Incolor, Fumê, Acidato ou Canelado. Isolamento térmico que retém o vapor do banho.',
    footerMeta: 'Linha Arquitetura',
  },
];

export const BoxParaBanheiroPage: React.FC<PageProps> = ({ onNavigate }) => {
  const service = getServiceBySlug('box-para-banheiro')!;
  const boxMedia = SPECIALTY_MEDIA_REGISTRY['box-para-banheiro'];
  const crossNavServices = [
    SERVICES_CATALOG.find((s) => s.slug === 'revestimento-acm')!,
    SERVICES_CATALOG.find((s) => s.slug === 'muro-de-vidro')!,
    SERVICES_CATALOG.find((s) => s.slug === 'espelhos-sob-medida')!,
    SERVICES_CATALOG.find((s) => s.slug === 'fechamento-de-sacada')!,
  ].filter(Boolean);
  const [activeFilter, setActiveFilter] = useState<
    'todos' | 'elegance' | 'compactos' | 'piso-teto'
  >('todos');
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(0);

  // Estado que controla qual modelo está aberto em "Vista 3D / Planta" dentro do próprio card
  const [cardSimulatingId, setCardSimulatingId] = useState<string | null>(null);

  // Estado que controla o modelo ativo no Bot de Triagem Interno (sem ir para o WhatsApp)
  const [botModelVariant, setBotModelVariant] = useState<BoxModelVariant>('padrao');

  useEffect(() => {
    applyPageSeo({
      title: 'Box de Vidro sob Medida em Umuarama | Vidraçaria Liderança',
      description:
        'Box para banheiro sob medida em Umuarama e 41 cidades: Padrão, Canto em L 90°, Articulado Camarão, Elegance Roldanas Inox, Piso ao Teto e Walk-in. Norma ABNT NBR 14207.',
      path: '/servicos/box-para-banheiro',
      serviceName: service.shortName,
      faqs: service.faqs,
    });
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [service]);

  const filteredModels = BOX_MODELS_DATA.filter((item) => {
    if (activeFilter === 'todos') return true;
    return item.category.includes(activeFilter);
  });

  const scrollToSection = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  /**
   * Aciona o Bot de Triagem na própria página (NUNCA redireciona para o WhatsApp externo)
   * e já carrega a simulação específica do modelo clicado (ex: Canto em L 90°, Camarão, etc.)
   */
  const handleOpenBotWithModel = (variant: BoxModelVariant) => {
    setBotModelVariant(variant);
    scrollToSection('bot-triagem-box');
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -10 }}
      transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
      className="font-lumina bg-[#F5F8FA] text-[#123B60] antialiased selection:bg-[#45B8E8] selection:text-[#123B60]"
    >
      {/* Barra Sub-Navegação Contextual da Página de Box */}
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
            <span className="text-[#343D46]">Especialidades</span>
            <ChevronRight className="w-3.5 h-3.5 text-[#ADB8C2]" />
            <span className="font-bold text-[#123B60]" aria-current="page">
              Box para Banheiro
            </span>
          </nav>

          <div className="hidden md:flex items-center gap-6 text-xs font-semibold text-[#343D46]">
            <button
              type="button"
              onClick={() => scrollToSection('seguranca-abnt')}
              className="hover:text-[#123B60] transition-colors cursor-pointer whitespace-nowrap"
            >
              Sistemas de Roldanas &amp; Segurança
            </button>
            <button
              type="button"
              onClick={() => scrollToSection('modelos')}
              className="hover:text-[#123B60] transition-colors cursor-pointer whitespace-nowrap"
            >
              7 Tipos de Box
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
              onClick={() => scrollToSection('bot-triagem-box')}
              className="text-[#123B60] font-bold hover:text-[#45B8E8] transition-colors cursor-pointer whitespace-nowrap flex items-center gap-1.5"
            >
              <Bot className="w-3.5 h-3.5 text-[#45B8E8]" />
              <span>Simulador &amp; Bot de Orçamento</span>
            </button>
          </div>
        </div>
      </div>

      {/* 1. HERO SECTION (Dual-Column Editorial + Imagem Hero 16:9 + Diretriz VL) */}
      <section className="w-full bg-[#F5F8FA] py-10 lg:py-16 overflow-hidden relative">
        <div
          aria-hidden="true"
          className="absolute -top-40 -right-40 w-96 h-96 rounded-full bg-[#45B8E8]/12 blur-3xl pointer-events-none"
        />
        <div className="w-full max-w-[1440px] mx-auto px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
            {/* Left Content Column */}
            <div className="lg:col-span-6 flex flex-col justify-center items-start gap-5 z-10">
              <div className="flex flex-wrap items-center gap-2 text-xs font-bold uppercase tracking-[0.06em] text-[#123B60]">
                <span className="text-[#45B8E8]">●</span>
                <span>Vidraçaria Liderança</span>
                <span aria-hidden="true">·</span>
                <span className="text-[#343D46]">Umuarama e 41 Cidades</span>
              </div>

              <h1 className="text-[36px] sm:text-[44px] lg:text-[54px] font-bold text-[#123B60] tracking-[-0.03em] leading-[1.1] text-balance">
                Box de Vidro sob Medida para o seu Banheiro
              </h1>

              <p className="text-base sm:text-[18px] sm:leading-[28px] text-[#343D46] max-w-xl">
                Vidro temperado certificado de{' '}
                <strong className="text-[#123B60] font-semibold">8mm e 10mm</strong>,
                perfis em alumínio anodizado ou roldanas em Aço Inox 304, e medida conferida
                no local por Diego e Jonathan.
              </p>

              {/* Nota Técnica Obrigatória imediatamente antes do botão de simulação/orçamento */}
              <TechnicalDirectiveNotice compact className="w-full max-w-xl" />

              {/* CTAs (100% internos na página — abrem o Bot de Triagem ou exploram modelos) */}
              <div className="flex flex-wrap items-center gap-4 pt-1 w-full sm:w-auto">
                <button
                  type="button"
                  onClick={() => handleOpenBotWithModel('padrao')}
                  className="inline-flex items-center justify-center gap-2 bg-[#123B60] hover:bg-[#343D46] text-[#FFFFFF] font-semibold text-[15px] px-7 py-3.5 rounded-lg transition-all shadow-[0_8px_24px_rgba(18,59,96,0.22)] w-full sm:w-auto text-center cursor-pointer whitespace-nowrap"
                >
                  <Bot className="w-5 h-5 text-[#45B8E8]" />
                  <span>Simular Meu Box Agora</span>
                </button>

                <button
                  type="button"
                  onClick={() => scrollToSection('modelos')}
                  className="inline-flex items-center justify-center gap-2 bg-[#FFFFFF] hover:bg-[#F5F8FA] text-[#123B60] border border-[#ADB8C2] font-semibold text-[15px] px-6 py-3.5 rounded-lg shadow-xs transition-all w-full sm:w-auto text-center cursor-pointer whitespace-nowrap"
                >
                  <span>Explorar os 7 Modelos</span>
                  <ArrowDown className="w-4 h-4 text-[#123B60]" />
                </button>
              </div>
            </div>

            {/* Right Architectural Visual Column (Hero 16:9 Panorâmica) */}
            <div className="lg:col-span-6 relative flex flex-col justify-center">
              <div className="relative w-full aspect-[16/9] rounded-2xl overflow-hidden shadow-[0_16px_40px_-6px_rgba(18,59,96,0.16)] bg-[#123B60] border border-[#ADB8C2]/40">
                <img
                  src={boxMedia.heroImageUrl}
                  alt={boxMedia.alt}
                  className="w-full h-full object-cover object-right"
                />

                <div className="absolute bottom-3 left-3 right-3 sm:right-auto sm:max-w-md bg-[#FFFFFF]/95 backdrop-blur-md p-3.5 rounded-xl shadow-lg border border-[#ADB8C2]/60 flex items-center gap-3">
                  <div className="w-9 h-9 rounded-lg bg-[#45B8E8]/18 flex items-center justify-center text-[#123B60] shrink-0">
                    <CheckCircle2 className="w-5 h-5 text-[#123B60]" />
                  </div>
                  <div className="flex flex-col min-w-0">
                    <span className="text-sm font-bold text-[#123B60] truncate">
                      Medição Técnica Gratuita no Local
                    </span>
                    <span className="text-[11px] text-[#343D46] truncate">
                      Vedação anti-vazamento · Instalação própria em Umuarama
                    </span>
                  </div>
                </div>
              </div>
              <p className="mt-2.5 text-[11px] text-[#343D46] flex items-center justify-between gap-2 px-1">
                <span>{boxMedia.provenanceLabel}</span>
                <span className="hidden sm:inline">{boxMedia.regionalCaption}</span>
              </p>
            </div>
          </div>

          {/* Barra Única de Indicadores */}
          <div className="mt-10 grid grid-cols-2 lg:grid-cols-4 gap-4 bg-[#FFFFFF] p-5 sm:p-6 rounded-2xl border border-[#ADB8C2]/60">
            <div className="flex flex-col">
              <span className="text-xl sm:text-2xl font-bold text-[#45B8E8] tabular-nums">
                +3.500
              </span>
              <span className="text-xs font-semibold text-[#343D46] mt-0.5">
                Boxes Instalados na Região
              </span>
            </div>
            <div className="flex flex-col">
              <span className="text-xl sm:text-2xl font-bold text-[#123B60] tabular-nums">
                ABNT NBR 14207
              </span>
              <span className="text-xs font-semibold text-[#343D46] mt-0.5">
                Norma Técnica de Segurança em Box
              </span>
            </div>
            <div className="flex flex-col">
              <span className="text-xl sm:text-2xl font-bold text-[#45B8E8] tabular-nums">
                2 Anos
              </span>
              <span className="text-xs font-semibold text-[#343D46] mt-0.5">
                Garantia Real de Ferragens e Vedação
              </span>
            </div>
            <div className="flex flex-col">
              <span className="text-xl sm:text-2xl font-bold text-[#123B60] tabular-nums">
                7–12 Dias Úteis
              </span>
              <span className="text-xs font-semibold text-[#343D46] mt-0.5">
                Prazo Médio com Medida no Local
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* 2. BLOCO DE CONFIANÇA & SEGURANÇA (Carrossel de Roldanas + Raio-X Fluido) */}
      <section
        id="seguranca-abnt"
        className="w-full bg-[#FFFFFF] py-16 lg:py-20 border-y border-[#ADB8C2]/40"
      >
        <div className="w-full max-w-[1440px] mx-auto px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
            {/* Coluna Esquerda: Carrossel Comparativo de Roldanas */}
            <div className="lg:col-span-5 order-2 lg:order-1">
              <HardwareSystemsCarousel />
            </div>

            {/* Coluna Direita: Segurança NBR 14207 + Raio-X Técnico Fluido */}
            <div className="lg:col-span-7 order-1 lg:order-2">
              <div className="bg-[#F5F8FA] p-7 sm:p-10 rounded-2xl shadow-[0_4px_20px_-2px_rgba(18,59,96,0.06)] border border-[#ADB8C2]/60 flex flex-col gap-4">
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <div className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded bg-[#123B60] text-[#FFFFFF] text-[11px] uppercase tracking-[0.08em] font-bold">
                    <Shield className="w-3.5 h-3.5 text-[#45B8E8]" />
                    <span>Vidro Temperado Certificado NBR 14207</span>
                  </div>
                  <span className="text-[11px] font-bold uppercase tracking-[0.08em] text-[#123B60]">
                    Padrão Industrial de Segurança
                  </span>
                </div>

                <h2 className="text-2xl sm:text-[28px] font-semibold text-[#123B60] tracking-[-0.02em] leading-snug">
                  Segurança Absoluta para sua Casa &amp; Família
                </h2>

                <p className="text-[15px] leading-relaxed text-[#343D46]">
                  Nosso vidro temperado passa por choque térmico controlado a{' '}
                  <strong className="text-[#123B60] font-semibold tabular-nums">
                    650°C
                  </strong>{' '}
                  que o torna{' '}
                  <strong className="text-[#123B60] font-semibold">
                    até 5x mais resistente que o vidro comum
                  </strong>
                  . Ao lado você pode comparar os{' '}
                  <strong className="text-[#123B60] font-semibold">
                    3 sistemas de roldanas
                  </strong>{' '}
                  (Inox aparente, Trilho embutido tradicional e Estilo Celeiro) e abaixo
                  inspecionar cada camada de proteção:
                </p>

                <FluidSafetyAnatomy />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 3. CATÁLOGO DOS 7 MODELOS DE BOX (Desenho Técnico SVG + Simulação Individual 3D/Planta) */}
      <section id="modelos" className="w-full bg-[#F5F8FA] py-16 lg:py-24">
        <div className="w-full max-w-[1440px] mx-auto px-6 lg:px-8">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
            <div className="max-w-xl">
              <span className="text-xs font-bold uppercase tracking-[0.08em] text-[#123B60]">
                Catálogo Completo de Tipologias
              </span>
              <h2 className="text-3xl sm:text-[40px] font-bold text-[#123B60] tracking-[-0.025em] leading-tight mt-1">
                Encontre o Box Ideal para o seu Espaço
              </h2>
              <p className="text-[15px] text-[#343D46] mt-2">
                Clique em <strong className="text-[#123B60]">Ver Planta &amp; 3D</strong> em
                qualquer card para ver a planta baixa e a abertura exata daquele modelo, ou
                clique em <strong className="text-[#123B60]">Orçar este modelo</strong> para
                abrir o filtro abaixo.
              </p>
            </div>

            {/* Filtros Funcionais */}
            <div
              role="tablist"
              aria-label="Filtrar modelos de box por categoria"
              className="flex flex-wrap gap-2 bg-[#FFFFFF] border border-[#ADB8C2]/60 p-1.5 rounded-xl self-start lg:self-auto"
            >
              {[
                { id: 'todos', label: 'Todos os Modelos (7)' },
                { id: 'elegance', label: 'Linha Elegance' },
                { id: 'compactos', label: 'Compactos' },
                { id: 'piso-teto', label: 'Piso ao Teto' },
              ].map((tab) => {
                const isActive = activeFilter === tab.id;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    onClick={() =>
                      setActiveFilter(
                        tab.id as 'todos' | 'elegance' | 'compactos' | 'piso-teto'
                      )
                    }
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

          {/* Grid Uniforme dos 7 Modelos */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {filteredModels.map((model) => {
              const isSimulatingThisCard = cardSimulatingId === model.id;

              return (
                <div
                  key={model.id}
                  className="bg-[#FFFFFF] rounded-2xl overflow-hidden shadow-[0_4px_20px_-2px_rgba(18,59,96,0.05)] hover:shadow-[0_16px_40px_-6px_rgba(18,59,96,0.12)] border border-[#ADB8C2]/60 transition-all flex flex-col group"
                >
                  <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#F5F8FA]">
                    {!isSimulatingThisCard ? (
                      <ModelTechnicalPreviewSvg
                        modelCode={model.modelCode}
                        title={model.title}
                      />
                    ) : (
                      <BoxKinematicSimulator
                        variant={model.variant}
                        glassColor="incolor"
                        hardwareColor={model.variant === 'elegance' ? 'inox' : 'preto'}
                        openPercent={60}
                      />
                    )}

                    {/* Botão para alternar entre Desenho Técnico 4:3 e Geometria 3D + Planta Baixa */}
                    <button
                      type="button"
                      onClick={() =>
                        setCardSimulatingId(isSimulatingThisCard ? null : model.id)
                      }
                      className="absolute top-3 right-3 z-10 inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#123B60]/90 hover:bg-[#45B8E8] hover:text-[#123B60] text-[#FFFFFF] text-[11px] font-bold backdrop-blur-md border border-[#ADB8C2]/40 transition-colors cursor-pointer whitespace-nowrap"
                    >
                      <Eye className="w-3.5 h-3.5" />
                      <span>
                        {isSimulatingThisCard ? 'Ver Desenho' : 'Ver Planta & 3D'}
                      </span>
                    </button>
                  </div>

                  <div className="p-6 flex flex-col flex-1 justify-between gap-4">
                    <div>
                      <span className="text-[11px] font-bold uppercase tracking-[0.06em] text-[#45B8E8] bg-[#123B60] px-2 py-0.5 rounded inline-block">
                        {model.kicker}
                      </span>
                      <h3 className="text-[18px] font-bold text-[#123B60] mt-2">
                        {model.title}
                      </h3>
                      <p className="text-[13px] text-[#343D46] mt-2 leading-relaxed">
                        {model.description}
                      </p>
                    </div>

                    <div className="pt-3 border-t border-[#ADB8C2]/40 space-y-3">
                      <div className="text-[11px] text-[#343D46] font-medium">
                        {model.specs}
                      </div>

                      <button
                        type="button"
                        onClick={() => handleOpenBotWithModel(model.variant)}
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
        className="w-full bg-[#123B60] text-[#FFFFFF] py-16 lg:py-24 relative overflow-hidden"
      >
        <div
          aria-hidden="true"
          className="absolute top-0 right-1/4 w-96 h-96 rounded-full bg-[#45B8E8]/12 blur-[100px] pointer-events-none"
        />

        <div className="w-full max-w-[1440px] mx-auto px-6 lg:px-8 relative z-10">
          <div className="flex flex-col items-center text-center max-w-2xl mx-auto mb-14">
            <span className="text-xs font-bold uppercase tracking-[0.08em] text-[#45B8E8] mb-2">
              Pronta-Entrega &amp; Alta Demanda
            </span>
            <h2 className="text-3xl sm:text-[40px] font-bold text-[#FFFFFF] tracking-[-0.025em]">
              Os Mais Procurados em Umuarama
            </h2>
            <p className="text-[15px] text-[#F5F8FA]/90 mt-2 leading-relaxed">
              Configurações testadas e aprovadas em residências e obras de Umuarama com
              instalação rápida e garantia de fábrica.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16">
            {MOST_WANTED_UMUARAMA.map((card) => (
              <div
                key={card.id}
                className="bg-[#FFFFFF]/8 backdrop-blur-md p-6 rounded-2xl border border-[#ADB8C2]/25 flex flex-col justify-between hover:bg-[#FFFFFF]/12 transition-all"
              >
                <div>
                  <div className="w-full aspect-[4/3] rounded-xl overflow-hidden mb-5 bg-[#0D2B47] border border-[#ADB8C2]/25">
                    <ModelTechnicalPreviewSvg
                      modelCode={card.modelCode}
                      title={card.title}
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
                  <span className="text-xs font-semibold text-[#ADB8C2]">
                    {card.footerMeta}
                  </span>
                  <button
                    type="button"
                    onClick={() => handleOpenBotWithModel(card.variant)}
                    className="text-xs font-bold text-[#45B8E8] hover:text-[#FFFFFF] inline-flex items-center gap-1 transition-colors cursor-pointer whitespace-nowrap"
                  >
                    <span>Simular este modelo</span>
                    <ChevronRight className="w-4 h-4" />
                  </button>
                </div>
              </div>
            ))}
          </div>

          {/* Action Box Banner (Sem ir para o WhatsApp — aciona o Bot de Triagem abaixo) */}
          <div className="w-full bg-[#FFFFFF]/10 backdrop-blur-xl p-8 lg:p-12 rounded-2xl border border-[#45B8E8]/35 flex flex-col lg:flex-row items-center justify-between gap-8 shadow-2xl">
            <div className="flex flex-col gap-2 text-center lg:text-left max-w-xl">
              <div className="text-[11px] font-bold uppercase tracking-[0.08em] text-[#45B8E8]">
                Triagem Rápida Online · Vidraçaria Liderança
              </div>
              <h3 className="text-2xl sm:text-[28px] font-bold text-[#FFFFFF] tracking-tight">
                Quer saber a especificação ideal para o seu banheiro?
              </h3>
              <p className="text-[15px] text-[#F5F8FA]/90 leading-relaxed">
                Use nosso simulador interativo logo abaixo para testar a abertura do seu
                modelo (Canto em L, Camarão, Padrão ou Elegance) e responder às perguntas
                rápidas do nosso filtro.
              </p>
            </div>

            <div className="flex flex-col gap-3 shrink-0 w-full lg:w-auto lg:max-w-md">
              <TechnicalDirectiveNotice variant="dark" compact />
              <button
                type="button"
                onClick={() => scrollToSection('bot-triagem-box')}
                className="w-full inline-flex items-center justify-center gap-2.5 bg-[#45B8E8] hover:bg-[#F5F8FA] text-[#123B60] font-bold text-base px-8 py-4 rounded-xl shadow-[0_8px_30px_rgba(69,184,232,0.3)] transition-all text-center cursor-pointer whitespace-nowrap"
              >
                <Bot className="w-5 h-5" />
                <span>Iniciar Filtro de Orçamento</span>
              </button>
            </div>
          </div>

          {/* Trust Line */}
          <div className="flex flex-wrap items-center justify-center gap-6 sm:gap-10 text-center pt-10 text-xs font-semibold text-[#ADB8C2]">
            <span className="flex items-center gap-1.5">
              <MapPin className="w-4 h-4 text-[#45B8E8]" />
              {COMPANY_INFO.address.street} · Umuarama - PR (41 Cidades)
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
        </div>
      </section>

      {/* 5. BOT DE TRIAGEM E SIMULAÇÃO TÉCNICA (100% Interno na Página - Sem Redirecionar ao WhatsApp) */}
      <BoxTriageBot
        selectedModelVariant={botModelVariant}
        onChangeModelVariant={setBotModelVariant}
      />

      {/* 6. PERGUNTAS FREQUENTES (FAQ) SOBRE BOX PARA BANHEIRO */}
      <section
        id="duvidas-frequentes"
        className="py-16 lg:py-20 max-w-5xl mx-auto px-6 lg:px-8 space-y-8"
      >
        <div className="text-center max-w-2xl mx-auto">
          <span className="text-xs font-bold uppercase tracking-[0.08em] text-[#123B60]">
            Tire suas Dúvidas Técnicas
          </span>
          <h2 className="text-2xl sm:text-3xl font-bold text-[#123B60] mt-1">
            Perguntas Frequentes sobre Box para Banheiro
          </h2>
          <p className="text-sm text-[#343D46] mt-1.5">
            Especificações de segurança, prazos de têmpera e manutenção preventiva.
          </p>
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
                      <p className="pt-3 text-sm text-[#343D46] leading-relaxed">
                        {faq.answer}
                      </p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>
      </section>

      {/* 7. EXPLORE OUTRAS ESPECIALIDADES (Destaque Comercial para Revestimento em ACM + Muro de Vidro) */}
      <section className="w-full bg-[#FFFFFF] border-t border-[#ADB8C2]/50 py-14">
        <div className="w-full max-w-[1440px] mx-auto px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
            <div>
              <span className="text-xs font-bold uppercase tracking-[0.08em] text-[#123B60]">
                Portfólio Completo · 15 Especialidades Sob Medida
              </span>
              <h2 className="text-2xl sm:text-3xl font-bold text-[#123B60] tracking-tight mt-1">
                Conheça Também Outras Soluções da Liderança
              </h2>
            </div>
            <button
              type="button"
              onClick={() => onNavigate('/test-home')}
              className="inline-flex items-center gap-2 text-xs font-bold text-[#123B60] hover:text-[#45B8E8] transition-colors cursor-pointer whitespace-nowrap"
            >
              <span>Ver Vitrine Editorial das 15 Especialidades</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {crossNavServices.map((item) => {
              const itemMedia = SPECIALTY_MEDIA_REGISTRY[item.slug];
              const isAcm = item.slug === 'revestimento-acm';
              return (
                <button
                  key={item.slug}
                  type="button"
                  onClick={() => onNavigate(`/servicos/${item.slug}`)}
                  className={`group text-left bg-[#F5F8FA] rounded-xl overflow-hidden border transition-all flex flex-col justify-between cursor-pointer ${
                    isAcm
                      ? 'border-[#45B8E8] shadow-[0_8px_24px_-6px_rgba(69,184,232,0.2)] hover:border-[#123B60]'
                      : 'border-[#ADB8C2]/60 hover:border-[#123B60] hover:shadow-md'
                  }`}
                >
                  <div>
                    <div className="aspect-[16/10] w-full overflow-hidden bg-[#123B60]">
                      <img
                        src={itemMedia.imageUrl}
                        alt={itemMedia.alt}
                        loading="lazy"
                        className="w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-500"
                      />
                    </div>
                    <div className="p-4 space-y-1.5">
                      <div className="flex items-center justify-between gap-2 text-[11px] font-bold uppercase tracking-[0.06em]">
                        <span className={isAcm ? 'text-[#45B8E8] bg-[#123B60] px-1.5 py-0.5 rounded' : 'text-[#123B60]'}>
                          {item.indexNumber} · {isAcm ? 'Carro-Chefe' : 'Sob Medida'}
                        </span>
                        <span className="text-[#343D46] font-normal normal-case tracking-normal text-[10px]">
                          IA ilustrativa
                        </span>
                      </div>
                      <h3 className="text-base font-bold text-[#123B60] group-hover:text-[#45B8E8] transition-colors">
                        {item.shortName}
                      </h3>
                      <p className="text-xs text-[#343D46] line-clamp-2 leading-relaxed">
                        {item.heroSubtitle}
                      </p>
                    </div>
                  </div>
                  <div className="px-4 py-3 border-t border-[#ADB8C2]/40 flex items-center justify-between text-xs font-bold text-[#123B60]">
                    <span>Abrir simulador</span>
                    <ArrowRight className="w-3.5 h-3.5 text-[#45B8E8] group-hover:translate-x-0.5 transition-transform" />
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

export default BoxParaBanheiroPage;
