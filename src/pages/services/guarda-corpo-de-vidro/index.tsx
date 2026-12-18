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
import { TechnicalQuoteCart } from '../../../components/TechnicalQuoteCart';
import { useQuoteCart } from '../../../context/QuoteCartContext';
import { useServiceScrollTrigger } from '../../../hooks/useMobileScrollTrigger';

// Fase 1 — 6 fotografias arquitetônicas regionais (4:3, Umuarama-PR) para 05.01 a 05.06
import guarda0501Img from '../../../assets/images/guarda_05_01_1_1797619098582.jpg';
import guarda0502Img from '../../../assets/images/guarda_05_02_1_1797619099509.jpg';
import guarda0503Img from '../../../assets/images/guarda_05_03_1_1797619100280.jpg';
import guarda0504Img from '../../../assets/images/guarda_05_04_1_1797619100555.jpg';
import guarda0505Img from '../../../assets/images/guarda_05_05_1_1797619102234.jpg';
import guarda0506Img from '../../../assets/images/guarda_05_06_1_1797619100971.jpg';

// Fase 2 — +6 variações arquitetônicas regionais (4:3, Umuarama-PR) para 05.01 a 05.03
import guarda0501Img2 from '../../../assets/images/guarda_05_01_2_1797619317422.jpg';
import guarda0501Img3 from '../../../assets/images/guarda_05_01_3_1797619319935.jpg';
import guarda0502Img2 from '../../../assets/images/guarda_05_02_2_1797619321123.jpg';
import guarda0502Img3 from '../../../assets/images/guarda_05_02_3_1797619321629.jpg';
import guarda0503Img2 from '../../../assets/images/guarda_05_03_2_1797619321223.jpg';
import guarda0503Img3 from '../../../assets/images/guarda_05_03_3_1797619321651.jpg';

// Fase 3 — +6 variações arquitetônicas regionais (4:3, Umuarama-PR) para 05.04 a 05.06
import guarda0504Img2 from '../../../assets/images/guarda_05_04_2_1797619555073.jpg';
import guarda0504Img3 from '../../../assets/images/guarda_05_04_3_1797619553255.jpg';
import guarda0505Img2 from '../../../assets/images/guarda_05_05_2_1797619554810.jpg';
import guarda0505Img3 from '../../../assets/images/guarda_05_05_3_1797619555801.jpg';
import guarda0506Img2 from '../../../assets/images/guarda_05_06_2_1797619556965.jpg';
import guarda0506Img3 from '../../../assets/images/guarda_05_06_3_1797619556428.jpg';

interface PageProps {
  onNavigate: (route: string) => void;
}

interface StackedGuardaCorpoModel {
  id: string;
  code: string;
  tag: string;
  title: string;
  technicalSummary: string;
  description: string;
  imageUrl: string;
  imageAlt: string;
  simVariant: string;
  defaultFinishId: string;
  defaultSecondaryId: string;
  specs: {
    norm: string;
    glass: string;
    hardware: string;
    clearance: string;
    application: string;
  };
  variations: ModelVariationSlide[];
}

const GUARDA_CORPO_STACKED_MODELS: StackedGuardaCorpoModel[] = [
  {
    id: 'gc-05-01',
    code: '05.01',
    tag: '05.01 · Autoportante Embutido',
    title: 'Autoportante com Perfil U Embutido no Piso',
    technicalSummary:
      'Vidro laminado de segurança 12 mm (altura mín. 1,10 m · ABNT NBR 14718). Canal estrutural oculto no contrapiso sem colunas verticais.',
    description:
      'Fixação estrutural embutida sob o piso acabado para máxima transparência e continuidade visual em sacadas, mezaninos e varandas contemporâneas.',
    imageUrl: guarda0501Img,
    imageAlt:
      'Sacada de sobrado residencial em Umuarama-PR com guarda-corpo autoportante em vidro laminado incolor 12mm embutido em perfil U oculto no piso.',
    simVariant: 'embutido',
    defaultFinishId: 'incolor',
    defaultSecondaryId: 'embutido',
    specs: {
      norm: 'ABNT NBR 14718 (altura mín. 1,10 m) · NBR 7199:2025',
      glass: 'Vidro laminado de segurança 12 mm ou temperado-laminado (película estrutural PVB)',
      hardware: 'Perfil U estrutural embutido no contrapiso com cunhas de travamento e gaxetas EPDM',
      clearance: 'Lâmina contínua sem colunas aparentes · exige previsão de rasgo na laje ou contrapiso',
      application: 'Sacadas de sobrados, mezaninos internos e terraços residenciais',
    },
    variations: [
      {
        id: 'gc-05-01-v1',
        shortLabel: 'Sacada Incolor',
        title: 'Autoportante com Perfil U Embutido — Sacada',
        caption:
          'Canal estrutural totalmente oculto sob o porcelanato, exibindo apenas a lâmina contínua em vidro laminado 12 mm com altura mínima de 1,10 m.',
        kind: 'image',
        imageUrl: guarda0501Img,
        imageAlt:
          'Sacada de sobrado residencial em Umuarama-PR com guarda-corpo autoportante em vidro laminado incolor 12mm embutido em perfil U oculto no piso.',
      },
      {
        id: 'gc-05-01-v2',
        shortLabel: 'Mezanino Interno',
        title: 'Mezanino com Perfil U Embutido e Vidro Incolor',
        caption:
          'Integração limpa em pé-direito duplo com parede em concreto mineral, preservando a iluminação natural sem colunas ou travessas aparentes.',
        kind: 'image',
        imageUrl: guarda0501Img2,
        imageAlt:
          'Mezanino interno de sobrado residencial com guarda-corpo autoportante em vidro laminado incolor 12mm embutido no piso de porcelanato claro.',
      },
      {
        id: 'gc-05-01-v3',
        shortLabel: 'Terraço Fumê',
        title: 'Terraço Lateral com Vidro Laminado Fumê Embutido',
        caption:
          'Lâmina laminada fumê 12 mm embutida no piso cerâmico antiderrapante, combinando controle de ofuscamento com vista aberta para o jardim.',
        kind: 'image',
        imageUrl: guarda0501Img3,
        imageAlt:
          'Terraço lateral de sobrado em Umuarama-PR com guarda-corpo em vidro laminado fumê 12mm embutido em perfil U oculto no piso.',
      },
    ],
  },
  {
    id: 'gc-05-02',
    code: '05.02',
    tag: '05.02 · Autoportante Sobreposto',
    title: 'Autoportante com Perfil U Aparente Sobreposto',
    technicalSummary:
      'Vidro laminado 10/12 mm apoiado em calha estrutural contínua fixada diretamente sobre a laje ou piso pronto (ABNT NBR 14718).',
    description:
      'Ideal para varandas gourmet e sacadas já revestidas: oferece visual contínuo sem colunas e instalação limpa sem recortes profundos no piso.',
    imageUrl: guarda0502Img,
    imageAlt:
      'Varanda gourmet térrea brasileira com guarda-corpo em vidro laminado fumê sobre perfil U aparente preto fosco fixado diretamente no piso.',
    simVariant: 'embutido',
    defaultFinishId: 'fume',
    defaultSecondaryId: 'preto',
    specs: {
      norm: 'ABNT NBR 14718 (altura mín. 1,10 m) · NBR 7199:2025',
      glass: 'Vidro laminado de segurança 10 mm ou 12 mm (incolor, fumê, verde ou bronze)',
      hardware: 'Perfil U estrutural sobreposto com capa de acabamento em alumínio sob medida e ancoragem química',
      clearance: 'Montagem sobre piso acabado sem quebrar o contrapiso · zero colunas verticais',
      application: 'Varandas gourmet térreas elevadas, sacadas prontas e patamares',
    },
    variations: [
      {
        id: 'gc-05-02-v1',
        shortLabel: 'Varanda Preto Fosco',
        title: 'Perfil U Aparente Sobreposto em Varanda Gourmet',
        caption:
          'Calha estrutural preta fosca ancorada diretamente sobre a borda da laje pronta, combinando rigidez e limpeza visual com vidro laminado fumê.',
        kind: 'image',
        imageUrl: guarda0502Img,
        imageAlt:
          'Varanda gourmet térrea brasileira com guarda-corpo em vidro laminado fumê sobre perfil U aparente preto fosco fixado diretamente no piso.',
      },
      {
        id: 'gc-05-02-v2',
        shortLabel: 'Escada Grafite',
        title: 'Escada Externa com Perfil U Sobreposto Grafite',
        caption:
          'Calha em alumínio grafite fosco (#343D46) fixada diretamente sobre a lateral da escada de alvenaria, acompanhando a inclinação dos degraus.',
        kind: 'image',
        imageUrl: guarda0502Img2,
        imageAlt:
          'Escada externa residencial com guarda-corpo em vidro laminado incolor sobre perfil U aparente em alumínio grafite fosco.',
      },
      {
        id: 'gc-05-02-v3',
        shortLabel: 'Sacada Verde Prata',
        title: 'Sacada Lateral em Alumínio Prata Fosco e Vidro Verde',
        caption:
          'Montagem limpa sobre o piso pronto de porcelanato sem quebrar o revestimento, com vidro laminado verde 10/12 mm e acabamento anodizado natural.',
        kind: 'image',
        imageUrl: guarda0502Img3,
        imageAlt:
          'Sacada lateral de sobrado brasileiro com guarda-corpo em vidro laminado verde montado em perfil U aparente anodizado prata fosco.',
      },
    ],
  },
  {
    id: 'gc-05-03',
    code: '05.03',
    tag: '05.03 · Botões / Spigots na Base',
    title: 'Fixação Pontual por Botões / Spigots na Base',
    technicalSummary:
      'Pinças maciças (spigots) em Aço Inox 304 ancoradas ao piso, elevando o vidro laminado 10/12 mm para drenagem natural livre.',
    description:
      'Solução resistente ao sol, chuva e cloro para cercamento de piscinas, decks e áreas externas sem acumular água ou sujeira junto ao vidro.',
    imageUrl: guarda0503Img,
    imageAlt:
      'Área de piscina residencial simples no Paraná com cercamento em vidro laminado incolor fixado por spigots de aço inox 304 na base com vão de drenagem.',
    simVariant: 'torres',
    defaultFinishId: 'incolor',
    defaultSecondaryId: 'inox',
    specs: {
      norm: 'ABNT NBR 14718 · NBR 7199:2025',
      glass: 'Vidro laminado de segurança 10 mm ou 12 mm com bordas lapidadas e cantos seguros',
      hardware: 'Torres/pinças spigots maciças em Aço Inox AISI 304 polido, escovado ou preto fosco',
      clearance: 'Vão inferior livre para escoamento de chuva e lavagem de deck · resistente ao cloro',
      application: 'Cercamento de piscinas residenciais, decks e varandas descobertas',
    },
    variations: [
      {
        id: 'gc-05-03-v1',
        shortLabel: 'Piscina Inox Polido',
        title: 'Cercamento de Piscina com Spigots Inox 304',
        caption:
          'Ancoragem pontual firme diretamente no piso antiderrapante, preservando a visibilidade da área de lazer e garantindo drenagem contínua.',
        kind: 'image',
        imageUrl: guarda0503Img,
        imageAlt:
          'Área de piscina residencial simples no Paraná com cercamento em vidro laminado incolor fixado por spigots de aço inox 304 na base com vão de drenagem.',
      },
      {
        id: 'gc-05-03-v2',
        shortLabel: 'Deck Preto Fosco',
        title: 'Deck Elevado com Spigots Preto Fosco e Vidro Fumê',
        caption:
          'Torres maciças em acabamento preto fosco sustentando vidro laminado fumê com vão inferior livre para escoamento de água da chuva.',
        kind: 'image',
        imageUrl: guarda0503Img2,
        imageAlt:
          'Deck elevado residencial com guarda-corpo em vidro laminado fumê fixado por spigots pretos foscos na base.',
      },
      {
        id: 'gc-05-03-v3',
        shortLabel: 'Patamar Inox Escovado',
        title: 'Patamar de Lazer com Spigots Inox Escovado',
        caption:
          'Fixação sobre pedra clara com spigots em aço inox 304 escovado, garantindo resistência às intempéries e facilidade de limpeza.',
        kind: 'image',
        imageUrl: guarda0503Img3,
        imageAlt:
          'Patamar elevado de área de lazer térrea residencial com guarda-corpo em vidro laminado incolor e spigots em aço inox 304 escovado.',
      },
    ],
  },
  {
    id: 'gc-05-04',
    code: '05.04',
    tag: '05.04 · Botões Laterais (Standoff)',
    title: 'Fixação Lateral ou Frontal por Torres / Pinças (Standoff)',
    technicalSummary:
      'Prolongadores maciços em Aço Inox 304 ancorados na face externa da viga ou degraus, mantendo 100% da largura útil da escada.',
    description:
      'Favorito em escadas internas e mezaninos: libera totalmente os degraus para circulação confortável e destaca o desenho arquitetônico da escada.',
    imageUrl: guarda0504Img,
    imageAlt:
      'Escada interna reta de sobrado residencial com guarda-corpo em vidro laminado verde fixado na lateral da viga por botões standoff em aço inox escovado.',
    simVariant: 'botoes',
    defaultFinishId: 'verde',
    defaultSecondaryId: 'inox',
    specs: {
      norm: 'ABNT NBR 14718 · NBR 7199:2025',
      glass: 'Vidro laminado de segurança 10 mm ou 12 mm com furação técnica precisa',
      hardware: 'Botões prolongadores standoff em Aço Inox 304 escovado, polido ou preto fosco c/ buchas isolantes',
      clearance: 'Fixação lateral externa não reduz nenhum centímetro da largura dos degraus',
      application: 'Escadas internas retas ou em L, passarelas e bordas de mezanino',
    },
    variations: [
      {
        id: 'gc-05-04-v1',
        shortLabel: 'Escada Inox Verde',
        title: 'Escada Residencial com Prolongadores Standoff Inox 304',
        caption:
          'Ancoragem lateral na viga de concreto mantém a passagem dos degraus 100% livre e acompanha com precisão a inclinação da escada.',
        kind: 'image',
        imageUrl: guarda0504Img,
        imageAlt:
          'Escada interna reta de sobrado residencial com guarda-corpo em vidro laminado verde fixado na lateral da viga por botões standoff em aço inox escovado.',
      },
      {
        id: 'gc-05-04-v2',
        shortLabel: 'Mezanino Preto Fosco',
        title: 'Mezanino de Sala com Fixação Pontual Preto Fosco',
        caption:
          'Torres e prolongadores pretos foscos instalados junto à borda da laje liberam toda a área útil do mezanino em porcelanato amadeirado.',
        kind: 'image',
        imageUrl: guarda0504Img2,
        imageAlt:
          'Mezanino residencial interno com guarda-corpo em vidro laminado incolor 12mm e ferragens pontuais pretas foscas na borda da laje.',
      },
      {
        id: 'gc-05-04-v3',
        shortLabel: 'Escada L Inox Bronze',
        title: 'Patamar em L com Pinças Inox Polido e Vidro Bronze',
        caption:
          'Vidro laminado bronze combinado com ferragens em aço inox polido preserva o vão de circulação dos degraus em granito claro.',
        kind: 'image',
        imageUrl: guarda0504Img3,
        imageAlt:
          'Patamar de escada interna em L com guarda-corpo em vidro laminado bronze e torres pontuais em aço inox 304 polido.',
      },
    ],
  },
  {
    id: 'gc-05-05',
    code: '05.05',
    tag: '05.05 · Encaixilhado / Gradil',
    title: 'Encaixilhado (Gradil / Montantes + Corrimão), Inox ou Alumínio sem Vidro',
    technicalSummary:
      'Estrutura rígida com montantes verticais e corrimão superior integrado (ABNT NBR 14718), com vidro laminado 8/10 mm ou gradil tubular.',
    description:
      'Máxima rigidez e ergonomia de apoio para sacadas urbanas, pavimentos altos e escadas, combinando perfis de alumínio sob medida ou aço inox.',
    imageUrl: guarda0505Img,
    imageAlt:
      'Sacada frontal de sobrado urbano em Umuarama-PR com guarda-corpo encaixilhado em alumínio grafite fosco, montantes verticais, corrimão superior e vidro laminado bronze.',
    simVariant: 'colunas-corrimao',
    defaultFinishId: 'fume',
    defaultSecondaryId: 'preto',
    specs: {
      norm: 'ABNT NBR 14718 · NBR 7199:2025 · NBR 10821 (quando aplicável)',
      glass: 'Vidro laminado 8 mm / 10 mm encaixilhado ou opção em gradil tubular sem vidro',
      hardware: 'Montantes estruturais e corrimão superior em alumínio pintado sob medida ou Aço Inox 304',
      clearance: 'Corrimão contínuo garante amarração mecânica superior e apoio ergonômico firme',
      application: 'Sacadas frontais de sobrados, edifícios residenciais e escadas de uso intenso',
    },
    variations: [
      {
        id: 'gc-05-05-v1',
        shortLabel: 'Grafite + Bronze',
        title: 'Sacada Urbana com Sistema Encaixilhado Grafite + Bronze',
        caption:
          'Montantes verticais e corrimão superior em alumínio grafite fosco (#343D46) emoldurando painéis em vidro laminado bronze com alta rigidez.',
        kind: 'image',
        imageUrl: guarda0505Img,
        imageAlt:
          'Sacada frontal de sobrado urbano em Umuarama-PR com guarda-corpo encaixilhado em alumínio grafite fosco, montantes verticais, corrimão superior e vidro laminado bronze.',
      },
      {
        id: 'gc-05-05-v2',
        shortLabel: 'Preto + Incolor',
        title: 'Varanda de Sobrado em Alumínio Preto Fosco e Vidro Incolor',
        caption:
          'Montantes verticais sem travessas horizontais escaláveis e corrimão contínuo preto fosco sobre painéis laminados incolores 10 mm.',
        kind: 'image',
        imageUrl: guarda0505Img2,
        imageAlt:
          'Varanda superior de sobrado brasileiro com guarda-corpo encaixilhado preto fosco, corrimão superior contínuo e vidro laminado incolor.',
      },
      {
        id: 'gc-05-05-v3',
        shortLabel: 'Gradil Branco s/ Vidro',
        title: 'Gradil Tubular Vertical em Alumínio Branco sem Vidro',
        caption:
          'Opção em barras verticais fechadas sem vidro em alumínio branco eletrostático, mantendo ventilação livre e vão seguro conforme ABNT NBR 14718.',
        kind: 'image',
        imageUrl: guarda0505Img3,
        imageAlt:
          'Sacada frontal residencial com gradil tubular vertical em alumínio branco eletrostático sem vidro e corrimão contínuo.',
      },
    ],
  },
  {
    id: 'gc-05-06',
    code: '05.06',
    tag: '05.06 · Portinhola Móvel Integrada',
    title: 'Portinhola Móvel Integrada (Giro 90° com Mola e Trava)',
    technicalSummary:
      'Portão de acesso em vidro laminado 10 mm (altura mín. 1,10 m), mola de fechamento e trava elevada voltada para o lado seguro.',
    description:
      'Controle seguro de passagem para crianças pequenas e pets em topos de escada e cercamentos de piscina, sem abrir sobre o vazio.',
    imageUrl: guarda0506Img,
    imageAlt:
      'Topo de escada residencial interna em sobrado brasileiro com portinhola móvel integrada em vidro laminado incolor, alumínio branco, mola e trava elevada voltada para o patamar seguro.',
    simVariant: 'colunas-corrimao',
    defaultFinishId: 'incolor',
    defaultSecondaryId: 'embutido',
    specs: {
      norm: 'ABNT NBR 14718 · NBR 7199:2025',
      glass: 'Vidro laminado de segurança 10 mm integrado ao alinhamento do guarda-corpo',
      hardware: 'Dobradiças com mola de fechamento automático mecânico e trava de segurança elevada em aço inox',
      clearance: 'Giro 90° sempre para o lado seguro do patamar · nunca abre sobre o vão da escada',
      application: 'Topos de escada interna, acessos de piscina e passagens de varanda',
    },
    variations: [
      {
        id: 'gc-05-06-v1',
        shortLabel: 'Topo de Escada',
        title: 'Portinhola com Mola e Trava Elevada no Topo de Escada',
        caption:
          'Folha de giro 90° com abertura exclusiva para o lado interno do patamar seguro e trava posicionada fora do alcance infantil.',
        kind: 'image',
        imageUrl: guarda0506Img,
        imageAlt:
          'Topo de escada residencial interna em sobrado brasileiro com portinhola móvel integrada em vidro laminado incolor, alumínio branco, mola e trava elevada voltada para o patamar seguro.',
      },
      {
        id: 'gc-05-06-v2',
        shortLabel: 'Acesso Piscina',
        title: 'Portinhola de Piscina com Ferragens Preto Fosco e Trava Alta',
        caption:
          'Dobradiças com mola de retorno automático e fecho elevado voltado para fora da área molhada, reforçando a proteção infantil no quintal.',
        kind: 'image',
        imageUrl: guarda0506Img2,
        imageAlt:
          'Cercamento residencial de piscina com portinhola móvel integrada em vidro laminado incolor, dobradiças pretas foscas com mola e trava elevada.',
      },
      {
        id: 'gc-05-06-v3',
        shortLabel: 'Entrada de Varanda',
        title: 'Portinhola em Vidro Fumê e Inox Escovado na Varanda',
        caption:
          'Abertura controlada de 90° voltada sempre para o patamar seguro, mantendo continuidade estética com o vidro laminado fumê.',
        kind: 'image',
        imageUrl: guarda0506Img3,
        imageAlt:
          'Entrada de varanda residencial elevada com portinhola móvel em vidro laminado fumê, dobradiças com mola e trava elevada em aço inox 304 escovado.',
      },
    ],
  },
];

const CONVERSATION_STEPS = [
  {
    number: '01',
    title: 'Conte sua ideia',
    description: 'Envie fotos do local (escada, sacada, mezanino ou piscina) e o comprimento aproximado.',
  },
  {
    number: '02',
    title: 'Defina os detalhes',
    description: 'Avaliamos o tipo de fixação, a altura mínima de 1,10 m e o vidro laminado ideal.',
  },
  {
    number: '03',
    title: 'Solicite seu orçamento',
    description: 'Receba a proposta técnica após avaliação e medição presencial in loco.',
  },
];

export const GuardaCorpoDeVidroPage: React.FC<PageProps> = ({ onNavigate }) => {
  const service = getServiceBySlug('guarda-corpo-de-vidro')!;
  const config = SPECIALTY_PAGE_CONFIGS['guarda-corpo-de-vidro'];
  const media = SPECIALTY_MEDIA_REGISTRY['guarda-corpo-de-vidro'];
  const { preselectServiceModel } = useQuoteCart();

  const [heroImgFailed, setHeroImgFailed] = useState(false);
  const [bannerImgFailed, setBannerImgFailed] = useState(false);
  const [failedCardImages, setFailedCardImages] = useState<Record<string, boolean>>({});
  const [expandedSpecId, setExpandedSpecId] = useState<string | null>(null);
  const [activeCarouselModel, setActiveCarouselModel] = useState<CarouselModelItem | null>(null);
  const [selectedModel, setSelectedModel] = useState<StackedGuardaCorpoModel>(
    GUARDA_CORPO_STACKED_MODELS[0]
  );
  const [simFinishId, setSimFinishId] = useState<string>('incolor');
  const [simSecondaryId, setSimSecondaryId] = useState<string>('embutido');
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

  const resolveCatalogModelLabel = (model: StackedGuardaCorpoModel): string => {
    const exactMatch = service.models.find((m) => m.startsWith(`${model.code} · `));
    return exactMatch || `${model.code} · ${model.title}`;
  };

  const handleSelectModelForQuote = (
    model: StackedGuardaCorpoModel,
    targetSection: 'simulador-guarda-corpo' | 'orcador-guarda-corpo' = 'orcador-guarda-corpo'
  ) => {
    setSelectedModel(model);
    setSimFinishId(model.defaultFinishId);
    setSimSecondaryId(model.defaultSecondaryId);
    preselectServiceModel('guarda-corpo-de-vidro', resolveCatalogModelLabel(model));
    scrollToSection(targetSection);
  };

  const openCarouselForModel = (card: StackedGuardaCorpoModel) => {
    setActiveCarouselModel({
      id: card.id,
      codeTag: card.tag,
      title: card.title,
      subtitle: card.specs.application,
      simVariant: card.simVariant,
      fallbackFamily: 'guarda-corpo',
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
            <span className="font-bold text-[#123B60]">Guarda-Corpo de Vidro</span>
          </nav>

          <button
            type="button"
            onClick={() => scrollToSection('orcador-guarda-corpo')}
            className="hidden sm:inline-flex items-center gap-1.5 font-semibold text-[#123B60] hover:text-[#45B8E8] transition-colors cursor-pointer"
          >
            <SlidersHorizontal className="w-3.5 h-3.5 text-[#45B8E8]" />
            <span>Simulador &amp; Orçamento</span>
          </button>
        </div>
      </div>

      {/* 1. CABEÇALHO HERO PANORÂMICO (16:9 ORIGINAL PRESERVADO) */}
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
                  family="guarda-corpo"
                  variant="embutido"
                  finishId="incolor"
                  secondaryId="inox"
                  controlPercent={60}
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
              ESPECIALIDADE 05 · UMUARAMA E REGIÃO
            </p>

            <h1 className="font-editorial text-3xl sm:text-4xl lg:text-[44px] font-semibold leading-[1.12] tracking-[-0.015em] text-[#FFFFFF]">
              Guarda-Corpo de Vidro Laminado com Máxima Segurança e Leveza
            </h1>

            <p className="text-base sm:text-lg font-medium text-[#45B8E8] leading-snug">
              Sistemas sob medida em vidro laminado de segurança para escadas, sacadas, mezaninos e
              piscinas
            </p>

            <p className="text-sm sm:text-[15px] text-[#F5F8FA]/90 leading-relaxed">
              Altura mínima de 1,10 m e aplicação obrigatória de vidro laminado em desníveis em
              conformidade com as normas ABNT NBR 14718 e NBR 7199:2025 em Umuarama e região.***
            </p>

            <div className="pt-3 flex flex-wrap items-center gap-3.5">
              <button
                type="button"
                onClick={() => handleSelectModelForQuote(selectedModel, 'orcador-guarda-corpo')}
                className="inline-flex items-center justify-center gap-2 px-6 py-3 bg-[#45B8E8] hover:bg-[#FFFFFF] text-[#123B60] font-bold text-sm rounded-sm transition-colors shadow-md cursor-pointer whitespace-nowrap"
              >
                <span>Solicitar orçamento*</span>
                <ArrowRight className="w-4 h-4" />
              </button>

              <button
                type="button"
                onClick={() => scrollToSection('modelos-guarda-corpo')}
                className="inline-flex items-center justify-center gap-2 px-6 py-3 border border-white/55 bg-[#123B60]/45 hover:bg-white/10 text-[#FFFFFF] font-semibold text-sm rounded-sm transition-colors cursor-pointer whitespace-nowrap"
              >
                <span>Ver modelos</span>
                <ArrowDown className="w-4 h-4 text-[#45B8E8]" />
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* 2. CARDS EMPILHADOS HORIZONTAIS (MODELOS OFICIAIS 05.01–05.06) */}
      <section
        id="modelos-guarda-corpo"
        data-st-section
        className="py-12 sm:py-16 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 scroll-mt-16"
      >
        <div className="mb-8 sm:mb-10 space-y-2">
          <h2 className="font-editorial text-2xl sm:text-3xl lg:text-[34px] font-semibold text-[#123B60] tracking-[-0.015em]">
            Sistemas de Fixação e Modelos de Guarda-Corpo
          </h2>
          <p className="text-sm sm:text-base text-[#343D46]">
            Compare fixação embutida no piso, base sobreposta, spigots, botões laterais standoff,
            gradil encaixilhado e portinhola integrada. Clique em qualquer modelo para abrir o
            carrossel automático de 4s.**
          </p>
        </div>

        <div data-st-group>
          {GUARDA_CORPO_STACKED_MODELS.map((card) => {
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
                  aria-label={`Ampliar detalhes e variações de ${card.tag} — ${card.title}`}
                  className="flex flex-col md:flex-row cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#45B8E8] focus-visible:ring-inset"
                >
                  {/* Esquerda (md:w-[38%]): Fotografia arquitetônica limpa 4:3 (sem selo sobreposto) */}
                  <div className="md:w-[38%] shrink-0 aspect-[4/3] md:aspect-auto md:min-h-[230px] bg-[#F5F8FA] overflow-hidden border-b md:border-b-0 md:border-r border-[#ADB8C2]/30">
                    {imgFailed ? (
                      <div className="w-full h-full flex items-center justify-center p-2 bg-[#123B60]">
                        <SpecialtyKinematicSimulator
                          family="guarda-corpo"
                          variant={card.simVariant}
                          finishId={card.defaultFinishId}
                          secondaryId={card.defaultSecondaryId}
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

                  {/* Direita (md:w-[62%] p-6): Conteúdo técnico e comercial */}
                  <div className="md:w-[62%] p-5 sm:p-6 flex flex-col justify-between gap-4">
                    <div>
                      <p className="text-xs font-semibold text-[#123B60] font-mono-tech tabular-nums mb-2">
                        {card.tag}
                      </p>

                      <h3 className="text-lg sm:text-[19px] font-bold text-[#123B60] leading-snug mb-3">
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
                          handleSelectModelForQuote(card, 'orcador-guarda-corpo');
                        }}
                        className="px-4 py-2 bg-[#45B8E8] hover:bg-[#123B60] text-[#123B60] hover:text-[#FFFFFF] text-xs font-bold rounded-sm transition-colors cursor-pointer whitespace-nowrap"
                      >
                        Solicitar orçamento*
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
                              Ferragens e Ancoragem
                            </dt>
                            <dd className="text-[#343D46] mt-0.5">{card.specs.hardware}</dd>
                          </div>
                          <div>
                            <dt className="font-bold text-[#123B60] uppercase tracking-wider text-[10px]">
                              Altura e Operação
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
                            family="guarda-corpo"
                            variant={card.simVariant}
                            finishId={card.defaultFinishId}
                            secondaryId={card.defaultSecondaryId}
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

      {/* SIMULADOR INTERATIVO COMPACTO OPCIONAL (REAPROVEITADO, SEM TRIAGEM VL- PÚBLICA) */}
      <section
        id="simulador-guarda-corpo"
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
                  htmlFor="gc-model-select"
                  className="block text-xs font-semibold text-[#123B60]"
                >
                  Sistema de Fixação
                </label>
                <select
                  id="gc-model-select"
                  value={selectedModel.id}
                  onChange={(e) => {
                    const found = GUARDA_CORPO_STACKED_MODELS.find(
                      (m) => m.id === e.target.value
                    );
                    if (found) {
                      setSelectedModel(found);
                      setSimFinishId(found.defaultFinishId);
                      setSimSecondaryId(found.defaultSecondaryId);
                      preselectServiceModel(
                        'guarda-corpo-de-vidro',
                        resolveCatalogModelLabel(found)
                      );
                    }
                  }}
                  className="w-full border border-[#ADB8C2] rounded-sm px-3 py-2 text-xs sm:text-sm text-[#123B60] bg-white focus:outline-none focus:border-[#45B8E8]"
                >
                  {GUARDA_CORPO_STACKED_MODELS.map((m) => (
                    <option key={m.id} value={m.id}>
                      {m.code} · {m.title}
                    </option>
                  ))}
                </select>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <span className="block text-xs font-semibold text-[#123B60] mb-1.5">
                    Vidro Laminado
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
                        {opt.label.replace('Laminado ', '')}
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
                  <span>Visualização da barreira e ancoragem</span>
                  <span className="font-mono-tech tabular-nums">{simControlPercent}%</span>
                </div>
                <input
                  type="range"
                  min={0}
                  max={100}
                  value={simControlPercent}
                  onChange={(e) => setSimControlPercent(Number(e.target.value))}
                  aria-label="Ajustar visualização cinética do guarda-corpo"
                  className="w-full accent-[#123B60] cursor-pointer"
                />
              </div>

              <button
                type="button"
                onClick={() => handleSelectModelForQuote(selectedModel, 'orcador-guarda-corpo')}
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-5 py-2.5 bg-[#45B8E8] hover:bg-[#123B60] text-[#123B60] hover:text-[#FFFFFF] font-bold text-xs sm:text-sm rounded-sm transition-colors cursor-pointer"
              >
                <span>Levar configuração para o orçamento*</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>

            <div className="lg:col-span-7 rounded-lg overflow-hidden border border-[#ADB8C2]/45 bg-[#123B60] aspect-[16/10]">
              <SpecialtyKinematicSimulator
                family="guarda-corpo"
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
      <TechnicalQuoteCart
        defaultServiceSlug="guarda-corpo-de-vidro"
        sectionId="orcador-guarda-corpo"
      />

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

      {/* BANNER DE FECHAMENTO */}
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
          <div className="max-w-lg space-y-4">
            <h2 className="font-editorial text-2xl sm:text-3xl font-semibold text-[#FFFFFF] leading-tight">
              Vamos proteger sua escada, sacada ou piscina?
            </h2>
            <p className="text-sm text-[#F5F8FA]/85 leading-relaxed">
              Guarda-corpo em vidro laminado sob medida com medição e instalação pela Vidraçaria
              Liderança em Umuarama e região.
            </p>
            <div className="pt-1">
              <button
                type="button"
                onClick={() => handleSelectModelForQuote(selectedModel, 'orcador-guarda-corpo')}
                className="inline-flex items-center gap-2 px-6 py-3 bg-[#45B8E8] hover:bg-[#FFFFFF] text-[#123B60] font-bold text-sm rounded-sm transition-colors shadow-md cursor-pointer"
              >
                <span>Conversar sobre meu projeto*</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* 4. RODAPÉ DE NOTAS TÉCNICAS (DIRETRIZ VL · ABNT NBR 14718 & NBR 7199:2025) */}
      <div className="bg-[#FFFFFF] pt-8 pb-10">
        <div
          role="note"
          aria-label="Notas técnicas e comerciais"
          className="text-[10px] leading-snug text-[#64748B] border-t border-gray-200 pt-4 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 space-y-1"
        >
          <p>
            * Nota Técnica · Diretriz VL (ABNT NBR 14718 · NBR 7199:2025): Consulte a
            disponibilidade e as configurações compatíveis com seu ambiente. Medidas, ferragens,
            materiais e desempenho são definidos na avaliação técnica, e todo pedido só é efetivado
            após medição in loco. A Vidraçaria Liderança atua exclusivamente na venda e instalação
            sob medida, não se responsabilizando por projetos arquitetônicos, estruturais ou de
            engenharia, que devem contar com responsável técnico próprio (ART/RRT).
          </p>
          <p>
            ** As imagens representam modelos de referência para instalações sob medida. Tonalidades,
            perfis e ferragens variam conforme disponibilidade e especificação final do projeto.
          </p>
          <p>
            *** Altura mínima de 1,10 m e vidro laminado de segurança obrigatório em desníveis
            conforme ABNT NBR 14718 e NBR 7199:2025; a resistência estrutural da laje, viga ou
            mureta de ancoragem deve contar com validação técnica própria (ART/RRT).
          </p>
        </div>
      </div>

      {/* Modal Reutilizável: Painel Deslizante com Carrossel Automático (4s) e Barra #45B8E8 */}
      <ModelVariationCarouselModal
        model={activeCarouselModel}
        onClose={() => setActiveCarouselModel(null)}
        onRequestQuote={(selected) => {
          const found = GUARDA_CORPO_STACKED_MODELS.find((m) => m.id === selected.id);
          if (found) handleSelectModelForQuote(found, 'orcador-guarda-corpo');
        }}
      />
    </motion.div>
  );
};

export default GuardaCorpoDeVidroPage;
