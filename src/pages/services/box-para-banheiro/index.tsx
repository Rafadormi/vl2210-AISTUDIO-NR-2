import React, { useEffect, useRef, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Shield,
  ArrowRight,
  ArrowDown,
  ArrowUp,
  ChevronRight,
  ChevronDown,
  ChevronUp,
  Images,
  MapPin,
  Phone,
  Clock,
  CheckCircle2,
  SlidersHorizontal,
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
import { ArchitecturalIllustration } from '../../../components/ArchitecturalIllustration';
import {
  ModelVariationCarouselModal,
  type CarouselModelItem,
} from '../../../components/ModelVariationCarouselModal';
import { TechnicalQuoteCart } from '../../../components/TechnicalQuoteCart';
import { useQuoteCart } from '../../../context/QuoteCartContext';
import { useServiceScrollTrigger } from '../../../hooks/useMobileScrollTrigger';

// Fotografias arquitetônicas regionais 4:3 (18/18 capas + 3 fotos nos 6 carros-chefe)
import box0101Capa from '../../../assets/images/box_01_01_1_1797620139235.jpg';
import box0101Var2 from '../../../assets/images/box_0101_var2_1797621441193.jpg';
import box0101Var3 from '../../../assets/images/box_0101_var3_1797621442143.jpg';
import box0102Capa from '../../../assets/images/box_0102_capa_1797621387053.jpg';
import box0103Capa from '../../../assets/images/box_0103_capa_1797621387411.jpg';
import box0104Capa from '../../../assets/images/box_0104_capa_1797621387719.jpg';
import box0105Capa from '../../../assets/images/box_01_06_1_1797620139697.jpg';
import box0105Var2 from '../../../assets/images/box_0105_var2_1797621443787.jpg';
import box0105Var3 from '../../../assets/images/box_0105_var3_1797621443160.jpg';
import box0106Capa from '../../../assets/images/box_01_02_1_1797620141658.jpg';
import box0106Var2 from '../../../assets/images/box_0106_var2_1797621444586.jpg';
import box0106Var3 from '../../../assets/images/box_0106_var3_1797621445046.jpg';
import box0107Capa from '../../../assets/images/box_0107_capa_1797621389869.jpg';
import box0108Capa from '../../../assets/images/box_0108_capa_1797621390914.jpg';
import box0109Capa from '../../../assets/images/box_0109_capa_1797621389074.jpg';
import box0110Capa from '../../../assets/images/box_0110_capa_1797621409937.jpg';
import box0111Capa from '../../../assets/images/box_0111_capa_1797621411061.jpg';
import box0112Capa from '../../../assets/images/box_01_03_1_1797620140127.jpg';
import box0112Var2 from '../../../assets/images/box_0112_var2_1797621487680.jpg';
import box0112Var3 from '../../../assets/images/box_0112_var3_1797621485364.jpg';
import box0113Capa from '../../../assets/images/box_0113_capa_1797621411259.jpg';
import box0114Capa from '../../../assets/images/box_0114_capa_1797621412550.jpg';
import box0115Capa from '../../../assets/images/box_01_14_1_1797620142713.jpg';
import box0115Var2 from '../../../assets/images/box_0115_var2_1797621485859.jpg';
import box0115Var3 from '../../../assets/images/box_0115_var3_1797621487023.jpg';
import box0116Capa from '../../../assets/images/box_0116_capa_1797621412150.jpg';
import box0117Capa from '../../../assets/images/box_01_08_1_1797620141395.jpg';
import box0117Var2 from '../../../assets/images/box_0117_var2_1797621462701.jpg';
import box0117Var3 from '../../../assets/images/box_0117_var3_1797621486322.jpg';
import box0118Capa from '../../../assets/images/box_0118_capa_1797621413363.jpg';

interface BoxExtraSlide {
  shortLabel: string;
  title: string;
  caption: string;
  imageUrl: string;
  imageAlt: string;
}

interface BoxMediaBundle {
  imageUrl: string;
  imageAlt: string;
  extraSlides?: BoxExtraSlide[];
}

const BOX_MEDIA_BUNDLES: Partial<Record<ModelTechnicalCode, BoxMediaBundle>> = {
  '01.01': {
    imageUrl: box0101Capa,
    imageAlt:
      'Box de correr convencional 1F+1M em vidro temperado incolor 8mm com perfis pretos em banheiro de Umuarama.',
    extraSlides: [
      {
        shortLabel: 'Acabamento Branco',
        title: 'Correr Convencional F1 — Perfis Brancos e Vidro Incolor',
        caption:
          'Trilho superior embutido em alumínio branco fosco e puxador clean para banheiros residenciais claros.',
        imageUrl: box0101Var2,
        imageAlt:
          'Box de correr convencional 1F+1M com perfis brancos em alumínio e vidro temperado incolor 8mm.',
      },
      {
        shortLabel: 'Vidro Fumê',
        title: 'Correr Convencional F1 — Vidro Fumê com Perfil Preto',
        caption:
          'Privacidade visual equilibrada em vidro temperado fumê 8mm com vedação inferior anti-respingo.',
        imageUrl: box0101Var3,
        imageAlt:
          'Box de correr convencional 1F+1M em vidro temperado fumê 8mm com perfis preto fosco.',
      },
    ],
  },
  '01.02': {
    imageUrl: box0102Capa,
    imageAlt:
      'Box de correr convencional F2 com 3 folhas (2 fixas laterais e 1 porta central) em vidro temperado 8mm.',
  },
  '01.03': {
    imageUrl: box0103Capa,
    imageAlt:
      'Box de correr convencional F3 com 4 folhas (2 fixas e 2 móveis centrais) em suíte ampla com abertura simétrica.',
  },
  '01.04': {
    imageUrl: box0104Capa,
    imageAlt:
      'Box de correr telescópico multi-trilhos 1F+2M em vidro temperado 8mm ampliando o vão útil de passagem.',
  },
  '01.05': {
    imageUrl: box0105Capa,
    imageAlt:
      'Box Elegance com roldanas aparentes em aço inox 304 escovado e vidro temperado 8mm incolor.',
    extraSlides: [
      {
        shortLabel: 'Preto Fosco',
        title: 'Box Roldana Aparente — Kit Preto Fosco e Vidro Incolor',
        caption:
          'Varão superior aparente e roldanas blindadas em preto fosco combinando com metais contemporâneos.',
        imageUrl: box0105Var2,
        imageAlt:
          'Box Elegance com roldanas aparentes em acabamento preto fosco e vidro temperado incolor 8mm.',
      },
      {
        shortLabel: 'Detalhe Roldana',
        title: 'Roldana Maciça em Aço Inox 304 e Batente Silencioso',
        caption:
          'Rolamento blindado com deslize leve, trava anti-descarrilamento e acabamento de alto padrão.',
        imageUrl: box0105Var3,
        imageAlt:
          'Detalhe técnico das roldanas aparentes maciças em aço inox 304 escovado sobre tubo superior.',
      },
    ],
  },
  '01.06': {
    imageUrl: box0106Capa,
    imageAlt:
      'Box de canto em L 90 graus em vidro temperado 8mm para chuveiro de quina em banheiro compacto.',
    extraSlides: [
      {
        shortLabel: 'Perfil Branco',
        title: 'Box de Canto em L 90° — Perfis Brancos e Vedação de Quina',
        caption:
          'Encontro central em 90 graus com perfis magnéticos que impedem vazamento no encontro das portas.',
        imageUrl: box0106Var2,
        imageAlt:
          'Box de canto em L 90 graus com alumínio branco e vidro temperado incolor 8mm em banheiro compacto.',
      },
      {
        shortLabel: 'Vidro Fumê',
        title: 'Box de Canto em L 90° — Vidro Fumê e Alumínio Preto',
        caption:
          'Configuração em L aproveitando a quina do chuveiro com contraste moderno em preto fosco.',
        imageUrl: box0106Var3,
        imageAlt:
          'Box de canto em L 90 graus com vidro temperado fumê 8mm e perfis preto fosco.',
      },
    ],
  },
  '01.07': {
    imageUrl: box0107Capa,
    imageAlt:
      'Box de canto em L 90 graus com roldana aparente em aço inox escovado e vidro temperado 8mm.',
  },
  '01.08': {
    imageUrl: box0108Capa,
    imageAlt:
      'Box em U de 3 faces envidraçadas em vidro temperado 8mm para área de banho encostada em parede única.',
  },
  '01.09': {
    imageUrl: box0109Capa,
    imageAlt:
      'Box de abrir giro 90 graus parede-vidro sem fixo em vidro temperado 8mm com dobradiças em inox.',
  },
  '01.10': {
    imageUrl: box0110Capa,
    imageAlt:
      'Box de abrir giro 90 graus com visor fixo lateral 1F+1M em vidro temperado 8mm e ferragens pretas.',
  },
  '01.11': {
    imageUrl: box0111Capa,
    imageAlt:
      'Box vai-e-vem pivotante 180 graus em vidro temperado 8mm facilitando acessibilidade e circulação.',
  },
  '01.12': {
    imageUrl: box0112Capa,
    imageAlt:
      'Box articulado camarão sanfonado com dobradiças em inox liberando quase todo o vão de passagem.',
    extraSlides: [
      {
        shortLabel: 'Folhas Recolhidas',
        title: 'Box Articulado Camarão — Recolhimento Total Contra a Parede',
        caption:
          'As folhas dobram em V com suavidade, liberando até 90% da passagem livre em banheiros estreitos.',
        imageUrl: box0112Var2,
        imageAlt:
          'Box articulado camarão com folhas dobradas contra a parede liberando quase toda a passagem.',
      },
      {
        shortLabel: 'Acabamento Preto',
        title: 'Box Articulado Camarão — Dobradiças Preto Fosco e Vidro Incolor',
        caption:
          'Ferragens reforçadas em latão/inox preto fosco com vedação inferior e encontro preciso.',
        imageUrl: box0112Var3,
        imageAlt:
          'Box articulado camarão em vidro temperado 8mm com dobradiças e perfis preto fosco.',
      },
    ],
  },
  '01.13': {
    imageUrl: box0113Capa,
    imageAlt:
      'Box pentagonal chanfrado em 135 graus com dois fixos laterais e porta diagonal em vidro temperado 8mm.',
  },
  '01.14': {
    imageUrl: box0114Capa,
    imageAlt:
      'Box meia-lua curvo com vidro temperado termoformado e trilho radial sob medida.',
  },
  '01.15': {
    imageUrl: box0115Capa,
    imageAlt:
      'Box Walk-In em painel fixo único de vidro temperado 10mm com perfil U discreto e entrada livre.',
    extraSlides: [
      {
        shortLabel: 'Com Defletor',
        title: 'Box Walk-In com Aba Defletora Móvel Articulada',
        caption:
          'Painel fixo combinado com aba articulada em 90° para conter respingos mantendo passagem livre.',
        imageUrl: box0115Var2,
        imageAlt:
          'Box Walk-In em vidro temperado com painel fixo e aba defletora articulada contendo respingos.',
      },
      {
        shortLabel: 'Vidro Canelado',
        title: 'Box Walk-In em Vidro Temperado Canelado com Perfil Preto',
        caption:
          'Textura arquitetônica canelada que filtra a visão mantendo luminosidade natural no banho.',
        imageUrl: box0115Var3,
        imageAlt:
          'Box Walk-In em vidro temperado canelado com perfil U preto fosco em suíte contemporânea.',
      },
    ],
  },
  '01.16': {
    imageUrl: box0116Capa,
    imageAlt:
      'Box sobre borda de banheira em vidro temperado 8mm com vedação inferior protegendo o piso externo.',
  },
  '01.17': {
    imageUrl: box0117Capa,
    imageAlt:
      'Box Piso-Teto até o forro de gesso em vidro temperado 10mm com perfis preto fosco.',
    extraSlides: [
      {
        shortLabel: 'Integral Incolor',
        title: 'Box Piso-Teto Integral com Bandeira Superior Vedada',
        caption:
          'Fechamento contínuo até o forro de gesso mantendo o vapor dentro do banho sem embaçar o espelho.',
        imageUrl: box0117Var2,
        imageAlt:
          'Box Piso-Teto integral em vidro temperado incolor até o forro de gesso em suíte residencial.',
      },
      {
        shortLabel: 'Bipartido Fumê',
        title: 'Box Piso-Teto Bipartido — Vidro Fumê e Perfil Preto',
        caption:
          'Composição piso-teto com porta de giro e bandeira fixa superior para banheiros de pé-direito alto.',
        imageUrl: box0117Var3,
        imageAlt:
          'Box Piso-Teto bipartido em vidro fumê com perfis pretos até o teto.',
      },
    ],
  },
  '01.18': {
    imageUrl: box0118Capa,
    imageAlt:
      'Cabines sanitárias elevadas em vidro temperado acidato com pés e ferragens em aço inox para ambientes coletivos.',
  },
};

const BOX_CONVERSATION_STEPS = [
  {
    number: '01',
    title: 'Conte sua ideia',
    description: 'Fale sobre o seu banheiro, foto do vão e o modelo desejado.',
  },
  {
    number: '02',
    title: 'Defina os detalhes',
    description: 'Avaliamos as dimensões, a abertura ideal e o acabamento.',
  },
  {
    number: '03',
    title: 'Solicite seu orçamento',
    description: 'Receba uma proposta detalhada após avaliação e medição técnica.',
  },
];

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
    id: 'box-01-01',
    modelCode: '01.01',
    variant: 'padrao',
    category: ['compactos'],
    kicker: 'Clássico · Correr Convencional F1',
    title: 'Correr Convencional F1 (1F + 1M ou 2M paralelas)',
    description:
      'Trilho superior fechado em alumínio anodizado (branco, preto fosco, brilhante ou champagne) com roldanas duplas embutidas e vedação anti-vazamento.',
    specs: 'Temperado 8mm · 1 Fixo + 1 Correr · Trilho Embutido · NBR 14207',
  },
  {
    id: 'box-01-02',
    modelCode: '01.02',
    variant: 'padrao',
    category: ['compactos'],
    kicker: 'Vãos Médios · 3 Folhas',
    title: 'Correr Convencional F2 — 3 Folhas (2F + 1M central)',
    description:
      'Dois painéis fixos laterais e uma porta móvel central deslizante, equilibrando vão de passagem e área protegida em banheiros amplos.',
    specs: 'Temperado 8mm · 2 Fixos + 1 Correr Central · NBR 14207',
  },
  {
    id: 'box-01-03',
    modelCode: '01.03',
    variant: 'padrao',
    category: ['compactos'],
    kicker: 'Grandes Vãos · Abertura Central',
    title: 'Correr Convencional F3 — 4 Folhas (2F + 2M centrais)',
    description:
      'Abertura simétrica central com duas folhas móveis que deslizam sobre dois painéis fixos nas extremidades, com fecho central preciso.',
    specs: 'Temperado 8mm · 2 Fixos + 2 Correr · Abertura Central Simétrica',
  },
  {
    id: 'box-01-04',
    modelCode: '01.04',
    variant: 'padrao',
    category: ['compactos'],
    kicker: 'Multi-Trilhos · Maior Passagem',
    title: 'Correr Telescópico / Multi-Trilho (1F + 2M ou multi-folha)',
    description:
      'Folhas correndo em trilhos paralelos sincronizados que estacionam sobre o módulo fixo, ampliando o vão útil de entrada em suítes.',
    specs: 'Temperado 8mm · Pistas Paralelas · Até ~66% de Vão Livre',
  },
  {
    id: 'box-01-05',
    modelCode: '01.05',
    variant: 'elegance',
    category: ['elegance'],
    kicker: 'Linha Arquitetura · Suítes',
    title: 'Correr com Roldana Aparente (1F+1M, 2F+1M, 1F+2M, 2F+2M)',
    description:
      'Roldanas maciças aparentes em Aço Inox 304 escovado ou preto fosco deslizando sobre varão ou trilho aparente superior sem perfil fechado.',
    specs: 'Temperado 8mm · Roldana Inox 304 Maciça · Rolamento Blindado',
  },
  {
    id: 'box-01-06',
    modelCode: '01.06',
    variant: 'canto',
    category: ['compactos'],
    kicker: 'Otimização de Espaço · Quina 90°',
    title: 'Canto em L 90 graus Convencional (2F + 2M ou 2F + 1M)',
    description:
      'Ideal para banheiros quadrados ou chuveiros posicionados no canto. Duas folhas fixas laterais e portas de correr que se encontram em ângulo de 90°.',
    specs: 'Temperado 8mm · Trilho em L 90° · Abertura no Vértice',
  },
  {
    id: 'box-01-07',
    modelCode: '01.07',
    variant: 'canto',
    category: ['elegance'],
    kicker: 'Quina 90° · Roldana Aparente',
    title: 'Canto em L 90 graus com Roldana Aparente (2F + 2M ou 2F + 1M)',
    description:
      'Combina o aproveitamento em L 90° para chuveiros de canto com rodízios aparentes em aço inox e acabamento minimalista.',
    specs: 'Temperado 8mm · Quina 90° + Roldana Aparente Inox 304',
  },
  {
    id: 'box-01-08',
    modelCode: '01.08',
    variant: 'canto',
    category: ['elegance'],
    kicker: '3 Faces Livres · Área Central',
    title: 'Box em U — 3 Faces (3F + 1M ou 4F + 2M)',
    description:
      'Configuração em três lados de vidro para banheiros em que o chuveiro fica encostado apenas na parede de fundo.',
    specs: 'Temperado 8mm · 3 Faces Envidraçadas · Fixação Estrutural',
  },
  {
    id: 'box-01-09',
    modelCode: '01.09',
    variant: 'articulado',
    category: ['compactos'],
    kicker: 'Giro 90° · Sem Fixo',
    title: 'Abrir / Giro 90 graus Parede-Vidro (0F + 1M ou 0F + 2M)',
    description:
      'Porta com dobradiças laterais diretamente na parede em giro 90°, liberando a passagem total em vãos estreitos sem trilhos superiores.',
    specs: 'Temperado 8mm · Dobradiças Latão/Inox · Abertura Livre 90°',
  },
  {
    id: 'box-01-10',
    modelCode: '01.10',
    variant: 'articulado',
    category: ['compactos'],
    kicker: 'Giro 90° · Com Visor Fixo',
    title: 'Abrir / Giro 90 graus com Visor Fixo Lateral (1F + 1M ou 2F + 1M)',
    description:
      'Folha de giro articulada em 90° acoplada a painel fixo lateral, ideal para banheiros onde vaso sanitário ou bancada limitam a folha única.',
    specs: 'Temperado 8mm · Fixo Lateral + Porta de Giro · Vedação Magnética',
  },
  {
    id: 'box-01-11',
    modelCode: '01.11',
    variant: 'articulado',
    category: ['compactos'],
    kicker: 'Duplo Giro · Bidirecional',
    title: 'Vai-e-Vem / Pivotante 180 graus (0F + 1M ou 1F + 1M)',
    description:
      'Pivô vertical superior/inferior que permite abrir para dentro e para fora em até 180°, facilitando circulação e acessibilidade.',
    specs: 'Temperado 8mm · Pivô Inox/Latão 180° · Acessibilidade',
  },
  {
    id: 'box-01-12',
    modelCode: '01.12',
    variant: 'articulado',
    category: ['compactos'],
    kicker: 'Vãos Estreitos · Dobra em V',
    title: 'Articulado / Camarão / Sanfonado (2M, 1F+2M, 3M, 4M ou em L)',
    description:
      'Sistema pantográfico com dobradiças em inox ou latão que recolhe as folhas dobradas contra a parede, liberando até 90% da passagem.',
    specs: 'Temperado 8mm · Folhas Dobráveis · Vãos Compactos e Especiais',
  },
  {
    id: 'box-01-13',
    modelCode: '01.13',
    variant: 'canto',
    category: ['elegance'],
    kicker: 'Canto Chanfrado · 135°',
    title: 'Pentagonal / Chanfrado 135 graus (2F + 1M)',
    description:
      'Dois painéis fixos laterais ligados por porta diagonal a 135°, suavizando a circulação em banheiros com layout compacto.',
    specs: 'Temperado 8mm · Ângulos 135° · Porta Central de Giro',
  },
  {
    id: 'box-01-14',
    modelCode: '01.14',
    variant: 'curvo',
    category: ['elegance'],
    kicker: 'Exclusividade Orgânica',
    title: 'Meia-Lua / Curvo (1F + 1M curvo)',
    description:
      'Vidro temperado termoformado em raio curvo contínuo, acompanhando cantos arredondados com deslize suave e aproveitamento ergonômico.',
    specs: 'Temperado Curvo Sob Medida · Trilho Radial · Projeto Especial',
  },
  {
    id: 'box-01-15',
    modelCode: '01.15',
    variant: 'walkin',
    category: ['elegance', 'piso-teto'],
    kicker: 'Painel Fixo Único · Sem Portas',
    title: 'Walk-In Fixo (1F) e Walk-In com Defletor Móvel (1F + 1M)',
    description:
      'Painel fixo estrutural com perfil U discreto e opção de aba defletora articulada para conter respingos mantendo passagem livre sem trilhos.',
    specs: 'Temperado 8mm ou 10mm · Fixação Estrutural · Entrada Livre',
  },
  {
    id: 'box-01-16',
    modelCode: '01.16',
    variant: 'walkin',
    category: ['elegance'],
    kicker: 'Sobre Borda de Banheira',
    title: 'Box sobre Banheira (Fixo 1F, 180 graus, com Aba ou Correr)',
    description:
      'Painéis dimensionados sobre a borda da banheira em versões fixa, articulada 180°, com aba ou correr, protegendo o piso externo de respingos.',
    specs: 'Temperado 8mm · Vedação Inferior PVC · Medição sobre Borda',
  },
  {
    id: 'box-01-17',
    modelCode: '01.17',
    variant: 'piso-teto',
    category: ['piso-teto', 'elegance'],
    kicker: 'Efeito Sauna · Fechamento Total',
    title: 'Box Piso-Teto Integral ou Bipartido',
    description:
      'Fechamento contínuo do piso até o forro de gesso ou laje (integral ou com bandeira superior), retendo o vapor quente e evitando embaçar o espelho.',
    specs: 'Temperado 10mm ou Laminado · Vedação Integral até o Teto',
  },
  {
    id: 'box-01-18',
    modelCode: '01.18',
    variant: 'walkin',
    category: ['piso-teto'],
    kicker: 'Ambientes Coletivos · Corporativo',
    title: 'Cabines Sanitárias Elevadas (Referência Cruzada Banheiros Coletivos)',
    description:
      'Divisórias e portas elevadas do piso com pés e ferragens em aço inox ou alumínio para vestiários, academias, clínicas e banheiros corporativos.',
    specs: 'Temperado/Laminado 8–10mm · Pés Elevados Inox · Alta Durabilidade',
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
    modelCode: '01.05',
    variant: 'elegance',
    tag: 'Mais vendido em suítes',
    title: 'Box Elegance Roldanas Inox',
    description:
      'Ferragens em aço inox 304 maciço escovado ou preto fosco. Vidro temperado 8mm incolor, fumê ou verde.',
    footerMeta: 'Linha Arquitetura',
  },
  {
    id: 'mw-piso-teto',
    modelCode: '01.17',
    variant: 'piso-teto',
    tag: 'Projeto de Alto Padrão',
    title: 'Box Piso ao Teto Float',
    description:
      'Fechamento até o forro com opções em vidro Incolor, Fumê, Acidato ou Canelado. Isolamento térmico que retém o vapor do banho.',
    footerMeta: 'Vedação Integral',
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
  const { preselectServiceModel } = useQuoteCart();
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(0);
  const [expandedSpecId, setExpandedSpecId] = useState<string | null>(null);
  const [activeCarouselModel, setActiveCarouselModel] = useState<CarouselModelItem | null>(null);

  // Estado que controla o modelo ativo no Simulador Interativo
  const [botModelVariant, setBotModelVariant] = useState<BoxModelVariant>('padrao');
  const [botModelCodeLabel, setBotModelCodeLabel] = useState<string>(service.models[0] || '');
  const [heroImgFailed, setHeroImgFailed] = useState(false);
  const [bannerImgFailed, setBannerImgFailed] = useState(false);
  const [failedCardImages, setFailedCardImages] = useState<Record<string, boolean>>({});
  const [failedCrossNavImages, setFailedCrossNavImages] = useState<Record<string, boolean>>({});
  const pageRef = useRef<HTMLDivElement>(null);

  useServiceScrollTrigger(pageRef, []);

  useEffect(() => {
    setHeroImgFailed(false);
    applyPageSeo({
      title: 'Box de Vidro sob Medida em Umuarama | Vidraçaria Liderança',
      description:
        'Box para banheiro sob medida em Umuarama e região: Padrão, Canto em L 90°, Articulado Camarão, Elegance Roldanas Inox, Piso ao Teto e Walk-in. Norma ABNT NBR 14207.',
      path: '/servicos/box-para-banheiro',
      serviceName: service.shortName,
      faqs: service.faqs,
    });
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [service]);

  const scrollToSection = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const resolveCatalogModelLabel = (modelCode?: string, fallbackTitle?: string): string => {
    if (modelCode) {
      const exact = service.models.find((m) => m.startsWith(`${modelCode} · `));
      if (exact) return exact;
    }
    if (fallbackTitle) {
      const byTitle = service.models.find((m) =>
        m.toLowerCase().includes(fallbackTitle.toLowerCase())
      );
      if (byTitle) return byTitle;
    }
    return service.models[0] || '';
  };

  const handleSelectModelForQuote = (
    variant: BoxModelVariant,
    modelCode?: string,
    title?: string,
    targetId = 'orcador-box'
  ) => {
    const resolvedLabel = resolveCatalogModelLabel(modelCode, title);
    setBotModelVariant(variant);
    setBotModelCodeLabel(resolvedLabel);
    if (resolvedLabel) {
      preselectServiceModel('box-para-banheiro', resolvedLabel);
    }
    scrollToSection(targetId);
  };

  const openCarouselForBox = (model: BoxCatalogModel) => {
    const media = BOX_MEDIA_BUNDLES[model.modelCode];
    const hasFullPhotoTriplet = Boolean(media?.extraSlides && media.extraSlides.length >= 2);

    setActiveCarouselModel({
      id: model.id,
      codeTag: `${model.modelCode} · ${model.kicker}`,
      title: model.title,
      subtitle: model.specs,
      simVariant: model.variant,
      fallbackSvgCode: model.modelCode,
      slides: hasFullPhotoTriplet && media?.extraSlides
        ? [
            {
              id: `${model.id}-v1`,
              shortLabel: 'Vista Principal',
              title: `${model.title} — Aplicação Sob Medida`,
              caption: model.description,
              kind: 'image',
              imageUrl: media.imageUrl,
              imageAlt: media.imageAlt,
            },
            {
              id: `${model.id}-v2`,
              shortLabel: media.extraSlides[0].shortLabel,
              title: media.extraSlides[0].title,
              caption: media.extraSlides[0].caption,
              kind: 'image',
              imageUrl: media.extraSlides[0].imageUrl,
              imageAlt: media.extraSlides[0].imageAlt,
            },
            {
              id: `${model.id}-v3`,
              shortLabel: media.extraSlides[1].shortLabel,
              title: media.extraSlides[1].title,
              caption: media.extraSlides[1].caption,
              kind: 'image',
              imageUrl: media.extraSlides[1].imageUrl,
              imageAlt: media.extraSlides[1].imageAlt,
            },
          ]
        : [
            media
              ? {
                  id: `${model.id}-v1`,
                  shortLabel: 'Referência Visual',
                  title: `${model.title} — Aplicação Sob Medida`,
                  caption: model.description,
                  kind: 'image',
                  imageUrl: media.imageUrl,
                  imageAlt: media.imageAlt,
                }
              : {
                  id: `${model.id}-v1`,
                  shortLabel: 'Planta & 3D',
                  title: `${model.title} — Esquema Técnico & Planta Baixa`,
                  caption: model.description,
                  kind: 'svg',
                  svgCode: model.modelCode,
                },
            {
              id: `${model.id}-v2`,
              shortLabel: 'Simular Abertura',
              title: `Simulador Interativo — ${model.title}`,
              caption:
                'Movimente o controle abaixo para observar o percurso das folhas e o vão livre de entrada.',
              kind: 'kinematic',
              kinematic: {
                initialPercent: 60,
                renderCustom: (percent) => (
                  <BoxKinematicSimulator
                    variant={model.variant}
                    glassColor="incolor"
                    hardwareColor={model.variant === 'elegance' ? 'inox' : 'preto'}
                    openPercent={percent}
                  />
                ),
              },
            },
            {
              id: `${model.id}-v3`,
              shortLabel: 'Ficha NBR 14207',
              title: 'Especificações de Engenharia e Segurança ABNT',
              caption:
                'Configuração definida após medição técnica presencial de prumo, nível e esquadro no local.*',
              kind: 'technical',
              technical: {
                eyebrow: `${model.modelCode} · ${model.kicker}`,
                headline: model.title,
                highlights: [
                  {
                    label: 'Norma Técnica Aplicada',
                    value: 'ABNT NBR 14207 (Boxes de Banheiro) & NBR 7199 / NBR 14698',
                  },
                  {
                    label: 'Especificação do Sistema',
                    value: model.specs,
                  },
                  {
                    label: 'Acabamentos Disponíveis',
                    value:
                      'Vidro Incolor, Fumê, Verde, Acidato ou Canelado · Ferragens em Preto Fosco, Inox Escovado, Branco ou Brilhante',
                  },
                  {
                    label: 'Medição & Instalação',
                    value:
                      'Conferência técnica in loco de prumo, nível e esquadro antes da têmpera industrial.*',
                  },
                ],
              },
            },
          ],
    });
  };

  return (
    <motion.div
      ref={pageRef}
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -10 }}
      transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
      className="font-lumina bg-[#F5F8FA] text-[#123B60] antialiased selection:bg-[#45B8E8] selection:text-[#123B60]"
    >
      {/* Barra Sub-Navegação Contextual da Página de Box */}
      <div className="bg-[#FFFFFF] border-b border-[#ADB8C2]/50 py-2.5 px-4 sm:px-6 lg:px-8">
        <div className="max-w-6xl mx-auto flex flex-wrap items-center justify-between gap-4">
          <nav aria-label="Breadcrumb" className="flex items-center gap-2 text-xs text-[#343D46]">
            <button
              type="button"
              onClick={() => onNavigate('/')}
              className="font-semibold text-[#123B60] hover:text-[#45B8E8] transition-colors cursor-pointer"
            >
              ← Catálogo Geral (Página Mãe)
            </button>
            <ChevronRight className="w-3.5 h-3.5 text-[#ADB8C2]" />
            <button
              type="button"
              onClick={() => onNavigate('/#catalogo-servicos')}
              className="hover:text-[#123B60] transition-colors cursor-pointer"
            >
              Especialidades
            </button>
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
              Roldanas &amp; Segurança
            </button>
            <button
              type="button"
              onClick={() => scrollToSection('modelos')}
              className="hover:text-[#123B60] transition-colors cursor-pointer whitespace-nowrap"
            >
              18 Tipos de Box
            </button>
            <button
              type="button"
              onClick={() => scrollToSection('simulador-box')}
              className="text-[#123B60] font-bold hover:text-[#45B8E8] transition-colors cursor-pointer whitespace-nowrap flex items-center gap-1.5"
            >
              <SlidersHorizontal className="w-3.5 h-3.5 text-[#45B8E8]" />
              <span>Simulador &amp; Orçamento</span>
            </button>
          </div>
        </div>
      </div>

      {/* 1. HERO SECTION PANORÂMICA 16:9 (Foco à direita + Scrim Navy à esquerda + Diretriz VL) */}
      <section className="relative bg-[#123B60] text-[#FFFFFF] overflow-hidden min-h-[460px] md:min-h-[520px] flex items-center border-t-2 border-[#45B8E8]">
        {/* Background Fotográfico 16:9 com fallback para Simulador 3D Interativo */}
        <div className="absolute inset-0 z-0">
          {!heroImgFailed ? (
            <img
              src={boxMedia.heroImageUrl}
              alt={boxMedia.alt}
              referrerPolicy="no-referrer"
              onError={() => setHeroImgFailed(true)}
              className="w-full h-full object-cover object-[72%_center] md:object-right"
            />
          ) : (
            <div className="w-full h-full opacity-35 flex items-center justify-end pr-6 sm:pr-12">
              <div className="w-full max-w-2xl aspect-[16/9]">
                <BoxKinematicSimulator
                  variant="elegance"
                  glassColor="incolor"
                  hardwareColor="inox"
                  openPercent={55}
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
            <div className="flex flex-wrap items-center gap-2 text-xs font-bold uppercase tracking-[0.06em] text-[#45B8E8]">
              <span>Vidraçaria Liderança</span>
              <span aria-hidden="true" className="text-[#ADB8C2]">
                ·
              </span>
              <span className="text-[#F5F8FA]">Umuarama e região</span>
            </div>

            <h1 className="text-[clamp(2.125rem,4vw,3.25rem)] font-bold text-[#FFFFFF] tracking-[-0.03em] leading-[1.08] text-balance">
              Box de Vidro sob Medida para o seu Banheiro
            </h1>

            <p className="text-base sm:text-[18px] sm:leading-[28px] text-[#F5F8FA]/90 max-w-xl">
              Vidro temperado certificado de{' '}
              <strong className="text-[#45B8E8] font-semibold">8mm e 10mm</strong>,
              perfis em alumínio anodizado ou roldanas em Aço Inox 304, e medida conferida
              no local por Diego e Jonathan.
            </p>

            {/* CTAs diretos na página */}
            <div className="flex flex-wrap items-center gap-4 pt-1 w-full sm:w-auto">
              <button
                type="button"
                onClick={() => handleSelectModelForQuote('padrao', '01.01', service.models[0], 'orcador-box')}
                className="inline-flex items-center justify-center gap-2 bg-[#45B8E8] hover:bg-[#F5F8FA] text-[#123B60] font-bold text-[15px] px-7 py-3.5 rounded-lg transition-all shadow-[0_8px_24px_rgba(69,184,232,0.28)] w-full sm:w-auto text-center cursor-pointer whitespace-nowrap"
              >
                <span>Solicitar orçamento*</span>
                <ArrowRight className="w-4 h-4 text-[#123B60]" />
              </button>

              <button
                type="button"
                onClick={() => scrollToSection('modelos')}
                className="inline-flex items-center justify-center gap-2 bg-[#123B60]/65 hover:bg-[#45B8E8]/15 text-[#FFFFFF] border border-[#45B8E8]/60 font-semibold text-[15px] px-6 py-3.5 rounded-lg transition-all w-full sm:w-auto text-center cursor-pointer whitespace-nowrap"
              >
                <span>Explorar os 18 Modelos</span>
                <ArrowDown className="w-4 h-4 text-[#45B8E8]" />
              </button>
            </div>

            <div className="pt-2 flex flex-wrap items-center justify-between gap-x-6 gap-y-1.5 w-full text-xs text-[#ADB8C2]">
              <span className="inline-flex items-center gap-1.5 text-[#F5F8FA]/90 font-medium">
                <CheckCircle2 className="w-3.5 h-3.5 text-[#45B8E8] shrink-0" />
                <span>
                  Medição e instalação sob medida · Equipe própria em Umuarama*
                </span>
              </span>
              <span className="text-[11px] text-[#ADB8C2]/80">
                {boxMedia.regionalCaption}
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* Barra Única de Indicadores */}
      <div className="w-full bg-[#F5F8FA] border-b border-[#ADB8C2]/40 py-6">
        <div className="w-full max-w-[1440px] mx-auto px-6 lg:px-8">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 bg-[#FFFFFF] p-5 sm:p-6 rounded-2xl border border-[#ADB8C2]/60">
            <div className="flex flex-col">
              <span className="text-xl sm:text-2xl font-bold text-[#45B8E8] tabular-nums">
                18 Modelos
              </span>
              <span className="text-xs font-semibold text-[#343D46] mt-0.5">
                Soluções para Vãos Padrão e Especiais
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
                8mm &amp; 10mm
              </span>
              <span className="text-xs font-semibold text-[#343D46] mt-0.5">
                Vidro Temperado Certificado 650°C
              </span>
            </div>
            <div className="flex flex-col">
              <span className="text-xl sm:text-2xl font-bold text-[#123B60] tabular-nums">
                Sob Medida
              </span>
              <span className="text-xs font-semibold text-[#343D46] mt-0.5">
                Medição e Instalação Conferida In Loco
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* 2. BLOCO DE CONFIANÇA & SEGURANÇA (Carrossel de Roldanas + Raio-X Fluido) */}
      <section
        id="seguranca-abnt"
        data-st-section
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

      {/* 3. CATÁLOGO DOS 18 MODELOS DE BOX (CARDS EMPILHADOS HORIZONTAIS SEM FILTROS) */}
      <section id="modelos" data-st-section className="w-full bg-[#F5F8FA] py-16 lg:py-24">
        <div className="w-full max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl mb-10 space-y-2">
            <span className="text-xs font-bold uppercase tracking-[0.08em] text-[#123B60]">
              Catálogo Completo · 18 Sistemas (01.01 a 01.18)
            </span>
            <h2 className="text-3xl sm:text-[36px] font-bold text-[#123B60] tracking-[-0.025em] leading-tight">
              Encontre o Box Ideal para o seu Espaço
            </h2>
            <p className="text-[15px] text-[#343D46]">
              Clique em qualquer modelo para ampliar as 3 variações em carrossel automático de 4
              segundos com ângulos, acabamentos e ficha NBR 14207.**
            </p>
          </div>

          {/* Lista Empilhada Horizontal dos 18 Modelos */}
          <div data-st-group className="flex flex-col gap-5">
            {BOX_MODELS_DATA.map((model) => {
              const isExpanded = expandedSpecId === model.id;
              const photo = BOX_MEDIA_BUNDLES[model.modelCode];
              const showPhoto = Boolean(photo && !failedCardImages[model.id]);

              return (
                <article
                  key={model.id}
                  data-st-card
                  className="group bg-[#FFFFFF] border border-[#ADB8C2]/45 rounded-lg overflow-hidden hover:shadow-md hover:border-[#45B8E8] transition-all"
                >
                  <div
                    role="button"
                    tabIndex={0}
                    onClick={() => openCarouselForBox(model)}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter' || e.key === ' ') {
                        e.preventDefault();
                        openCarouselForBox(model);
                      }
                    }}
                    aria-label={`Ampliar 3 variações de ${model.modelCode} — ${model.title}`}
                    className="flex flex-col md:flex-row cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#45B8E8] focus-visible:ring-inset"
                  >
                    {/* Esquerda (md:w-[38%]): Foto arquitetônica 4:3 (quando disponível) ou esquema técnico limpo */}
                    <div className="md:w-[38%] shrink-0 aspect-[4/3] md:aspect-auto md:min-h-[225px] w-full bg-[#F5F8FA] overflow-hidden border-b md:border-b-0 md:border-r border-[#ADB8C2]/30">
                      {showPhoto && photo ? (
                        <img
                          src={photo.imageUrl}
                          alt={photo.imageAlt}
                          loading="lazy"
                          referrerPolicy="no-referrer"
                          onError={() =>
                            setFailedCardImages((prev) => ({ ...prev, [model.id]: true }))
                          }
                          className="w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-500"
                        />
                      ) : (
                        <ModelTechnicalPreviewSvg
                          modelCode={model.modelCode}
                          title={model.title}
                          className="w-full h-full object-cover group-hover:scale-[1.02] transition-transform duration-500"
                        />
                      )}
                    </div>

                    {/* Direita (md:w-[62%]): Conteúdo técnico, comercial e ações */}
                    <div className="md:w-[62%] p-5 sm:p-6 flex flex-col justify-between gap-4">
                      <div className="space-y-2.5">
                        <p className="text-xs font-semibold tracking-[0.04em] text-[#123B60] font-mono-tech tabular-nums">
                          {model.modelCode} · {model.kicker}
                        </p>

                        <h3 className="text-lg sm:text-[20px] font-bold text-[#123B60] leading-snug">
                          {model.title}
                        </h3>

                        <p className="text-xs sm:text-[13px] font-medium text-[#123B60]/85">
                          {model.specs}
                        </p>

                        <p className="text-xs sm:text-[13px] text-[#343D46] leading-relaxed">
                          {model.description}
                        </p>
                      </div>

                      <div className="flex flex-wrap items-center gap-3 pt-1">
                        <button
                          type="button"
                          onClick={(e) => {
                            e.stopPropagation();
                            handleSelectModelForQuote(
                              model.variant,
                              model.modelCode,
                              model.title,
                              'orcador-box'
                            );
                          }}
                          className="px-4 py-2 bg-[#45B8E8] hover:bg-[#123B60] text-[#123B60] hover:text-[#FFFFFF] text-xs font-bold rounded-sm transition-colors cursor-pointer whitespace-nowrap"
                        >
                          Solicitar orçamento*
                        </button>

                        <button
                          type="button"
                          onClick={(e) => {
                            e.stopPropagation();
                            openCarouselForBox(model);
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

                  {/* Gaveta Técnica Expansível + Simulador Interativo do Box */}
                  <AnimatePresence initial={false}>
                    {isExpanded && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.22 }}
                        className="overflow-hidden border-t border-[#ADB8C2]/35 bg-[#F5F8FA]"
                      >
                        <div className="p-5 sm:p-6 grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
                          <dl className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-3 text-xs">
                            <div>
                              <dt className="font-bold text-[#123B60] uppercase tracking-wider text-[10px]">
                                Normas Aplicáveis
                              </dt>
                              <dd className="text-[#343D46] mt-0.5">
                                ABNT NBR 14207 · NBR 7199 · NBR 14698
                              </dd>
                            </div>
                            <div>
                              <dt className="font-bold text-[#123B60] uppercase tracking-wider text-[10px]">
                                Configuração do Sistema
                              </dt>
                              <dd className="text-[#343D46] mt-0.5">{model.specs}</dd>
                            </div>
                            <div>
                              <dt className="font-bold text-[#123B60] uppercase tracking-wider text-[10px]">
                                Vidros &amp; Cores
                              </dt>
                              <dd className="text-[#343D46] mt-0.5">
                                Incolor, Fumê, Verde, Acidato ou Canelado (8 mm / 10 mm)
                              </dd>
                            </div>
                            <div>
                              <dt className="font-bold text-[#123B60] uppercase tracking-wider text-[10px]">
                                Medição &amp; Instalação
                              </dt>
                              <dd className="text-[#343D46] mt-0.5">
                                Conferência de prumo, nível e esquadro in loco antes da têmpera*
                              </dd>
                            </div>
                          </dl>

                          <div className="lg:col-span-5 rounded-lg overflow-hidden border border-[#ADB8C2]/45 bg-[#123B60] aspect-[16/10]">
                            <BoxKinematicSimulator
                              variant={model.variant}
                              glassColor="incolor"
                              hardwareColor={model.variant === 'elegance' ? 'inox' : 'preto'}
                              openPercent={60}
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

          <div className="pt-4 flex justify-end">
            <button
              type="button"
              onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
              className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#123B60] hover:text-[#45B8E8] transition-colors cursor-pointer"
            >
              <ArrowUp className="w-3.5 h-3.5" />
              <span>Voltar ao topo</span>
            </button>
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
              Alta Demanda · Umuarama e Região
            </span>
            <h2 className="text-3xl sm:text-[40px] font-bold text-[#FFFFFF] tracking-[-0.025em]">
              Os Mais Procurados em Umuarama
            </h2>
            <p className="text-[15px] text-[#F5F8FA]/90 mt-2 leading-relaxed">
              Configurações testadas em residências e suítes de Umuarama com instalação sob
              medida e ferragens certificadas.
            </p>
          </div>

          <div data-st-group className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16">
            {MOST_WANTED_UMUARAMA.map((card) => {
              const mwPhoto = BOX_MEDIA_BUNDLES[card.modelCode];
              const mwFailed = Boolean(failedCardImages[card.id]);

              return (
                <div
                  key={card.id}
                  data-st-card
                  className="bg-[#FFFFFF]/8 backdrop-blur-md p-6 rounded-2xl border border-[#ADB8C2]/25 flex flex-col justify-between hover:bg-[#FFFFFF]/12 transition-all"
                >
                  <div>
                    <div className="w-full aspect-[4/3] rounded-xl overflow-hidden mb-5 bg-[#0D2B47] border border-[#ADB8C2]/25">
                      {mwPhoto && !mwFailed ? (
                        <img
                          src={mwPhoto.imageUrl}
                          alt={mwPhoto.imageAlt}
                          loading="lazy"
                          referrerPolicy="no-referrer"
                          onError={() =>
                            setFailedCardImages((prev) => ({ ...prev, [card.id]: true }))
                          }
                          className="w-full h-full object-cover"
                        />
                      ) : (
                        <ModelTechnicalPreviewSvg
                          modelCode={card.modelCode}
                          title={card.title}
                        />
                      )}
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
                      onClick={() =>
                        handleSelectModelForQuote(
                          card.variant,
                          card.modelCode,
                          card.title,
                          'simulador-box'
                        )
                      }
                      className="text-xs font-bold text-[#45B8E8] hover:text-[#FFFFFF] inline-flex items-center gap-1 transition-colors cursor-pointer whitespace-nowrap"
                    >
                      <span>Simular este modelo</span>
                      <ChevronRight className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Action Box Banner */}
          <div className="w-full bg-[#FFFFFF]/10 backdrop-blur-xl p-8 lg:p-12 rounded-2xl border border-[#45B8E8]/35 flex flex-col lg:flex-row items-center justify-between gap-8 shadow-2xl">
            <div className="flex flex-col gap-2 text-center lg:text-left max-w-xl">
              <div className="text-[11px] font-bold uppercase tracking-[0.08em] text-[#45B8E8]">
                Simulador Interativo · Vidraçaria Liderança
              </div>
              <h3 className="text-2xl sm:text-[28px] font-bold text-[#FFFFFF] tracking-tight">
                Quer simular a especificação ideal para o seu banheiro?
              </h3>
              <p className="text-[15px] text-[#F5F8FA]/90 leading-relaxed">
                Use nosso simulador interativo logo abaixo para testar a abertura do seu
                modelo (Canto em L, Camarão, Padrão ou Elegance) e enviar direto para o
                orçamento.
              </p>
            </div>

            <div className="flex flex-col gap-3 shrink-0 w-full lg:w-auto lg:max-w-md">
              <button
                type="button"
                onClick={() => scrollToSection('simulador-box')}
                className="w-full inline-flex items-center justify-center gap-2.5 bg-[#45B8E8] hover:bg-[#F5F8FA] text-[#123B60] font-bold text-base px-8 py-4 rounded-xl shadow-[0_8px_30px_rgba(69,184,232,0.3)] transition-all text-center cursor-pointer whitespace-nowrap"
              >
                <SlidersHorizontal className="w-5 h-5" />
                <span>Abrir Simulador de Box*</span>
              </button>
            </div>
          </div>

          {/* Trust Line */}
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
              {COMPANY_INFO.businessHours}
            </span>
          </div>
        </div>
      </section>

      {/* 5. SIMULADOR INTERATIVO DE BOX (REAPROVEITADO) */}
      <BoxTriageBot
        selectedModelVariant={botModelVariant}
        onChangeModelVariant={setBotModelVariant}
        activeModelCodeLabel={botModelCodeLabel}
        quoteSectionId="orcador-box"
      />

      {/* ORÇADOR MULTI-ITENS INTEGRADO */}
      <TechnicalQuoteCart defaultServiceSlug="box-para-banheiro" sectionId="orcador-box" />

      {/* 6. PERGUNTAS FREQUENTES (FAQ) SOBRE BOX PARA BANHEIRO */}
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
            Perguntas Frequentes sobre Box para Banheiro
          </h2>
          <p className="text-sm text-[#343D46] mt-1.5">
            Especificações de segurança, medidas e manutenção preventiva.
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

      {/* SEÇÃO DE FLUXO: "Seu projeto começa com uma conversa." */}
      <section className="bg-[#FFFFFF] border-t border-[#ADB8C2]/30 py-14 sm:py-16">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
            <div className="lg:col-span-4">
              <h2 className="font-editorial text-2xl sm:text-3xl font-semibold text-[#123B60] leading-tight">
                Seu projeto começa com uma conversa.
              </h2>
            </div>

            <div className="lg:col-span-8 grid grid-cols-1 sm:grid-cols-3 gap-6">
              {BOX_CONVERSATION_STEPS.map((step) => (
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
              src={boxMedia.heroImageUrl}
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
              Vamos transformar seu banheiro com box sob medida?
            </h2>
            <p className="text-sm text-[#F5F8FA]/85 leading-relaxed">
              Box em vidro temperado sob medida com medição e instalação pela Vidraçaria
              Liderança em Umuarama e região.
            </p>
            <TechnicalDirectiveNotice
              variant="dark"
              specialtySlug="box-para-banheiro"
              includeImageNote={false}
              className="pt-1"
            />
            <div className="pt-1">
              <button
                type="button"
                onClick={() => scrollToSection('orcador-box')}
                className="inline-flex items-center gap-2 px-6 py-3 bg-[#45B8E8] hover:bg-[#FFFFFF] text-[#123B60] font-bold text-sm rounded-sm transition-colors shadow-md cursor-pointer"
              >
                <span>Conversar sobre meu projeto*</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* 7. EXPLORE OUTRAS ESPECIALIDADES */}
      <section data-st-section className="w-full bg-[#FFFFFF] border-t border-[#ADB8C2]/50 py-14">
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
              onClick={() => onNavigate('/simulador')}
              className="inline-flex items-center gap-2 text-xs font-bold text-[#123B60] hover:text-[#45B8E8] transition-colors cursor-pointer whitespace-nowrap"
            >
              <span>Abrir Simulador Interativo das 15 Especialidades</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {crossNavServices.map((item) => {
              const itemMedia = SPECIALTY_MEDIA_REGISTRY[item.slug];
              return (
                <button
                  key={item.slug}
                  type="button"
                  onClick={() => onNavigate(`/servicos/${item.slug}`)}
                  className="group text-left bg-[#F5F8FA] rounded-xl overflow-hidden border border-[#ADB8C2]/60 hover:border-[#123B60] hover:shadow-md transition-all flex flex-col justify-between cursor-pointer"
                >
                  <div>
                    <div className="aspect-[16/10] w-full overflow-hidden bg-[#123B60]">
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
                          className="w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-500"
                        />
                      )}
                    </div>
                    <div className="p-4 space-y-1.5">
                      <div className="text-[11px] font-bold uppercase tracking-[0.06em] text-[#123B60]">
                        {item.indexNumber} · Sob Medida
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
                    <span>Explorar especialidade</span>
                    <ArrowRight className="w-3.5 h-3.5 text-[#45B8E8] group-hover:translate-x-0.5 transition-transform" />
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* RODAPÉ DE NOTAS TÉCNICAS */}
      <div className="bg-[#FFFFFF] pt-8 pb-10">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <TechnicalDirectiveNotice specialtySlug="box-para-banheiro" />
        </div>
      </div>

      {/* Modal Reutilizável: Carrossel Automático (4s) com Barra de Progresso #45B8E8 */}
      <ModelVariationCarouselModal
        model={activeCarouselModel}
        onClose={() => setActiveCarouselModel(null)}
        onRequestQuote={(selected) => {
          const found = BOX_MODELS_DATA.find((m) => m.id === selected.id);
          handleSelectModelForQuote(
            selected.simVariant as BoxModelVariant,
            found?.modelCode,
            selected.title,
            'orcador-box'
          );
        }}
      />
    </motion.div>
  );
};

export default BoxParaBanheiroPage;
