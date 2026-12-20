import React, { useEffect, useRef, useState } from 'react';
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
import { getServiceBySlug } from '../../../domain/catalogData';
import { SPECIALTY_MEDIA_REGISTRY } from '../../../domain/specialtyMedia';
import { SPECIALTY_PAGE_CONFIGS, SpecialtyModelCard } from '../../../domain/specialtyConfigs';
import { applyPageSeo } from '../../../utils/seo';
import { useQuoteCart } from '../../../context/QuoteCartContext';
import {
  ModelTechnicalPreviewSvg,
  type ModelTechnicalCode,
} from '../../../components/ModelTechnicalPreviewSvg';
import { SpecialtyKinematicSimulator } from '../../../components/SpecialtyVisualizers';
import {
  ModelVariationCarouselModal,
  type CarouselModelItem,
  type ModelVariationSlide,
} from '../../../components/ModelVariationCarouselModal';
import { TechnicalDirectiveNotice } from '../../../components/TechnicalDirectiveNotice';
import { TechnicalQuoteCart } from '../../../components/TechnicalQuoteCart';
import { useServiceScrollTrigger } from '../../../hooks/useMobileScrollTrigger';

// Fotos arquitetônicas base e prioritárias existentes de 06 · Portas de Vidro
import portaCorrerBaseImg from '../../../assets/images/porta_01_correr_1797557343814.jpg';
import portaPivotanteBaseImg from '../../../assets/images/porta_02_pivotante_1797557344935.jpg';
import portaGiroBaseImg from '../../../assets/images/porta_03_giro_1797557346530.jpg';
import portaRolldoorBaseImg from '../../../assets/images/porta_04_rolldoor_1797557346388.jpg';
import portaEsquadriaBaseImg from '../../../assets/images/porta_05_esquadria_1797557345998.jpg';
import portaFerragensImg from '../../../assets/images/porta_06_ferragens_1797557347295.jpg';

import porta01VarandaImg from '../../../assets/images/porta_01_varanda_integrada_1797611604110.jpg';
import porta034FolhasImg from '../../../assets/images/porta_03_4folhas_central_1797611605753.jpg';
import porta07RollDoorInoxImg from '../../../assets/images/porta_07_roll_door_inox_1797611604752.jpg';
import porta09GiroBandeiraImg from '../../../assets/images/porta_09_giro_bandeira_1797611606075.jpg';
import porta10PivotanteEntradaImg from '../../../assets/images/porta_10_pivotante_entrada_1797611605968.jpg';
import porta12CamaraoGourmetImg from '../../../assets/images/porta_12_camarao_gourmet_1797611606287.jpg';

// 9 novas capas arquitetônicas regionais (4:3) fechando 16/16 modelos de Portas de Vidro
import porta0602CapaImg from '../../../assets/images/porta_0602_capa_1797621239913.jpg';
import porta0605CapaImg from '../../../assets/images/porta_0605_capa_1797621243296.jpg';
import porta0606CapaImg from '../../../assets/images/porta_0606_capa_1797621243324.jpg';
import porta0608CapaImg from '../../../assets/images/porta_0608_capa_1797621243169.jpg';
import porta0610CapaImg from '../../../assets/images/porta_0610_capa_1797621243860.jpg';
import porta0612CapaImg from '../../../assets/images/porta_0612_capa_1797621244994.jpg';
import porta0613CapaImg from '../../../assets/images/porta_0613_capa_1797621265978.jpg';
import porta0615CapaImg from '../../../assets/images/porta_0615_capa_1797621267867.jpg';
import porta0616CapaImg from '../../../assets/images/porta_0616_capa_1797621267933.jpg';

// Variações complementares (3/3 fotos no carrossel dos 7 modelos principais)
import porta0603Var3Img from '../../../assets/images/porta_0603_var3_1797621268416.jpg';
import porta0604Var2Img from '../../../assets/images/porta_0604_var2_1797621269550.jpg';
import porta0604Var3Img from '../../../assets/images/porta_0604_var3_1797621271183.jpg';
import porta0607Var3Img from '../../../assets/images/porta_0607_var3_1797621286933.jpg';
import porta0609Var3Img from '../../../assets/images/porta_0609_var3_1797621287440.jpg';
import porta0611Var3Img from '../../../assets/images/porta_0611_var3_1797621289155.jpg';
import porta0614Var2Img from '../../../assets/images/porta_0614_var2_1797621289020.jpg';
import porta0614Var3Img from '../../../assets/images/porta_0614_var3_1797621289048.jpg';

interface PageProps {
  onNavigate: (route: string) => void;
}

const CONVERSATION_STEPS = [
  {
    number: '01',
    title: 'Conte sua ideia',
    description: 'Fale sobre o seu espaço, foto do vão e o tipo de abertura desejado.',
  },
  {
    number: '02',
    title: 'Defina os detalhes',
    description: 'Avaliamos as dimensões, o vidro de segurança e os perfis compatíveis.',
  },
  {
    number: '03',
    title: 'Solicite seu orçamento',
    description: 'Receba sua proposta detalhada após avaliação e medição técnica in loco.*',
  },
];

interface PortaGallerySlideSpec {
  imageUrl: string;
  imageAlt: string;
  shortLabel: string;
  title: string;
  caption: string;
}

interface PortaMediaBundle {
  coverImageUrl: string;
  coverImageAlt: string;
  coverLabel?: string;
  coverTitle?: string;
  extraSlides?: PortaGallerySlideSpec[];
}

const PORTA_MEDIA_BUNDLES: Record<string, PortaMediaBundle> = {
  '06.01': {
    coverImageUrl: portaCorrerBaseImg,
    coverImageAlt:
      'Porta de correr convencional 2 folhas em vidro temperado integrando ambientes internos com trilho em alumínio.',
    coverLabel: 'Vista Geral',
    coverTitle: 'Correr Convencional 2 Folhas — Integração de Ambientes',
    extraSlides: [
      {
        imageUrl: porta01VarandaImg,
        imageAlt:
          'Sala de estar integrada à varanda gourmet por porta de correr 2 folhas em vidro temperado e esquadria preto fosco.',
        shortLabel: 'Sala e Varanda',
        title: 'Integração Sala & Varanda Gourmet em Trilho Embutido',
        caption:
          'Deslizamento leve sem invadir a circulação interna, ideal para residências e apartamentos.',
      },
      {
        imageUrl: portaFerragensImg,
        imageAlt:
          'Detalhe técnico de puxador tubular em aço inox escovado, fechadura e trilho superior de porta de correr.',
        shortLabel: 'Ferragens Inox',
        title: 'Detalhe de Puxador Tubular Inox, Fechadura e Trilho Superior',
        caption:
          'Ferragens de precisão com acionamento suave, vedação alinhada e acabamento limpo pela face interna.',
      },
    ],
  },
  '06.02': {
    coverImageUrl: porta0602CapaImg,
    coverImageAlt:
      'Porta de correr convencional 3 folhas (2 fixas laterais e 1 móvel central) em esquadria grafite fosco vista do interior.',
    coverLabel: 'Abertura Central',
  },
  '06.03': {
    coverImageUrl: porta034FolhasImg,
    coverImageAlt:
      'Porta de correr 4 folhas com abertura central simétrica conectando sala contemporânea ao deck e jardim.',
    coverLabel: 'Abertura Central',
    coverTitle: 'Correr 4 Folhas (2F + 2M) — Abertura Simétrica Central',
    extraSlides: [
      {
        imageUrl: porta0603Var3Img,
        imageAlt:
          'Porta de correr 4 folhas em alumínio anodizado natural vista da sala voltada para varanda gourmet e gramado.',
        shortLabel: 'Sala & Gourmet',
        title: 'Integração Ampla Sala e Área Gourmet em Alumínio Natural',
        caption:
          'Duas folhas centrais deslizando sobre os fixos laterais com trilho inferior nivelado ao porcelanato.',
      },
      {
        imageUrl: portaCorrerBaseImg,
        imageAlt:
          'Configuração em trilho reforçado para portas deslizantes em vidro temperado de 10 mm.',
        shortLabel: 'Detalhe de Vão',
        title: 'Encontro Central Vedado e Deslizamento Estável',
        caption:
          'Roldanas blindadas e vedação perimetral por escovas para circulação fluida no dia a dia.',
      },
    ],
  },
  '06.04': {
    coverImageUrl: portaEsquadriaBaseImg,
    coverImageAlt:
      'Porta de correr 6 folhas para grandes vãos em esquadrias de alumínio grafite integrando sala e área externa.',
    coverLabel: 'Grande Vão',
    coverTitle: 'Correr 6 Folhas — Grandes Vãos em Esquadrias Sob Medida',
    extraSlides: [
      {
        imageUrl: porta0604Var2Img,
        imageAlt:
          'Porta de correr 6 folhas (3F + 3M) em esquadria preto fosco abrindo sala ampla para jardim residencial.',
        shortLabel: 'Sala & Jardim',
        title: 'Configuração 3F + 3M Integrando Sala e Jardim',
        caption:
          'Dimensionamento estrutural de perfis e vidros conforme dimensões do vão e carga de vento (NBR 6123).',
      },
      {
        imageUrl: porta0604Var3Img,
        imageAlt:
          'Detalhe técnico dos três trilhos paralelos nivelados ao piso em porta de correr 6 folhas grafite fosco.',
        shortLabel: 'Trilhos Paralelos',
        title: 'Detalhe Técnico do Trilho Triplo Nivelado ao Piso',
        caption:
          'Sobreposição precisa das folhas em pistas múltiplas com escoamento e puxador vertical em inox.',
      },
    ],
  },
  '06.05': {
    coverImageUrl: porta0605CapaImg,
    coverImageAlt:
      'Porta de correr telescópica multi-trilhos em alumínio preto fosco estacionando folhas atrás do vidro fixo em área gourmet.',
    coverLabel: 'Multi-Trilhos',
  },
  '06.06': {
    coverImageUrl: porta0606CapaImg,
    coverImageAlt:
      'Porta de correr sem vidro fixo (0F + 1M) deslizando sobre parede clara em trilho superior anodizado natural.',
    coverLabel: 'Sobre Parede',
  },
  '06.07': {
    coverImageUrl: portaRolldoorBaseImg,
    coverImageAlt:
      'Porta Roll Door com roldanas aparentes em aço inox sobre tubo superior deixando o piso contínuo.',
    coverLabel: 'Roll Door Inox',
    coverTitle: 'Roll Door — Roldanas Aparentes & Piso Contínuo',
    extraSlides: [
      {
        imageUrl: porta07RollDoorInoxImg,
        imageAlt:
          'Detalhe técnico das roldanas aparentes AISI 304 escovadas e puxador tubular em porta Roll Door sem trilho no chão.',
        shortLabel: 'Detalhe Inox 304',
        title: 'Rodízios Aparentes em Aço Inox Escovado (50–100 kg/folha)',
        caption:
          'Ferragem instalada pela face interna com rolamentos blindados e amortecedores de fim de curso.',
      },
      {
        imageUrl: porta0607Var3Img,
        imageAlt:
          'Porta Roll Door com tubo e roldanas aparentes em preto fosco vista do interior com piso contínuo sem trilho.',
        shortLabel: 'Acabamento Preto',
        title: 'Versão Preto Fosco com Piso Contínuo sem Trilho Inferior',
        caption:
          'Visual limpo entre sala e área externa mantendo acessibilidade total e fácil limpeza do piso.',
      },
    ],
  },
  '06.08': {
    coverImageUrl: porta0608CapaImg,
    coverImageAlt:
      'Parede móvel suspensa deslizante-giratória 90 graus (HSW) com painéis recolhidos no canto e piso sem trilho.',
    coverLabel: 'Parede HSW 90°',
  },
  '06.09': {
    coverImageUrl: portaGiroBaseImg,
    coverImageAlt:
      'Porta de giro 90 graus em vidro temperado com dobradiças reforçadas e fechadura lateral.',
    coverLabel: 'Giro 90°',
    coverTitle: 'Porta de Abrir / Giro 90° — Vedação e Praticidade',
    extraSlides: [
      {
        imageUrl: porta09GiroBandeiraImg,
        imageAlt:
          'Acesso corporativo com porta de giro em vidro temperado, bandeira fixa superior e mola hidráulica de piso.',
        shortLabel: 'Com Bandeira',
        title: 'Porta de Giro com Bandeira Superior e Mola Hidráulica',
        caption:
          'Excelente vedação para consultórios, escritórios e entradas com fechamento controlado.',
      },
      {
        imageUrl: porta0609Var3Img,
        imageAlt:
          'Porta de giro 90 graus abrindo para o interior junto à parede livre em escritório residencial.',
        shortLabel: 'Home Office',
        title: 'Abertura Interna Suave para Ambientes de Trabalho',
        caption:
          'Dobradiças laterais de precisão com folha abrindo para dentro sobre parede livre.',
      },
    ],
  },
  '06.10': {
    coverImageUrl: porta0610CapaImg,
    coverImageAlt:
      'Porta de giro 90 graus abrindo para dentro com visor fixo lateral (1F + 1M) em moldura preto fosco.',
    coverLabel: 'Giro + Visor 1F+1M',
  },
  '06.11': {
    coverImageUrl: portaPivotanteBaseImg,
    coverImageAlt:
      'Porta pivotante em vidro temperado com eixo vertical deslocado e puxador tubular em aço inox.',
    coverLabel: 'Pivotante Inox',
    coverTitle: 'Porta Pivotante — Eixo Vertical Deslocado e Presença Arquitetônica',
    extraSlides: [
      {
        imageUrl: porta10PivotanteEntradaImg,
        imageAlt:
          'Entrada residencial contemporânea com porta pivotante monumental piso-teto em vidro fumê e puxador longo inox.',
        shortLabel: 'Vidro Fumê',
        title: 'Entrada Social Piso-Teto em Vidro Fumê Temperado',
        caption:
          'Eixo vertical recuado com mola hidráulica calibrada e puxador tubular longo em aço inox.',
      },
      {
        imageUrl: porta0611Var3Img,
        imageAlt:
          'Hall residencial com porta pivotante em vidro incolor abrindo para o interior junto à parede livre.',
        shortLabel: 'Hall Incolor',
        title: 'Abertura Interna Suave com Transparência Total',
        caption:
          'Integração luminosa entre o hall e o jardim frontal mantendo rigor de ferragens e folgas.',
      },
    ],
  },
  '06.12': {
    coverImageUrl: porta0612CapaImg,
    coverImageAlt:
      'Porta dupla vai-e-vem bidirecional 180 graus em vidro temperado com molas hidráulicas de piso em clínica térrea.',
    coverLabel: 'Vai-e-Vem 180°',
  },
  '06.13': {
    coverImageUrl: porta0613CapaImg,
    coverImageAlt:
      'Portinhas de giro em vidro temperado fumê sob bancada de granito em área gourmet com dobradiças compactas inox.',
    coverLabel: 'Sob Bancada',
  },
  '06.14': {
    coverImageUrl: porta12CamaraoGourmetImg,
    coverImageAlt:
      'Porta articulada camarão sanfonada de 6 folhas dobrada lateralmente integrando cozinha gourmet e jardim.',
    coverLabel: 'Camarão Gourmet',
    coverTitle: 'Porta Articulada Camarão — Abertura Ampla em Zigue-Zague',
    extraSlides: [
      {
        imageUrl: porta0614Var2Img,
        imageAlt:
          'Porta articulada camarão 4 folhas em alumínio branco dobrada lateralmente integrando sala e varanda.',
        shortLabel: 'Branco 4 Folhas',
        title: 'Versão 4 Folhas em Alumínio Branco Dobrada Lateralmente',
        caption:
          'Recolhimento compacto em zigue-zague que amplia a integração entre sala, churrasqueira e jardim.',
      },
      {
        imageUrl: porta0614Var3Img,
        imageAlt:
          'Detalhe técnico das dobradiças articuladas em aço inox e carro guia superior da porta camarão em alumínio grafite.',
        shortLabel: 'Ferragem Articulada',
        title: 'Dobradiças Articuladas e Carro Guia Superior Reforçado',
        caption:
          'Conjunto articulado de alta carga garantindo alinhamento estável das folhas ao dobrar e fechar.',
      },
    ],
  },
  '06.15': {
    coverImageUrl: porta0615CapaImg,
    coverImageAlt:
      'Porta osciloparalela (1F + 1M) em alumínio branco com folha móvel tombada no topo para ventilação segura.',
    coverLabel: 'Osciloparalela',
  },
  '06.16': {
    coverImageUrl: porta0616CapaImg,
    coverImageAlt:
      'Porta social pivotante em ACM grafite fosco com visor vertical em vidro jateado e puxador longo inox.',
    coverLabel: 'ACM com Visor',
  },
};

export const PortasDeVidroPage: React.FC<PageProps> = ({ onNavigate }) => {
  const service = getServiceBySlug('portas-de-vidro')!;
  const config = SPECIALTY_PAGE_CONFIGS['portas-de-vidro'];
  const media = SPECIALTY_MEDIA_REGISTRY['portas-de-vidro'];
  const { preselectServiceModel } = useQuoteCart();

  const [heroImgFailed, setHeroImgFailed] = useState(false);
  const [bannerImgFailed, setBannerImgFailed] = useState(false);
  const [failedCardImages, setFailedCardImages] = useState<Record<string, boolean>>({});
  const [expandedSpecId, setExpandedSpecId] = useState<string | null>(null);
  const [activeCarouselModel, setActiveCarouselModel] = useState<CarouselModelItem | null>(null);
  const [selectedModel, setSelectedModel] = useState<SpecialtyModelCard>(config.models[0]);
  const [simFinishId, setSimFinishId] = useState<string>(config.finishOptions[0]?.id || 'incolor');
  const [simSecondaryId, setSimSecondaryId] = useState<string>(
    config.secondaryOptions[0]?.id || 'preto'
  );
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

  const handleSelectForQuote = (model: SpecialtyModelCard, targetId = 'orcador-portas') => {
    setSelectedModel(model);
    preselectServiceModel('portas-de-vidro', resolveCatalogModelLabel(model));
    scrollToSection(targetId);
  };

  const openCarouselForPorta = (model: SpecialtyModelCard) => {
    const modelCode = (model.code || '06.01') as ModelTechnicalCode;
    const bundle = PORTA_MEDIA_BUNDLES[modelCode];
    const slides: ModelVariationSlide[] = [];

    if (bundle?.coverImageUrl) {
      slides.push({
        id: `${model.id}-v1`,
        shortLabel: bundle.coverLabel || 'Referência Real',
        title: bundle.coverTitle || `${model.title} — Aplicação Arquitetônica`,
        caption: model.technicalDescription || model.description,
        kind: 'image',
        imageUrl: bundle.coverImageUrl,
        imageAlt: bundle.coverImageAlt || model.title,
      });
    } else {
      slides.push({
        id: `${model.id}-v1`,
        shortLabel: 'Projeto Técnico',
        title: `${model.title} — Esquema Arquitetônico`,
        caption: model.technicalDescription || model.description,
        kind: 'svg',
        svgCode: modelCode,
      });
    }

    if (bundle?.extraSlides && bundle.extraSlides.length >= 2) {
      bundle.extraSlides.slice(0, 2).forEach((extra, idx) => {
        slides.push({
          id: `${model.id}-v${idx + 2}`,
          shortLabel: extra.shortLabel,
          title: extra.title,
          caption: extra.caption,
          kind: 'image',
          imageUrl: extra.imageUrl,
          imageAlt: extra.imageAlt,
        });
      });
    } else {
      slides.push({
        id: `${model.id}-v2`,
        shortLabel: 'Simular Abertura',
        title: `Dinâmica de Abertura — ${model.title}`,
        caption:
          'Movimente o controle abaixo para testar o curso de abertura, sobreposição e vão livre.',
        kind: 'kinematic',
        kinematic: {
          family: 'porta',
          variant: model.simVariant,
          finishId: simFinishId,
          secondaryId: simSecondaryId,
          initialPercent: 60,
        },
      });

      slides.push({
        id: `${model.id}-v3`,
        shortLabel: 'Ficha ABNT',
        title: 'Especificações ABNT, Vidros e Ferragens',
        caption:
          'Parâmetros de engenharia definidos na medição técnica presencial in loco em Umuarama e região.*',
        kind: 'technical',
        technical: {
          eyebrow: model.kicker,
          headline: model.title,
          highlights: [
            {
              label: 'Normas ABNT',
              value: model.abntRef || 'ABNT NBR 7199:2025 · NBR 10821',
            },
            {
              label: 'Vidro Recomendado',
              value: model.glassSpec || 'Vidro temperado 8 mm / 10 mm sob medida',
            },
            {
              label: 'Ferragens e Perfis',
              value:
                model.hardwareSpec || 'Esquadrias de alumínio sob medida conforme projeto',
            },
            {
              label: 'Observações de Vão',
              value: model.restrictions || model.specs,
            },
          ],
        },
      });
    }

    setActiveCarouselModel({
      id: model.id,
      codeTag: model.kicker,
      title: model.title,
      subtitle: model.specs,
      simVariant: model.simVariant,
      fallbackFamily: 'porta',
      fallbackSvgCode: modelCode,
      slides,
    });
  };

  return (
    <motion.div
      ref={pageRef}
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.25 }}
      className="bg-[#F5F8FA] text-[#343D46]"
    >
      {/* Breadcrumb (Padrão Editorial Guarda-Corpo & Sacada) */}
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
              Portas de Vidro
            </span>
          </nav>

          <button
            type="button"
            onClick={() => scrollToSection('simulador-portas')}
            className="hidden sm:inline-flex items-center gap-1.5 font-semibold text-[#123B60] hover:text-[#45B8E8] transition-colors cursor-pointer"
          >
            <SlidersHorizontal className="w-3.5 h-3.5 text-[#45B8E8]" />
            <span>Simulador &amp; Orçamento</span>
          </button>
        </div>
      </div>

      {/* 1. CABEÇALHO HERO PANORÂMICO (16:9) */}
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

          {/* Scrim Direcional Navy #123B60 (Vertical Mobile / Lateral Desktop) */}
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-[linear-gradient(180deg,rgba(18,59,96,0.92)_0%,rgba(18,59,96,0.78)_55%,rgba(18,59,96,0.95)_100%)] md:bg-[linear-gradient(90deg,rgba(18,59,96,0.96)_0%,rgba(18,59,96,0.75)_45%,rgba(18,59,96,0.15)_100%)]"
          />
        </div>

        <div className="relative z-10 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-14 md:py-16 w-full">
          <div className="max-w-xl space-y-4">
            <p className="text-[11px] sm:text-xs font-bold uppercase tracking-[0.14em] text-[#45B8E8]">
              ESPECIALIDADE 06 · UMUARAMA E REGIÃO
            </p>

            <h1 className="font-editorial text-3xl sm:text-4xl lg:text-[44px] font-semibold leading-[1.12] tracking-[-0.015em] text-[#FFFFFF]">
              Portas de Vidro Sob Medida
            </h1>

            <p className="text-base sm:text-lg font-medium text-[#45B8E8] leading-snug">
              16 sistemas de abertura em vidro temperado e esquadrias de alumínio sob medida
            </p>

            <p className="text-sm sm:text-[15px] text-[#F5F8FA]/90 leading-relaxed">
              Portas de correr, Roll Door, parede móvel HSW, giro 90°, pivotante, vai-e-vem,
              camarão e osciloparalela em conformidade com as normas ABNT NBR 7199:2025 e NBR 10821
              em Umuarama e região.***
            </p>

            <div className="pt-3 flex flex-wrap items-center gap-3.5">
              <button
                type="button"
                onClick={() => handleSelectForQuote(selectedModel, 'orcador-portas')}
                className="inline-flex items-center justify-center gap-2 px-6 py-3 bg-[#45B8E8] hover:bg-[#FFFFFF] text-[#123B60] font-bold text-sm rounded-sm transition-colors shadow-md cursor-pointer whitespace-nowrap"
              >
                <span>Solicitar orçamento*</span>
                <ArrowRight className="w-4 h-4" />
              </button>

              <button
                type="button"
                onClick={() => scrollToSection('modelos-portas')}
                className="inline-flex items-center justify-center gap-2 px-6 py-3 border border-white/55 bg-[#123B60]/45 hover:bg-white/10 text-[#FFFFFF] font-semibold text-sm rounded-sm transition-colors cursor-pointer whitespace-nowrap"
              >
                <span>Ver 16 modelos</span>
                <ArrowDown className="w-4 h-4 text-[#45B8E8]" />
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* 2. CARDS EMPILHADOS HORIZONTAIS (MODELOS OFICIAIS 06.01–06.16) */}
      <section
        id="modelos-portas"
        data-st-section
        className="py-12 sm:py-16 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 scroll-mt-16"
      >
        <div className="mb-8 sm:mb-10 space-y-2">
          <h2 className="font-editorial text-2xl sm:text-3xl lg:text-[34px] font-semibold text-[#123B60] tracking-[-0.015em]">
            Sistemas de Abertura e Modelos de Portas
          </h2>
          <p className="text-sm sm:text-base text-[#343D46]">
            Compare os 16 sistemas ativos do catálogo oficial sem filtros ocultos. Clique em
            qualquer modelo para abrir o carrossel automático de 4s.**
          </p>
        </div>

        <div data-st-group>
          {config.models.map((card) => {
            const isExpanded = expandedSpecId === card.id;
            const imgFailed = Boolean(failedCardImages[card.id]);
            const modelCode = (card.code || '06.01') as ModelTechnicalCode;
            const bundle = PORTA_MEDIA_BUNDLES[modelCode];
            const cardImgUrl = bundle?.coverImageUrl;

            return (
              <article
                key={card.id}
                data-st-card
                className="group bg-[#FFFFFF] border border-[#ADB8C2]/40 rounded-lg overflow-hidden mb-6 hover:shadow-md hover:border-[#45B8E8] transition-all"
              >
                <div
                  role="button"
                  tabIndex={0}
                  onClick={() => openCarouselForPorta(card)}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ' ') {
                      e.preventDefault();
                      openCarouselForPorta(card);
                    }
                  }}
                  aria-label={`Ampliar detalhes e variações de ${card.kicker} — ${card.title}`}
                  className="flex flex-col md:flex-row cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#45B8E8] focus-visible:ring-inset"
                >
                  {/* Esquerda (md:w-[38%]): Fotografia arquitetônica 4:3 limpa */}
                  <div className="md:w-[38%] shrink-0 aspect-[4/3] md:aspect-auto md:min-h-[230px] bg-[#F5F8FA] overflow-hidden border-b md:border-b-0 md:border-r border-[#ADB8C2]/30">
                    {!imgFailed && cardImgUrl ? (
                      <img
                        src={cardImgUrl}
                        alt={bundle?.coverImageAlt || card.imageAlt || card.title}
                        loading="lazy"
                        referrerPolicy="no-referrer"
                        onError={() =>
                          setFailedCardImages((prev) => ({ ...prev, [card.id]: true }))
                        }
                        className="w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-500"
                      />
                    ) : (
                      <ModelTechnicalPreviewSvg
                        modelCode={modelCode}
                        title={card.title}
                        className="w-full h-full object-cover"
                      />
                    )}
                  </div>

                  {/* Direita (md:w-[62%] p-6): Conteúdo técnico e comercial */}
                  <div className="md:w-[62%] p-5 sm:p-6 flex flex-col justify-between gap-4">
                    <div>
                      <p className="text-xs font-semibold text-[#123B60] font-mono-tech tabular-nums mb-2">
                        {card.kicker}
                      </p>

                      <h3 className="text-lg sm:text-[19px] font-bold text-[#123B60] leading-snug mb-3">
                        {card.title}
                      </h3>

                      <div className="grid grid-cols-1 lg:grid-cols-2 gap-3.5 lg:gap-6 text-xs sm:text-[13px] leading-relaxed">
                        <p className="text-[#343D46] font-medium">
                          {card.technicalDescription || card.specs}
                        </p>
                        <p className="text-[#343D46]/90">{card.description}</p>
                      </div>
                    </div>

                    <div className="flex flex-wrap items-center gap-3.5 sm:gap-4 pt-1">
                      <button
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation();
                          handleSelectForQuote(card, 'orcador-portas');
                        }}
                        className="px-4 py-2 bg-[#45B8E8] hover:bg-[#123B60] text-[#123B60] hover:text-[#FFFFFF] text-xs font-bold rounded-sm transition-colors cursor-pointer whitespace-nowrap"
                      >
                        Solicitar orçamento*
                      </button>

                      <button
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation();
                          openCarouselForPorta(card);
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
                          setExpandedSpecId(isExpanded ? null : card.id);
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
                              {card.abntRef || 'ABNT NBR 7199:2025 · NBR 10821'}
                            </dd>
                          </div>
                          <div>
                            <dt className="font-bold text-[#123B60] uppercase tracking-wider text-[10px]">
                              Vidro Recomendado
                            </dt>
                            <dd className="text-[#343D46] mt-0.5">
                              {card.glassSpec || 'Vidro temperado 8 mm / 10 mm sob medida'}
                            </dd>
                          </div>
                          <div>
                            <dt className="font-bold text-[#123B60] uppercase tracking-wider text-[10px]">
                              Ferragens e Perfis
                            </dt>
                            <dd className="text-[#343D46] mt-0.5">
                              {card.hardwareSpec ||
                                'Esquadrias de alumínio sob medida conforme projeto'}
                            </dd>
                          </div>
                          <div>
                            <dt className="font-bold text-[#123B60] uppercase tracking-wider text-[10px]">
                              Resumo de Operação
                            </dt>
                            <dd className="text-[#343D46] mt-0.5">{card.specs}</dd>
                          </div>
                          {card.restrictions && (
                            <div className="sm:col-span-2">
                              <dt className="font-bold text-[#123B60] uppercase tracking-wider text-[10px]">
                                Observações de Vão
                              </dt>
                              <dd className="text-[#343D46] mt-0.5">{card.restrictions}</dd>
                            </div>
                          )}
                        </dl>

                        <div className="lg:col-span-5 rounded-md overflow-hidden border border-[#ADB8C2]/45 bg-[#123B60] aspect-[16/10]">
                          <SpecialtyKinematicSimulator
                            family="porta"
                            variant={card.simVariant}
                            finishId={simFinishId}
                            secondaryId={simSecondaryId}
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

      {/* SIMULADOR INTERATIVO COMPACTO OPCIONAL (PADRÃO GUARDA-CORPO) */}
      <section
        id="simulador-portas"
        className="bg-[#FFFFFF] border-t border-[#ADB8C2]/35 py-10 scroll-mt-16"
      >
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-[#F5F8FA] border border-[#ADB8C2]/45 rounded-lg p-5 sm:p-6 grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
            <div className="lg:col-span-5 space-y-4">
              <div>
                <p className="text-[11px] font-bold uppercase tracking-[0.12em] text-[#123B60]">
                  Simulador Interativo · {selectedModel.code}
                </p>
                <h3 className="text-lg sm:text-xl font-bold text-[#123B60] mt-1">
                  {selectedModel.title}
                </h3>
                <p className="text-xs sm:text-sm text-[#343D46] mt-1.5 leading-relaxed">
                  {selectedModel.technicalDescription || selectedModel.description}
                </p>
              </div>

              <div className="space-y-2">
                <label
                  htmlFor="portas-model-select"
                  className="block text-xs font-semibold text-[#123B60]"
                >
                  Sistema de Abertura (06.01 a 06.16)
                </label>
                <select
                  id="portas-model-select"
                  value={selectedModel.id}
                  onChange={(e) => {
                    const found = config.models.find((m) => m.id === e.target.value);
                    if (found) {
                      setSelectedModel(found);
                      preselectServiceModel('portas-de-vidro', resolveCatalogModelLabel(found));
                    }
                  }}
                  className="w-full border border-[#ADB8C2] rounded-sm px-3 py-2 text-xs sm:text-sm text-[#123B60] bg-white focus:outline-none focus:border-[#45B8E8]"
                >
                  {config.models.map((m) => (
                    <option key={m.id} value={m.id}>
                      {m.code} · {m.title}
                    </option>
                  ))}
                </select>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <span className="block text-xs font-semibold text-[#123B60] mb-1.5">
                    Tipo de Vidro
                  </span>
                  <div className="flex flex-wrap gap-1.5">
                    {config.finishOptions.map((opt) => (
                      <button
                        key={opt.id}
                        type="button"
                        onClick={() => setSimFinishId(opt.id)}
                        className={`px-2.5 py-1 text-[11px] font-semibold rounded-sm border transition-colors cursor-pointer ${
                          simFinishId === opt.id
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
                          simSecondaryId === opt.id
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
                  <span>Testar movimento de abertura</span>
                  <span className="font-mono-tech tabular-nums">{simPercent}%</span>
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

              <button
                type="button"
                onClick={() => handleSelectForQuote(selectedModel, 'orcador-portas')}
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-5 py-2.5 bg-[#45B8E8] hover:bg-[#123B60] text-[#123B60] hover:text-[#FFFFFF] font-bold text-xs sm:text-sm rounded-sm transition-colors cursor-pointer"
              >
                <span>Levar configuração para o orçamento*</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>

            <div className="lg:col-span-7 rounded-lg overflow-hidden border border-[#ADB8C2]/45 bg-[#123B60] aspect-[16/10]">
              <SpecialtyKinematicSimulator
                family="porta"
                variant={selectedModel.simVariant}
                finishId={simFinishId}
                secondaryId={simSecondaryId}
                controlPercent={simPercent}
              />
            </div>
          </div>
        </div>
      </section>

      {/* ORÇADOR MULTI-ITENS INTEGRADO */}
      <TechnicalQuoteCart defaultServiceSlug="portas-de-vidro" sectionId="orcador-portas" />

      {/* 3. SEÇÃO DE FLUXO: "Seu projeto começa com uma conversa." */}
      <section className="bg-[#FFFFFF] border-t border-[#ADB8C2]/30 py-14 sm:py-16">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
            <div className="lg:col-span-4">
              <h2 className="font-editorial text-2xl sm:text-3xl font-semibold text-[#123B60] leading-tight">
                Seu projeto começa com uma conversa.
              </h2>
            </div>

            <div className="lg:col-span-8 grid grid-cols-1 sm:grid-cols-3 gap-6">
              {CONVERSATION_STEPS.map((step) => (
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

      {/* BANNER FULL-BLEED DE FECHAMENTO */}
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
              Vamos transformar seu espaço com portas de vidro?
            </h2>
            <p className="text-sm text-[#F5F8FA]/85 leading-relaxed">
              Portas em vidro temperado e esquadrias sob medida com medição e instalação pela
              Vidraçaria Liderança em Umuarama e região.
            </p>
            <TechnicalDirectiveNotice
              variant="dark"
              specialtySlug="portas-de-vidro"
              className="pt-1"
            />
            <div className="pt-1">
              <button
                type="button"
                onClick={() => handleSelectForQuote(selectedModel, 'orcador-portas')}
                className="inline-flex items-center gap-2 px-6 py-3 bg-[#45B8E8] hover:bg-[#FFFFFF] text-[#123B60] font-bold text-sm rounded-sm transition-colors shadow-md cursor-pointer"
              >
                <span>Conversar sobre meu projeto*</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* 4. RODAPÉ DE NOTAS TÉCNICAS (DIRETRIZ VL · ABNT NBR 7199:2025 & NBR 10821) */}
      <div className="bg-[#FFFFFF] pt-8 pb-10">
        <div className="border-t border-gray-200 pt-4 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <TechnicalDirectiveNotice specialtySlug="portas-de-vidro" />
        </div>
      </div>

      {/* Modal Reutilizável: Carrossel Automático (4s) com Barra de Progresso #45B8E8 */}
      <ModelVariationCarouselModal
        model={activeCarouselModel}
        onClose={() => setActiveCarouselModel(null)}
        onRequestQuote={(selected) => {
          const found = config.models.find((m) => m.id === selected.id);
          if (found) handleSelectForQuote(found, 'orcador-portas');
        }}
      />
    </motion.div>
  );
};

export default PortasDeVidroPage;
