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
import { SPECIALTY_PAGE_CONFIGS } from '../../../domain/specialtyConfigs';
import { applyPageSeo } from '../../../utils/seo';
import { SpecialtyKinematicSimulator } from '../../../components/SpecialtyVisualizers';
import {
  ModelVariationCarouselModal,
  type CarouselModelItem,
  type ModelVariationSlide,
} from '../../../components/ModelVariationCarouselModal';
import { TechnicalDirectiveNotice } from '../../../components/TechnicalDirectiveNotice';
import { TechnicalQuoteCart } from '../../../components/TechnicalQuoteCart';
import { useQuoteCart } from '../../../context/QuoteCartContext';
import { useServiceScrollTrigger } from '../../../hooks/useMobileScrollTrigger';

// Imagens dedicadas (4:3) para os 6 cards empilhados horizontais (04.01 a 04.06)
import sacadaUnilateralImg from '../../../assets/images/sacada_01_unilateral_1797556497049.jpg';
import sacadaBilateralImg from '../../../assets/images/sacada_02_bilateral_1797556501570.jpg';
import sacadaEmLImg from '../../../assets/images/sacada_03_em_l_1797556501214.jpg';
import sacadaMultitrilhosImg from '../../../assets/images/sacada_04_multitrilhos_1797556500962.jpg';
import sacadaRoldanasImg from '../../../assets/images/sacada_05_roldanas_1797556501928.jpg';
import sacadaPeDireitoImg from '../../../assets/images/sacada_06_pe_direito_1797556502193.jpg';

// Variações arquitetônicas (4:3) geradas para o carrossel ampliado de todos os 6 modelos piloto
import sacada01RecolhimentoImg from '../../../assets/images/sacada_01_recolhimento_1797566947091.jpg';
import sacada01VentilacaoImg from '../../../assets/images/sacada_01_ventilacao_1797566947907.jpg';
import sacada02VarandaGourmetImg from '../../../assets/images/sacada_02_varanda_gourmet_1797566948608.jpg';
import sacada02EmpilhamentoDuploImg from '../../../assets/images/sacada_02_empilhamento_duplo_1797566951009.jpg';
import sacada03CurvaUImg from '../../../assets/images/sacada_03_curva_u_1797567669730.jpg';
import sacada03QuinaAbertaImg from '../../../assets/images/sacada_03_quina_aberta_1797567670614.jpg';
import sacada04AreaGourmetImg from '../../../assets/images/sacada_04_area_gourmet_1797566948521.jpg';
import sacada04DetalheTrilhoImg from '../../../assets/images/sacada_04_detalhe_trilho_1797566951438.jpg';
import sacada05RoldanaAparenteImg from '../../../assets/images/sacada_05_roldana_aparente_1797567672584.jpg';
import sacada05TrilhoEmbutidoImg from '../../../assets/images/sacada_05_trilho_embutido_1797567672561.jpg';
import sacada06ControleSolarImg from '../../../assets/images/sacada_06_controle_solar_1797567673665.jpg';
import sacada06CoberturaAmplaImg from '../../../assets/images/sacada_06_cobertura_ampla_1797567675712.jpg';

interface PageProps {
  onNavigate: (route: string) => void;
}

interface StackedSacadaModel {
  id: string;
  code: string;
  tag: string;
  title: string;
  technicalSummary: string;
  description: string;
  imageUrl: string;
  imageAlt: string;
  simVariant: string;
  specs: {
    norm: string;
    glass: string;
    hardware: string;
    clearance: string;
    application: string;
  };
  variations: ModelVariationSlide[];
}

const SACADA_STACKED_MODELS: StackedSacadaModel[] = [
  {
    id: 'sac-04-01',
    code: '04.01',
    tag: '04.01 · Cortina Europeia Unilateral',
    title: 'Puxa, Vira 90° e Empilha (3 a 15+ painéis)',
    technicalSummary:
      'Até 2.800 mm de altura e 800 mm por folha (NBR 16259 / NBR 6123). Rolamentos em aço inox 304, trilhos com drenagem.',
    description:
      'Abra quase toda a sua sacada: os painéis deslizam, viram 90 graus e ficam empilhados juntos em um canto, facilitando a limpeza dos dois lados.',
    imageUrl: sacadaUnilateralImg,
    imageAlt:
      'Sacada de apartamento moderno com cortina de vidro europeia unilateral recolhida em 90 graus em um único canto.',
    simVariant: 'cortina-90',
    specs: {
      norm: 'ABNT NBR 16259 · NBR 7199 · NBR 6123',
      glass: 'Vidro temperado ou laminado 8 mm / 10 mm (incolor, fumê, verde ou controle solar)',
      hardware: 'Rolamentos blindados em aço inox AISI 304, trava multiponto e trilho com câmara de drenagem',
      clearance: 'Recolhimento total em 90° em um único canto · limpeza interna segura das duas faces',
      application: 'Apartamentos residenciais e varandas gourmet lineares',
    },
    variations: [
      {
        id: 'sac-04-01-v1',
        shortLabel: 'Vista Panorâmica',
        title: 'Cortina Europeia Unilateral — Visão Geral do Sistema',
        caption:
          'Fechamento panorâmico sem esquadrias verticais entre folhas, preservando a vista e protegendo contra vento e chuva.',
        kind: 'image',
        imageUrl: sacadaUnilateralImg,
        imageAlt:
          'Sacada de apartamento moderno com cortina de vidro europeia unilateral recolhida em 90 graus em um único canto.',
      },
      {
        id: 'sac-04-01-v2',
        shortLabel: 'Recolhimento 90°',
        title: 'Recolhimento Total 90° Empilhado no Canto',
        caption:
          'Todas as folhas deslizam até o estacionamento lateral e giram 90° para dentro, liberando quase 100% do vão da sacada.',
        kind: 'image',
        imageUrl: sacada01RecolhimentoImg,
        imageAlt:
          'Varanda gourmet contemporânea com todos os painéis da cortina europeia unilateral empilhados em 90 graus no canto esquerdo, liberando o vão panorâmico.',
      },
      {
        id: 'sac-04-01-v3',
        shortLabel: 'Abertura Parcial',
        title: 'Ventilação Controlada & Perfis Preto Fosco',
        caption:
          'Permite abrir apenas os primeiros painéis para circulação controlada de ar enquanto o restante permanece vedado.',
        kind: 'image',
        imageUrl: sacada01VentilacaoImg,
        imageAlt:
          'Detalhe de varanda com os primeiros painéis da cortina de vidro abertos em 90 graus para ventilação e trilhos em alumínio preto fosco.',
      },
    ],
  },
  {
    id: 'sac-04-02',
    code: '04.02',
    tag: '04.02 · Cortina Europeia Bilateral',
    title: 'Abertura Central em 2 Cantos (4 a 15+ painéis)',
    technicalSummary:
      'Divisão de peso e profundidade do pacote em vãos amplos. Ideal para sacadas extensas e gourmet.',
    description:
      'Ideal para varandas compridas: dividindo o empilhamento nos dois cantos, o espaço ocupado pelos vidros abertos cai pela metade.',
    imageUrl: sacadaBilateralImg,
    imageAlt:
      'Varanda gourmet ampla com cortina de vidro europeia bilateral aberta a partir do centro e empilhada nos dois cantos.',
    simVariant: 'cortina-90',
    specs: {
      norm: 'ABNT NBR 16259 · NBR 7199',
      glass: 'Vidro temperado ou laminado 8 mm / 10 mm dimensionado ao vão',
      hardware: 'Duplo estacionamento lateral em 90° com rolamentos inox 304 e fecho central de segurança',
      clearance: 'Reduz em até 50% o volume de empilhamento por lado em vãos extensos',
      application: 'Varandas extensas, sacadas gourmet integradas e coberturas',
    },
    variations: [
      {
        id: 'sac-04-02-v1',
        shortLabel: 'Abertura Central',
        title: 'Cortina Europeia Bilateral — Abertura a Partir do Centro',
        caption:
          'Distribuição equilibrada de folhas para esquerda e direita em varandas extensas, com fecho central de alta precisão.',
        kind: 'image',
        imageUrl: sacadaBilateralImg,
        imageAlt:
          'Varanda gourmet ampla com cortina de vidro europeia bilateral aberta a partir do centro e empilhada nos dois cantos.',
      },
      {
        id: 'sac-04-02-v2',
        shortLabel: 'Varanda Gourmet',
        title: 'Fechamento Contínuo em Varanda Gourmet Ampla',
        caption:
          'Quando fechada, oferece transparência contínua, conforto acústico e proteção climática para receber amigos em qualquer estação.',
        kind: 'image',
        imageUrl: sacada02VarandaGourmetImg,
        imageAlt:
          'Varanda gourmet de alto padrão totalmente envidraçada com cortina de vidro bilateral ao pôr do sol e mesa de jantar integrada.',
      },
      {
        id: 'sac-04-02-v3',
        shortLabel: 'Duplo Canto',
        title: 'Empilhamento Duplo Lateral (Esquerda e Direita)',
        caption:
          'Reduz em até 50% o espaço ocupado pelos vidros recolhidos em cada extremidade, maximizando a passagem e a vista central.',
        kind: 'image',
        imageUrl: sacada02EmpilhamentoDuploImg,
        imageAlt:
          'Sacada panorâmica totalmente aberta no centro com folhas de vidro empilhadas simetricamente nas laterais esquerda e direita.',
      },
    ],
  },
  {
    id: 'sac-04-03',
    code: '04.03',
    tag: '04.03 · Cortina de Vidro em L, U ou Curva',
    title: 'Continuidade sem montantes verticais em quinas',
    technicalSummary:
      'Folgas técnicas de canto de 15 mm conforme NBR 16259. Estacionamento integrado contornando ângulos de 90°.',
    description:
      'Proteção contínua para varandas em L, U ou curvadas sem perder a abertura panorâmica e a integração da vista.',
    imageUrl: sacadaEmLImg,
    imageAlt:
      'Sacada em formato L com cortina de vidro panorâmica contínua contornando o ângulo de 90 graus sem montantes verticais.',
    simVariant: 'sem-roldana',
    specs: {
      norm: 'ABNT NBR 16259 (folgas técnicas de canto de 15 mm)',
      glass: 'Vidro de segurança 8 mm / 10 mm com veda-frestas translúcidos UV',
      hardware: 'Trilhos usinados em esquadria contínua para passagem fluida das roldanas pelas quinas',
      clearance: 'Estacionamento integrado sem colunas estruturais bloqueando a esquina',
      application: 'Sacadas de esquina em L, varandas em U e fachadas facetadas ou curvas',
    },
    variations: [
      {
        id: 'sac-04-03-v1',
        shortLabel: 'Quina Panorâmica',
        title: 'Continuidade Contornando Ângulos em L, U ou Curva',
        caption:
          'As folhas contornam o ângulo da sacada pelo trilho usinado sem montantes metálicos bloqueando o campo visual da esquina.',
        kind: 'image',
        imageUrl: sacadaEmLImg,
        imageAlt:
          'Sacada em formato L com cortina de vidro panorâmica contínua contornando o ângulo de 90 graus sem montantes verticais.',
      },
      {
        id: 'sac-04-03-v2',
        shortLabel: 'Varanda em U / Curva',
        title: 'Envidraçamento Contínuo em Varanda em U ou Curva',
        caption:
          'Trilho superior e inferior usinados acompanhando o desenho arquitetônico da fachada, mantendo transparência ininterrupta.',
        kind: 'image',
        imageUrl: sacada03CurvaUImg,
        imageAlt:
          'Varanda contemporânea em formato curvo e em U fechada com cortina de vidro incolor contínua acompanhando o traçado sem colunas verticais.',
      },
      {
        id: 'sac-04-03-v3',
        shortLabel: 'Quina 90° Aberta',
        title: 'Recolhimento Total Liberando a Esquina em 90°',
        caption:
          'Todas as folhas percorrem a curva e estacionam juntas em uma parede lateral, deixando a quina 100% livre sem pilares.',
        kind: 'image',
        imageUrl: sacada03QuinaAbertaImg,
        imageAlt:
          'Sacada de esquina em formato L com todas as folhas da cortina de vidro empilhadas na lateral esquerda, liberando totalmente o ângulo de 90 graus.',
      },
    ],
  },
  {
    id: 'sac-04-04',
    code: '04.04',
    tag: '04.04 · Deslizante Paralelo Multi-Trilhos — Sem Giro 90°',
    title: 'Deslizamento em Pistas Paralelas (2 a 6+ painéis)',
    technicalSummary:
      'Pistas paralelas com sobreposição lateral (sem giro interno). Ideal para locais com móveis encostados.',
    description:
      'Tem churrasqueira ou sofá encostado na varanda? Esse sistema desliza em trilhos paralelos sem precisar de espaço interno para virar as folhas.',
    imageUrl: sacadaMultitrilhosImg,
    imageAlt:
      'Fechamento de varanda gourmet com sistema deslizante paralelo em múltiplos trilhos atrás de bancada e poltrona, sem giro interno.',
    simVariant: 'roll-door',
    specs: {
      norm: 'ABNT NBR 7199 · NBR 10821',
      glass: 'Vidro temperado 8 mm ou 10 mm com transpasse lateral vedado por escovas de alta densidade',
      hardware: 'Trilhos múltiplos paralelos em alumínio estrutural e roldanas pesadas blindadas',
      clearance: 'Zero invasão do espaço interno — compatível com cortinas, sofás e bancadas encostadas',
      application: 'Varandas com churrasqueira próxima ao parapeito e áreas gourmet térreas',
    },
    variations: [
      {
        id: 'sac-04-04-v1',
        shortLabel: 'Trilhos Paralelos',
        title: 'Deslizamento Linear sem Invasão do Ambiente Interno',
        caption:
          'Os painéis correm em trilhos paralelos independentes, permitindo posicionar sofás, cortinas ou bancadas rente ao vidro.',
        kind: 'image',
        imageUrl: sacadaMultitrilhosImg,
        imageAlt:
          'Fechamento de varanda gourmet com sistema deslizante paralelo em múltiplos trilhos atrás de bancada e poltrona, sem giro interno.',
      },
      {
        id: 'sac-04-04-v2',
        shortLabel: 'Área Gourmet',
        title: 'Folhas Sobrepostas em Área Gourmet Integrada',
        caption:
          'Abertura ampla em cascata sobreposta lateralmente, preservando 100% da circulação ao redor da bancada e churrasqueira.',
        kind: 'image',
        imageUrl: sacada04AreaGourmetImg,
        imageAlt:
          'Varanda gourmet contemporânea com quatro folhas de vidro temperado sobrepostas lateralmente em trilho multi-pistas preto fosco ao lado da bancada.',
      },
      {
        id: 'sac-04-04-v3',
        shortLabel: 'Detalhe de Trilho',
        title: 'Acabamento em Alumínio Anodizado & Vidro Incolor',
        caption:
          'Detalhe das pistas paralelas, puxadores minimalistas em inox escovado e encaixe suave das folhas temperadas de 10 mm.',
        kind: 'image',
        imageUrl: sacada04DetalheTrilhoImg,
        imageAlt:
          'Close técnico do trilho paralelo em alumínio anodizado com folhas de vidro temperado incolor sobrepostas e puxadores em aço inox.',
      },
    ],
  },
  {
    id: 'sac-04-05',
    code: '04.05',
    tag: '04.05 · Roldanas Aparentes vs. Trilho Embutido',
    title: 'Sistemas de rolamento e vedação estrutural',
    technicalSummary:
      'Aço inox AISI 304/316, dreno integrado, vedações em escova e silicone estrutural PU.',
    description:
      'Escolha entre visual limpo com componentes ocultos ou roldanas de fácil inspeção, sempre com rolamentos resistentes à oxidação e drenagem prevista.',
    imageUrl: sacadaRoldanasImg,
    imageAlt:
      'Detalhe técnico dos trilhos em alumínio grafite com roldanas duplas em aço inox AISI 304, escova de vedação e canal de drenagem integrado.',
    simVariant: 'cortina-90',
    specs: {
      norm: 'ABNT NBR 16259 · NBR 7199',
      glass: 'Colagem estrutural em polímero/silicone neutro de alta aderência e resistência UV',
      hardware: 'Roldanas em aço inox AISI 304/316, escovas com barreira pluvial e furos de escoamento',
      clearance: 'Configuração de trilho sobreposto ou embutido definida na conferência técnica in loco',
      application: 'Sacadas sujeitas a chuva de vento e projetos com exigência rigorosa de estanqueidade',
    },
    variations: [
      {
        id: 'sac-04-05-v1',
        shortLabel: 'Detalhe de Trilho',
        title: 'Roldanas em Inox AISI 304/316 & Câmara de Drenagem',
        caption:
          'Conjunto de rolamento blindado, escovas de alta densidade e escoamento pluvial projetado para durabilidade sob intempéries.',
        kind: 'image',
        imageUrl: sacadaRoldanasImg,
        imageAlt:
          'Detalhe técnico dos trilhos em alumínio grafite com roldanas duplas em aço inox AISI 304, escova de vedação e canal de drenagem integrado.',
      },
      {
        id: 'sac-04-05-v2',
        shortLabel: 'Roldana Aparente',
        title: 'Roldanas Aparentes em Aço Inox AISI 304/316',
        caption:
          'Rolamentos duplos blindados em aço inox escovado com fácil inspeção preventiva e deslizamento suave em vãos de uso intenso.',
        kind: 'image',
        imageUrl: sacada05RoldanaAparenteImg,
        imageAlt:
          'Close técnico de roldanas duplas aparentes em aço inox AISI 304 deslizando no trilho superior grafite de fechamento de sacada.',
      },
      {
        id: 'sac-04-05-v3',
        shortLabel: 'Trilho Embutido',
        title: 'Trilho Inferior Embutido Nivelado ao Piso',
        caption:
          'Integração minimalista sem degraus entre sala e varanda gourmet, com canal de drenagem oculto e escovas de vedação.',
        kind: 'image',
        imageUrl: sacada05TrilhoEmbutidoImg,
        imageAlt:
          'Vista baixa de varanda gourmet com trilho inferior totalmente embutido e nivelado ao piso de porcelanato com painéis de vidro incolor.',
      },
    ],
  },
  {
    id: 'sac-04-06',
    code: '04.06',
    tag: '04.06 · Sacadas Especiais e Pé-Direito Duplo',
    title: 'Projetos de grande porte e carga de vento',
    technicalSummary:
      'Vidros temperados e laminados de 10 mm a 12 mm em conformidade com NBR 6123 para carga de vento de Umuarama.',
    description:
      'Projetos diferenciados para vãos de pé-direito duplo, dimensionados conforme altura, vento da região e regras do condomínio.',
    imageUrl: sacadaPeDireitoImg,
    imageAlt:
      'Sacada monumental com pé-direito duplo envidraçada em grande vão com painéis altos de vidro de segurança e perfis grafite.',
    simVariant: 'solar-sacada',
    specs: {
      norm: 'ABNT NBR 6123 (Forças devidas ao vento) · NBR 16259 · NBR 7199',
      glass: 'Vidro temperado 10 mm/12 mm ou laminado temperado de segurança com opção de controle solar',
      hardware: 'Perfis reforçados sob medida e ancoragem dimensionada à altura do pavimento',
      clearance: 'Exige autorização do condomínio e avaliação estrutural (ART/RRT) própria da obra***',
      application: 'Coberturas, duplex, terraços de alto padrão e fachadas com pé-direito duplo',
    },
    variations: [
      {
        id: 'sac-04-06-v1',
        shortLabel: 'Pé-Direito Duplo',
        title: 'Envidraçamento Monumental em Grandes Vãos',
        caption:
          'Perfis estruturais reforçados e painéis de vidro de segurança dimensionados à altura do pavimento e pressão de vento.',
        kind: 'image',
        imageUrl: sacadaPeDireitoImg,
        imageAlt:
          'Sacada monumental com pé-direito duplo envidraçada em grande vão com painéis altos de vidro de segurança e perfis grafite.',
      },
      {
        id: 'sac-04-06-v2',
        shortLabel: 'Controle Solar',
        title: 'Pé-Direito Duplo com Vidro de Controle Solar',
        caption:
          'Painéis altos em vidro de segurança 10/12 mm com redução térmica e proteção UV para duplex e terraços ensolarados.',
        kind: 'image',
        imageUrl: sacada06ControleSolarImg,
        imageAlt:
          'Terraço duplex de pé-direito duplo envidraçado com grandes painéis de vidro de controle solar e perfis estruturais em grafite fosco.',
      },
      {
        id: 'sac-04-06-v3',
        shortLabel: 'Cobertura Duplex',
        title: 'Cobertura de Grande Porte — Carga de Vento NBR 6123',
        caption:
          'Perfis de alta inércia e ancoragem dimensionada para vãos monumentais em coberturas com vista panorâmica integrada.***',
        kind: 'image',
        imageUrl: sacada06CoberturaAmplaImg,
        imageAlt:
          'Cobertura duplex ampla de pé-direito duplo com fechamento panorâmico em vidro de segurança, área gourmet e deck de madeira ao pôr do sol.',
      },
    ],
  },
];

const CONVERSATION_STEPS = [
  {
    number: '01',
    title: 'Conte sua ideia',
    description: 'Fale sobre sua sacada, dimensões aproximadas e o padrão do condomínio.',
  },
  {
    number: '02',
    title: 'Defina os detalhes',
    description: 'Avaliamos o sistema de abertura, espessura do vidro e acabamento dos perfis.',
  },
  {
    number: '03',
    title: 'Solicite seu orçamento',
    description: 'Receba sua proposta detalhada após medição técnica in loco.*',
  },
];

export const FechamentoDeSacadaPage: React.FC<PageProps> = ({ onNavigate }) => {
  const service = getServiceBySlug('fechamento-de-sacada')!;
  const config = SPECIALTY_PAGE_CONFIGS['fechamento-de-sacada'];
  const media = SPECIALTY_MEDIA_REGISTRY['fechamento-de-sacada'];

  const { preselectServiceModel } = useQuoteCart();
  const [heroImgFailed, setHeroImgFailed] = useState(false);
  const [bannerImgFailed, setBannerImgFailed] = useState(false);
  const [failedCardImages, setFailedCardImages] = useState<Record<string, boolean>>({});
  const [expandedSpecId, setExpandedSpecId] = useState<string | null>(null);
  const [activeCarouselModel, setActiveCarouselModel] = useState<CarouselModelItem | null>(null);
  const [selectedModel, setSelectedModel] = useState<StackedSacadaModel>(SACADA_STACKED_MODELS[0]);
  const [simFinishId, setSimFinishId] = useState<string>(config.finishOptions[0]?.id || 'incolor');
  const [simSecondaryId, setSimSecondaryId] = useState<string>(
    config.secondaryOptions[0]?.id || 'preto'
  );
  const [simControlPercent, setSimControlPercent] = useState<number>(62);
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

  const resolveCatalogModelLabel = (card: StackedSacadaModel): string => {
    return (
      service.models.find((m) => m.startsWith(`${card.code} · `)) ||
      `${card.code} · ${card.title}`
    );
  };

  const handleSimulateModel = (
    variant: string,
    modelId?: string,
    targetId = 'orcador-sacada'
  ) => {
    const matchedCard = modelId
      ? SACADA_STACKED_MODELS.find((c) => c.id === modelId)
      : SACADA_STACKED_MODELS.find((c) => c.simVariant === variant);
    if (matchedCard) {
      setSelectedModel(matchedCard);
      preselectServiceModel('fechamento-de-sacada', resolveCatalogModelLabel(matchedCard));
    }
    scrollToSection(targetId);
  };

  const openCarouselForModel = (card: StackedSacadaModel) => {
    setActiveCarouselModel({
      id: card.id,
      codeTag: card.tag,
      title: card.title,
      subtitle: card.specs.application,
      simVariant: card.simVariant,
      slides: card.variations,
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
      {/* Breadcrumb (Migalha de Pão obrigatória VL) */}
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
            <span className="font-bold text-[#123B60]">Fechamento de Sacada</span>
          </nav>

          <button
            type="button"
            onClick={() => scrollToSection('simulador-fechamento-de-sacada')}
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
                  family="sacada"
                  variant="cortina-90"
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
              ESPECIALIDADE 04 · UMUARAMA E REGIÃO
            </p>

            <h1 className="font-editorial text-3xl sm:text-4xl lg:text-[44px] font-semibold leading-[1.12] tracking-[-0.015em] text-[#FFFFFF]">
              Fechamento de Sacada com Abertura Panorâmica Total
            </h1>

            <p className="text-base sm:text-lg font-medium text-[#45B8E8] leading-snug">
              Sistemas de envidraçamento retrátil e cortina de vidro sob medida para varandas
            </p>

            <p className="text-sm sm:text-[15px] text-[#F5F8FA]/90 leading-relaxed">
              Proteção contra vento, chuva e ruídos com recolhimento total de painéis. Soluções
              técnicas em conformidade com as normas ABNT NBR 16259, NBR 6123 e NBR 7199:2025 em
              Umuarama e região.***
            </p>

            <div className="pt-3 flex flex-wrap items-center gap-3.5">
              <button
                type="button"
                onClick={() =>
                  handleSimulateModel(selectedModel.simVariant, selectedModel.id, 'orcador-sacada')
                }
                className="inline-flex items-center justify-center gap-2 px-6 py-3 bg-[#45B8E8] hover:bg-[#FFFFFF] text-[#123B60] font-bold text-sm rounded-sm transition-colors shadow-md cursor-pointer whitespace-nowrap"
              >
                <span>Solicitar orçamento*</span>
                <ArrowRight className="w-4 h-4" />
              </button>

              <button
                type="button"
                onClick={() => scrollToSection('modelos-sacada')}
                className="inline-flex items-center justify-center gap-2 px-6 py-3 border border-white/55 bg-[#123B60]/45 hover:bg-white/10 text-[#FFFFFF] font-semibold text-sm rounded-sm transition-colors cursor-pointer whitespace-nowrap"
              >
                <span>Ver modelos</span>
                <ArrowDown className="w-4 h-4 text-[#45B8E8]" />
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* 2. CARDS EMPILHADOS HORIZONTAIS (MODELOS DE PRODUTOS 04.01–04.06) */}
      <section
        id="modelos-sacada"
        data-st-section
        className="py-12 sm:py-16 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 scroll-mt-16"
      >
        <div className="mb-8 sm:mb-10 space-y-2">
          <h2 className="font-editorial text-2xl sm:text-3xl lg:text-[34px] font-semibold text-[#123B60] tracking-[-0.015em]">
            Sistemas de Abertura e Modelos de Sacada
          </h2>
          <p className="text-sm sm:text-base text-[#343D46]">
            Soluções de engenharia sob medida em cortinas de vidro para sacadas e varandas. Clique em
            qualquer modelo para ampliar as 3 variações em carrossel automático.**
          </p>
        </div>

        <div data-st-group>
          {SACADA_STACKED_MODELS.map((card) => {
            const isExpanded = expandedSpecId === card.id;
            const imgFailed = Boolean(failedCardImages[card.id]);

            return (
              <article
                key={card.id}
                data-st-card
                className="group bg-[#FFFFFF] border border-[#ADB8C2]/40 rounded-lg overflow-hidden mb-6 hover:shadow-md hover:border-[#45B8E8] transition-all"
              >
                <div
                  role="button"
                  tabIndex={0}
                  onClick={() => openCarouselForModel(card)}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ' ') {
                      e.preventDefault();
                      openCarouselForModel(card);
                    }
                  }}
                  aria-label={`Ampliar 3 variações de ${card.tag} — ${card.title}`}
                  className="flex flex-col md:flex-row cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#45B8E8] focus-visible:ring-inset"
                >
                  {/* Esquerda (md:w-[38%]): Fotografia arquitetônica limpa */}
                  <div className="md:w-[38%] shrink-0 aspect-[4/3] md:aspect-auto md:min-h-[225px] bg-[#123B60] overflow-hidden">
                    {imgFailed ? (
                      <div className="w-full h-full flex items-center justify-center p-2">
                        <SpecialtyKinematicSimulator
                          family="sacada"
                          variant={card.simVariant}
                          finishId="incolor"
                          secondaryId="preto"
                          controlPercent={60}
                          compact
                        />
                      </div>
                    ) : (
                      <img
                        src={card.imageUrl}
                        alt={card.imageAlt}
                        loading="lazy"
                        referrerPolicy="no-referrer"
                        onError={() =>
                          setFailedCardImages((prev) => ({ ...prev, [card.id]: true }))
                        }
                        className="w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-500"
                      />
                    )}
                  </div>

                  {/* Direita (md:w-[62%] p-6): Conteúdo técnico e comercial de alta densidade */}
                  <div className="md:w-[62%] p-5 sm:p-6 flex flex-col justify-between gap-4">
                    <div>
                      <span className="inline-block text-xs font-semibold text-[#123B60] font-mono-tech tabular-nums mb-2">
                        {card.tag}
                      </span>

                      <h3 className="text-lg sm:text-[19px] font-bold text-[#123B60] group-hover:text-[#123B60] leading-snug mb-3">
                        {card.title}
                      </h3>

                      <div className="grid grid-cols-1 lg:grid-cols-2 gap-3.5 lg:gap-6 text-xs sm:text-[13px] leading-relaxed">
                        <p className="text-[#343D46] font-medium">{card.technicalSummary}</p>
                        <p className="text-[#343D46]/90">{card.description}</p>
                      </div>
                    </div>

                    <div className="flex flex-wrap items-center gap-3.5 sm:gap-4 pt-1">
                      <button
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation();
                          handleSimulateModel(card.simVariant, card.id);
                        }}
                        className="px-4 py-2 bg-[#123B60] hover:bg-[#45B8E8] text-[#FFFFFF] hover:text-[#123B60] text-xs font-bold rounded-sm transition-colors cursor-pointer whitespace-nowrap"
                      >
                        Simular e Orçar*
                      </button>

                      <button
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation();
                          openCarouselForModel(card);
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
                      transition={{ duration: 0.25 }}
                      className="overflow-hidden border-t border-[#ADB8C2]/35 bg-[#F5F8FA]"
                    >
                      <div className="p-5 sm:p-6 grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
                        <dl className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-3 text-xs">
                          <div>
                            <dt className="font-bold text-[#123B60] uppercase tracking-wider text-[10px]">
                              Normas Aplicáveis
                            </dt>
                            <dd className="text-[#343D46] mt-0.5">{card.specs.norm}</dd>
                          </div>
                          <div>
                            <dt className="font-bold text-[#123B60] uppercase tracking-wider text-[10px]">
                              Especificação de Vidro
                            </dt>
                            <dd className="text-[#343D46] mt-0.5">{card.specs.glass}</dd>
                          </div>
                          <div>
                            <dt className="font-bold text-[#123B60] uppercase tracking-wider text-[10px]">
                              Ferragens e Vedação
                            </dt>
                            <dd className="text-[#343D46] mt-0.5">{card.specs.hardware}</dd>
                          </div>
                          <div>
                            <dt className="font-bold text-[#123B60] uppercase tracking-wider text-[10px]">
                              Operação e Recolhimento
                            </dt>
                            <dd className="text-[#343D46] mt-0.5">{card.specs.clearance}</dd>
                          </div>
                          <div className="sm:col-span-2">
                            <dt className="font-bold text-[#123B60] uppercase tracking-wider text-[10px]">
                              Indicação Arquitetônica
                            </dt>
                            <dd className="text-[#343D46] mt-0.5">{card.specs.application}</dd>
                          </div>
                        </dl>

                        <div className="lg:col-span-5 rounded-md overflow-hidden border border-[#ADB8C2]/45 bg-[#123B60] aspect-[16/10]">
                          <SpecialtyKinematicSimulator
                            family="sacada"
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

      {/* SIMULADOR INTERATIVO COMPACTO OPCIONAL (PADRÃO GUARDA-CORPO, SEM TRIAGEM VL-) */}
      <section
        id="simulador-fechamento-de-sacada"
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
                  {selectedModel.technicalSummary}
                </p>
              </div>

              <div className="space-y-2">
                <label
                  htmlFor="sacada-model-select"
                  className="block text-xs font-semibold text-[#123B60]"
                >
                  Sistema de Fechamento
                </label>
                <select
                  id="sacada-model-select"
                  value={selectedModel.id}
                  onChange={(e) => {
                    const found = SACADA_STACKED_MODELS.find((m) => m.id === e.target.value);
                    if (found) {
                      setSelectedModel(found);
                      preselectServiceModel('fechamento-de-sacada', resolveCatalogModelLabel(found));
                    }
                  }}
                  className="w-full border border-[#ADB8C2] rounded-sm px-3 py-2 text-xs sm:text-sm text-[#123B60] bg-white focus:outline-none focus:border-[#45B8E8]"
                >
                  {SACADA_STACKED_MODELS.map((m) => (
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
                  <span>Simular recolhimento das folhas</span>
                  <span className="font-mono-tech tabular-nums">{simControlPercent}%</span>
                </div>
                <input
                  type="range"
                  min={0}
                  max={100}
                  value={simControlPercent}
                  onChange={(e) => setSimControlPercent(Number(e.target.value))}
                  aria-label="Ajustar abertura simulada do fechamento de sacada"
                  className="w-full accent-[#123B60] cursor-pointer"
                />
              </div>

              <button
                type="button"
                onClick={() =>
                  handleSimulateModel(selectedModel.simVariant, selectedModel.id, 'orcador-sacada')
                }
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-5 py-2.5 bg-[#45B8E8] hover:bg-[#123B60] text-[#123B60] hover:text-[#FFFFFF] font-bold text-xs sm:text-sm rounded-sm transition-colors cursor-pointer"
              >
                <span>Levar configuração para o orçamento*</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>

            <div className="lg:col-span-7 rounded-lg overflow-hidden border border-[#ADB8C2]/45 bg-[#123B60] aspect-[16/10]">
              <SpecialtyKinematicSimulator
                family="sacada"
                variant={selectedModel.simVariant}
                finishId={simFinishId}
                secondaryId={simSecondaryId}
                controlPercent={simControlPercent}
              />
            </div>
          </div>
        </div>
      </section>

      {/* ORÇADOR MULTI-ITENS INTEGRADO */}
      <TechnicalQuoteCart defaultServiceSlug="fechamento-de-sacada" sectionId="orcador-sacada" />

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

      {/* BANNER DE FECHAMENTO: "Vamos transformar sua sacada?" */}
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
              Vamos transformar sua sacada?
            </h2>
            <p className="text-sm text-[#F5F8FA]/85 leading-relaxed">
              Envidraçamento sob medida com medição e instalação pela Vidraçaria Liderança em
              Umuarama e região.
            </p>
            <TechnicalDirectiveNotice
              variant="dark"
              specialtySlug="fechamento-de-sacada"
              className="pt-1"
            />
            <div className="pt-1">
              <button
                type="button"
                onClick={() =>
                  handleSimulateModel(selectedModel.simVariant, selectedModel.id, 'orcador-sacada')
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

      {/* 4. RODAPÉ DE NOTAS TÉCNICAS (DIRETRIZ VL · ABNT NBR 16259, NBR 6123 & NBR 7199:2025) */}
      <div className="bg-[#FFFFFF] pt-8 pb-10">
        <div className="border-t border-gray-200 pt-4 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <TechnicalDirectiveNotice specialtySlug="fechamento-de-sacada" />
        </div>
      </div>

      {/* Modal Reutilizável: Carrossel Automático (4s) com Barra de Progresso #45B8E8 */}
      <ModelVariationCarouselModal
        model={activeCarouselModel}
        onClose={() => setActiveCarouselModel(null)}
        onRequestQuote={(selected) =>
          handleSimulateModel(selected.simVariant, selected.id, 'orcador-sacada')
        }
      />
    </motion.div>
  );
};

export default FechamentoDeSacadaPage;
