import { ServiceSlug } from './types';

export type SimulatorFamily =
  | 'vidro-temperado'
  | 'espelho'
  | 'sacada'
  | 'guarda-corpo'
  | 'porta'
  | 'janela'
  | 'esquadria'
  | 'cobertura'
  | 'divisoria'
  | 'fachada'
  | 'vitrine'
  | 'manutencao'
  | 'acm'
  | 'muro-vidro';

export interface SpecialtyHardwareSlide {
  id: string;
  code: string;
  title: string;
  badge: string;
  subtitle: string;
  highlights: string[];
  visualKey: 'track' | 'inox' | 'structural' | 'seal' | 'led' | 'acm-tray' | 'pillar' | 'spring';
}

export interface SpecialtyAnatomyTab {
  id: string;
  index: string;
  label: string;
  headline: string;
  detail: string;
  metric: string;
  cutawayType: 'laminated' | 'tempered' | 'seal' | 'solar' | 'acoustic' | 'acm-core' | 'anchor';
}

export interface SpecialtyModelCard {
  id: string;
  code?: string;
  simVariant: string;
  categories: string[];
  kicker: string;
  title: string;
  technicalDescription?: string;
  description: string;
  specs: string;
  imageUrl?: string;
  imageAlt?: string;
  restrictions?: string;
  abntRef?: string;
  glassSpec?: string;
  hardwareSpec?: string;
}

export interface SpecialtyMostWanted {
  id: string;
  simVariant: string;
  tag: string;
  title: string;
  description: string;
  footerMeta: string;
}

export interface SpecialtyPageConfig {
  slug: Exclude<ServiceSlug, 'box-para-banheiro'>;
  indexNumber: string;
  shortName: string;
  isFlagship?: boolean;
  eyebrow: string;
  heroTitle: string;
  heroLead: string;
  heroCtaLabel: string;
  heroTrustTitle: string;
  heroTrustSubtitle: string;
  kpis: { value: string; label: string; accent?: boolean }[];
  safetyBadge: string;
  safetyRightLabel: string;
  safetyTitle: string;
  safetyIntro: string;
  hardwareCarouselTitle: string;
  hardwareSlides: SpecialtyHardwareSlide[];
  anatomyTabs: SpecialtyAnatomyTab[];
  catalogEyebrow: string;
  catalogTitle: string;
  catalogSubtitle: string;
  filters: { id: string; label: string }[];
  models: SpecialtyModelCard[];
  mostWantedSubtitle: string;
  mostWanted: SpecialtyMostWanted[];
  actionBannerEyebrow: string;
  actionBannerTitle: string;
  actionBannerDesc: string;
  actionBannerCta: string;
  simulatorFamily: SimulatorFamily;
  defaultVariant: string;
  dimensionMode: 'width-height' | 'linear-height' | 'facade-area' | 'diagnostic';
  dimensionLabels: { primary: string; secondary: string; primaryDefault: string; secondaryDefault: string };
  finishOptions: { id: string; label: string; swatch: string }[];
  secondaryOptions: { id: string; label: string }[];
  secondaryOptionLabel: string;
  botTitle: string;
  botSubtitle: string;
  technicalDisclaimer?: string;
}

export const SPECIALTY_PAGE_CONFIGS: Record<
  Exclude<ServiceSlug, 'box-para-banheiro'>,
  SpecialtyPageConfig
> = {
  'revestimento-acm': {
    slug: 'revestimento-acm',
    indexNumber: '14',
    shortName: 'Revestimento em ACM',
    isFlagship: true,
    eyebrow: 'Carro-Chefe Comercial · Vidraçaria Liderança',
    heroTitle: 'Revestimento em ACM de Alto Padrão para Fachadas e Pórticos',
    heroLead:
      'Painéis em Alumínio Composto (ACM 3mm e 4mm PVDF) usinados em bandejas sob medida, subestrutura nivelada em alumínio e integração completa com vitrines e Pele de Vidro em Umuarama e região.',
    heroCtaLabel: 'Simular Fachada em ACM',
    heroTrustTitle: 'Projeto Integrado: ACM + Vidros na Mesma Equipe',
    heroTrustSubtitle: 'Medição a laser no local por Diego e Jonathan · Zero desalinhamento',
    kpis: [
      { value: 'Carro-Chefe', label: 'Especialidade Comercial Destaque', accent: true },
      { value: 'PVDF 4mm / 3mm', label: 'Alta Resistência ao Sol do Noroeste PR' },
      { value: '100% Nivelado', label: 'Subestrutura em Alumínio Anticorrosiva', accent: true },
      { value: 'Umuarama e Região', label: 'Atendimento Especializado no Noroeste PR' },
    ],
    safetyBadge: 'Engenharia de Fachadas em ACM · Padrão VL',
    safetyRightLabel: 'Planicidade & Proteção UV',
    safetyTitle: 'Modulação Precisa que Resiste ao Sol Forte do Paraná',
    safetyIntro:
      'Diferente de painéis colados diretamente sobre reboco irregular, executamos o sistema de bandejas usinadas sobre subestrutura de alumínio nivelada a laser. Compare os 3 detalhes construtivos ao lado e inspecione as camadas do painel abaixo:',
    hardwareCarouselTitle: 'Sistemas Construtivos de ACM',
    hardwareSlides: [
      {
        id: 'acm-bandeja',
        code: '01 · BANDEJA USINADA',
        title: 'Sistema Bandeja Dobrada (Junta Seca)',
        badge: 'Padrão Arquitetônico',
        subtitle:
          'Chapas fresadas em CNC com abas dobradas e fixadas por cantoneiras de alumínio, garantindo frente perfeitamente plana sem parafusos aparentes.',
        highlights: [
          'Zero ondulação sob sol intenso da tarde',
          'Juntas uniformes de 10mm a 15mm com tarucel',
          'Acabamento limpo nos cantos e requadros',
        ],
        visualKey: 'acm-tray',
      },
      {
        id: 'acm-subestrutura',
        code: '02 · SUBESTRUTURA ALUMÍNIO',
        title: 'Grade Estrutural em Tubo 40×40mm',
        badge: 'Zero Ferrugem',
        subtitle:
          'Estrutura metálica em alumínio ou aço tratado nivelada a prumo que corrige imperfeições de fachadas antigas sem precisar rebocar novamente.',
        highlights: [
          'Cria colchão de ar para conforto térmico interno',
          'Suporta rajadas de vento em grandes platibandas',
          'Permite embutir fiação de iluminação e letreiros',
        ],
        visualKey: 'structural',
      },
      {
        id: 'acm-vedacao',
        code: '03 · VEDAÇÃO & RUFOS',
        title: 'Silicone Neutro UV + Rufos de Topo',
        badge: 'Estanqueidade Total',
        subtitle:
          'Vedação elástica nas juntas entre painéis e coroamento superior com rufos dobrados sob medida para impedir infiltração de água da chuva.',
        highlights: [
          'Silicone neutro que não mancha a pintura do ACM',
          'Escoamento planejado em marquises e pingadeiras',
          'Integração estanque com vitrines e pele de vidro',
        ],
        visualKey: 'seal',
      },
    ],
    anatomyTabs: [
      {
        id: 'acm-pvdf',
        index: '01',
        label: 'Pintura PVDF UV',
        headline: 'Estabilidade de cor sob sol intenso',
        detail:
          'A resina fluorcarbonada PVDF protege o alumínio contra desbotamento, calcinação e chuva ácida, mantendo fachadas comerciais valorizadas por anos.',
        metric: 'Resistência UV Externa',
        cutawayType: 'acm-core',
      },
      {
        id: 'acm-core',
        index: '02',
        label: 'Núcleo Composto 4mm',
        headline: 'Leveza estrutural com máxima rigidez',
        detail:
          'Duas lâminas de alumínio unidas a um núcleo termoplástico de alta densidade oferecem rigidez mecânica sem sobrecarregar a alvenaria existente.',
        metric: 'Chapas 3mm & 4mm',
        cutawayType: 'structural' as 'acm-core',
      },
      {
        id: 'acm-joint',
        index: '03',
        label: 'Junta Estrutural',
        headline: 'Dilatação térmica absorvida com precisão',
        detail:
          'Folgas técnicas preenchidas com cordão de polietileno e silicone estrutural absorvem a dilatação do calor de Umuarama sem estufar os painéis.',
        metric: 'Junta 10–15mm',
        cutawayType: 'seal',
      },
    ],
    catalogEyebrow: 'Soluções em Alumínio Composto',
    catalogTitle: 'Aplicações em ACM para Comércio e Arquitetura',
    catalogSubtitle:
      'Alterne entre a imagem de referência e o configurador visual de modulação para escolher o acabamento ideal para sua fachada ou obra.',
    filters: [
      { id: 'todos', label: 'Todas as Aplicações (5)' },
      { id: 'comercial', label: 'Fachadas & Retrofit' },
      { id: 'arquitetonico', label: 'Pórticos & Portas' },
    ],
    models: [
      {
        id: 'acm-fachada',
        simVariant: 'fachada-modulada',
        categories: ['comercial'],
        kicker: 'Carro-Chefe · Comércio & Clínicas',
        title: 'Fachada Comercial Completa em ACM',
        description:
          'Modulação sob medida de painéis em bandejas com juntas alinhadas integradas às esquadrias, vitrines e acessos de vidro.',
        specs: 'ACM 4mm PVDF · Subestrutura Alumínio · Junta Estrutural',
      },
      {
        id: 'acm-retrofit',
        simVariant: 'retrofit',
        categories: ['comercial'],
        kicker: 'Reforma Rápida Sem Quebra-Quebra',
        title: 'Retrofit de Fachadas Antigas',
        description:
          'Renova imóveis comerciais desgastados cobrindo a alvenaria existente com montagem seca, limpa e nivelada a laser.',
        specs: 'Montagem Seca · Correção de Prumo · Prazo Ágil',
      },
      {
        id: 'acm-marquise',
        simVariant: 'marquise',
        categories: ['comercial', 'arquitetonico'],
        kicker: 'Volumetria & Proteção de Acesso',
        title: 'Marquises, Pórticos e Pilares',
        description:
          'Revestimento geométrico de balanços, forros externos de marquises e pilares quadrados ou chanfrados com cantos contínuos.',
        specs: 'Dobras CNC · Forro Integrado · Pingadeira Oculta',
      },
      {
        id: 'acm-porta',
        simVariant: 'porta-acm',
        categories: ['arquitetonico'],
        kicker: 'Entrada Residencial e Corporativa',
        title: 'Portas Pivotantes em ACM',
        description:
          'Portas imponentes em ACM preto fosco, corten ou amadeirado que não empenam no sol e na chuva, com puxador inox sob medida.',
        specs: 'Estrutura Interna Alumínio · Zero Empenamento · Sob Medida',
      },
      {
        id: 'acm-volumetria',
        simVariant: 'volumetria-3d',
        categories: ['comercial', 'arquitetonico'],
        kicker: 'Alto Impacto Visual',
        title: 'Painéis em ACM com Frisos & Brises',
        description:
          'Combinação de ACM grafite, champanhe e ripados de alumínio amadeirado para criar profundidade arquitetônica na fachada.',
        specs: 'Composição Multimaterial · Iluminação Oculta Compatível',
      },
    ],
    mostWantedSubtitle:
      'Configurações em ACM mais executadas em avenidas comerciais, clínicas e residências de Umuarama e região.',
    mostWanted: [
      {
        id: 'mw-acm-1',
        simVariant: 'fachada-modulada',
        tag: 'Mais Pedido em Avenidas',
        title: 'ACM Grafite + Champanhe 4mm PVDF',
        description:
          'Contraste arquitetônico de alto padrão integrado à vitrine comercial ou Pele de Vidro com juntas perfeitamente moduladas.',
        footerMeta: 'Carro-Chefe Comercial',
      },
      {
        id: 'mw-acm-2',
        simVariant: 'retrofit',
        tag: 'Transformação Rápida',
        title: 'Retrofit Completo ACM Preto Fosco',
        description:
          'Ideal para modernizar lojas e escritórios em funcionamento com obra limpa e altíssimo impacto visual imediato.',
        footerMeta: 'Montagem Seca Ágil',
      },
      {
        id: 'mw-acm-3',
        simVariant: 'porta-acm',
        tag: 'Entradas de Alto Padrão',
        title: 'Pórtico + Porta Pivotante em ACM',
        description:
          'Acabamento amadeirado ou preto fosco imune ao sol e à chuva, alinhado aos mesmos perfis das esquadrias da casa.',
        footerMeta: 'Linha Arquitetura',
      },
    ],
    actionBannerEyebrow: 'Triagem Técnica de Fachadas · Carro-Chefe VL',
    actionBannerTitle: 'Vai revestir ou modernizar sua fachada em ACM?',
    actionBannerDesc:
      'Teste cores e modulação de painéis no configurador abaixo e gere seu protocolo de triagem técnica para agendar a medição a laser com Diego ou Jonathan.',
    actionBannerCta: 'Abrir Configurador de ACM',
    simulatorFamily: 'acm',
    defaultVariant: 'fachada-modulada',
    dimensionMode: 'facade-area',
    dimensionLabels: {
      primary: 'Frente / Largura Total (m)',
      secondary: 'Altura da Platibanda / Fachada (m)',
      primaryDefault: '8.00',
      secondaryDefault: '4.20',
    },
    finishOptions: [
      { id: 'grafite', label: 'Grafite / Chumbo', swatch: '#2E3238' },
      { id: 'champanhe', label: 'Champanhe Escovado', swatch: '#C5B091' },
      { id: 'preto', label: 'Preto Fosco', swatch: '#18191B' },
      { id: 'amadeirado', label: 'Amadeirado / Corten', swatch: '#8C5835' },
    ],
    secondaryOptions: [
      { id: 'acm-4mm', label: 'ACM 4mm PVDF (Externo)' },
      { id: 'acm-3mm', label: 'ACM 3mm (Marquise / Detalhe)' },
      { id: 'acm-vidro', label: 'ACM + Vidros da Fachada' },
    ],
    secondaryOptionLabel: 'Especificação do Material',
    botTitle: 'Configurador Visual de ACM & Triagem Técnica',
    botSubtitle:
      'Explore acabamentos, simule a modulação dos painéis e gere seu protocolo VL- na tela sem redirecionar para o WhatsApp.',
  },

  'muro-de-vidro': {
    slug: 'muro-de-vidro',
    indexNumber: '15',
    shortName: 'Muro de Vidro',
    eyebrow: 'Fechamento Perimetral · Vidraçaria Liderança',
    heroTitle: 'Muro de Vidro Sob Medida que Valoriza o Jardim e a Fachada',
    heroLead:
      'Substitua muros fechados por painéis de vidro temperado 10mm ou laminado de segurança com colunas estruturais em alumínio ou aço inox 304, projetados para o clima e a arquitetura de Umuarama.',
    heroCtaLabel: 'Simular Meu Muro de Vidro',
    heroTrustTitle: 'Ancoragem Estrutural Dimensionada para Ventos',
    heroTrustSubtitle: 'Conferência de nível da mureta no local · Equipe própria VL',
    kpis: [
      { value: '10mm / Laminado', label: 'Vidros de Alta Resistência Perimetral', accent: true },
      { value: 'Zero Ferrugem', label: 'Colunas Alumínio Eletrostático ou Inox 304' },
      { value: 'Privacidade', label: 'Opções Incolor, Fumê, Verde ou Refletivo', accent: true },
      { value: '7–12 Dias Úteis', label: 'Prazo Médio Após Medição da Mureta' },
    ],
    safetyBadge: 'Segurança Perimetral & Ancoragem · Padrão VL',
    safetyRightLabel: 'Resistência ao Vento & Sol',
    safetyTitle: 'Transparência com Firmeza Estrutural na Frente da Casa',
    safetyIntro:
      'Um muro de vidro seguro depende da combinação certa entre espessura do vidro, profundidade de chumbamento na mureta e resistência das colunas. Compare os 3 sistemas de fixação ao lado:',
    hardwareCarouselTitle: 'Sistemas de Fixação do Muro de Vidro',
    hardwareSlides: [
      {
        id: 'muro-colunas',
        code: '01 · COLUNAS ESTRUTURAIS',
        title: 'Montantes em Alumínio Reforçado',
        badge: 'Mais Resistente ao Vento',
        subtitle:
          'Colunas verticais em alumínio preto fosco, branco ou amadeirado chumbadas na mureta com encaixe lateral contínuo para cada folha de vidro.',
        highlights: [
          'Máxima estabilidade em frentes amplas e lotes de esquina',
          'Borrachas EPDM que absorvem vibração sem contato metal-vidro',
          'Pintura eletrostática imune ao sol e irrigação do jardim',
        ],
        visualKey: 'pillar',
      },
      {
        id: 'muro-perfil-u',
        code: '02 · PERFIL U EMBUTIDO',
        title: 'Base Estrutural Contínua (Minimalista)',
        badge: 'Sem Colunas Verticais',
        subtitle:
          'Perfil U reforçado fixado ou embutido sobre a mureta de concreto com calços de neoprene e cunhas de travamento, destacando apenas o vidro.',
        highlights: [
          'Visual limpo e contínuo em fachadas contemporâneas',
          'Requer vidro laminado ou temperado de maior espessura',
          'Acabamento discreto rente à pingadeira da mureta',
        ],
        visualKey: 'structural',
      },
      {
        id: 'muro-torres',
        code: '03 · TORRES INOX 304',
        title: 'Pinças Maciças em Aço Inox 304',
        badge: 'Escoamento Livre',
        subtitle:
          'Torres de fixação pela base que elevam ligeiramente o vidro sobre a mureta, facilitando a limpeza e o escoamento natural de água da chuva.',
        highlights: [
          'Aço Inox 304 maciço resistente a chuva e sol',
          'Evita acúmulo de folhas e terra na base do vidro',
          'Ideal para jardins elevados e divisas de lazer',
        ],
        visualKey: 'inox',
      },
    ],
    anatomyTabs: [
      {
        id: 'muro-vidro-seg',
        index: '01',
        label: 'Laminado / Temperado 10mm',
        headline: 'Proteção contra impactos frontais',
        detail:
          'Trabalhamos com vidro temperado 10mm ou laminado de segurança (duas lâminas unidas por PVB), garantindo integridade do fechamento mesmo sob impacto forte.',
        metric: '10mm ou 12mm',
        cutawayType: 'laminated',
      },
      {
        id: 'muro-privacidade',
        index: '02',
        label: 'Controle de Privacidade',
        headline: 'Escolha quanto o jardim aparece',
        detail:
          'Do Incolor cristalino (destaque total ao paisagismo) ao Fumê e Refletivo (privacidade diurna contra olhares da calçada sem escurecer a arquitetura).',
        metric: 'Incolor · Fumê · Refletivo',
        cutawayType: 'solar',
      },
      {
        id: 'muro-chumbamento',
        index: '03',
        label: 'Ancoragem na Mureta',
        headline: 'Chumbamento técnico sem trincar o reboco',
        detail:
          'Utilizamos chumbadores químicos/mecânicos dimensionados para a altura do vidro e carga de vento típica das tempestades do Noroeste do Paraná.',
        metric: 'Fixação Profunda',
        cutawayType: 'anchor',
      },
    ],
    catalogEyebrow: 'Tipologias de Fechamento Frontal',
    catalogTitle: 'Modelos de Muro de Vidro para Residências e Empresas',
    catalogSubtitle:
      'Teste no diagrama interativo a altura dos painéis, o tipo de coluna e o nível de transparência do vidro para a frente do seu imóvel.',
    filters: [
      { id: 'todos', label: 'Todos os Modelos (4)' },
      { id: 'colunas', label: 'Com Colunas / Torres' },
      { id: 'privacidade', label: 'Minimalista & Privacidade' },
    ],
    models: [
      {
        id: 'muro-colunas-aluminio',
        simVariant: 'colunas-preto',
        categories: ['colunas'],
        kicker: 'Mais Pedido · Alta Firmeza',
        title: 'Muro de Vidro com Colunas de Alumínio',
        description:
          'Montantes estruturais em alumínio preto fosco, branco ou amadeirado sobre mureta baixa, ideal para frentes amplas e terrenos de esquina.',
        specs: 'Vidro 10mm · Colunas Estruturais · Borracha EPDM',
      },
      {
        id: 'muro-embutido',
        simVariant: 'perfil-u',
        categories: ['privacidade'],
        kicker: 'Estética Limpa · Sem Montantes',
        title: 'Muro de Vidro com Perfil U na Base',
        description:
          'Painéis fixados diretamente na base estrutural sobre a mureta, entregando máxima transparência sem divisão vertical entre as folhas.',
        specs: 'Laminado 10/12mm · Perfil Contínuo · Visual Infinito',
      },
      {
        id: 'muro-fume',
        simVariant: 'fume-privacidade',
        categories: ['privacidade', 'colunas'],
        kicker: 'Privacidade Diurna na Calçada',
        title: 'Muro de Vidro Fumê ou Refletivo',
        description:
          'Combina a leveza arquitetônica do vidro com tonalidade escura ou espelhada que reduz a visão direta do quintal durante o dia.',
        specs: 'Vidro Fumê / Refletivo · Conforto Visual · Alta Segurança',
      },
      {
        id: 'muro-torres-inox',
        simVariant: 'torres-inox',
        categories: ['colunas'],
        kicker: 'Drenagem Natural & Aço Inox',
        title: 'Muro de Vidro em Torres de Inox 304',
        description:
          'Pinças em aço inox fixadas na mureta que mantêm um respiro inferior para escoamento de água da chuva e limpeza rápida.',
        specs: 'Torres Inox 304 · Vão de Escoamento · Área Externa',
      },
    ],
    mostWantedSubtitle:
      'Configurações de muro de vidro mais escolhidas em casas de condomínio, bairros residenciais e lotes de esquina em Umuarama.',
    mostWanted: [
      {
        id: 'mw-muro-1',
        simVariant: 'colunas-preto',
        tag: 'Campeão em Residências',
        title: 'Muro Colunas Preto Fosco + Incolor 10mm',
        description:
          'Harmoniza com esquadrias pretas e valoriza o jardim frontal com palmeiras e iluminação de paisagismo.',
        footerMeta: 'Melhor Custo-Benefício',
      },
      {
        id: 'mw-muro-2',
        simVariant: 'fume-privacidade',
        tag: 'Frente de Rua Movimentada',
        title: 'Muro em Vidro Fumê / Refletivo',
        description:
          'Protege a privacidade da família durante o dia mantendo a fachada leve, moderna e valorizada.',
        footerMeta: 'Privacidade + Segurança',
      },
      {
        id: 'mw-muro-3',
        simVariant: 'perfil-u',
        tag: 'Arquitetura Contemporânea',
        title: 'Muro Autoportante em Laminado 12mm',
        description:
          'Sem colunas verticais visíveis, criando uma lâmina contínua de vidro de alto padrão sobre mureta em concreto.',
        footerMeta: 'Linha Alto Padrão',
      },
    ],
    actionBannerEyebrow: 'Triagem Técnica Perimetral · Vidraçaria Liderança',
    actionBannerTitle: 'Quer projetar o Muro de Vidro da sua casa?',
    actionBannerDesc:
      'Simule o sistema de fixação e a cor do vidro logo abaixo, informe a metragem linear da frente do lote e gere seu protocolo VL- na hora.',
    actionBannerCta: 'Iniciar Simulação de Muro',
    simulatorFamily: 'muro-vidro',
    defaultVariant: 'colunas-preto',
    dimensionMode: 'linear-height',
    dimensionLabels: {
      primary: 'Comprimento Linear do Muro (m)',
      secondary: 'Altura do Vidro Acima da Mureta (m)',
      primaryDefault: '12.00',
      secondaryDefault: '1.60',
    },
    finishOptions: [
      { id: 'incolor', label: 'Incolor Cristal', swatch: '#D8F1F8' },
      { id: 'fume', label: 'Fumê (Privacidade)', swatch: '#4B5563' },
      { id: 'verde', label: 'Verde Temperado', swatch: '#86BFA8' },
      { id: 'refletivo', label: 'Refletivo Espelhado', swatch: '#94A3B8' },
    ],
    secondaryOptions: [
      { id: 'colunas-preto', label: 'Colunas Alumínio Preto' },
      { id: 'perfil-u', label: 'Perfil U Embutido' },
      { id: 'torres-inox', label: 'Torres Aço Inox 304' },
    ],
    secondaryOptionLabel: 'Sistema de Fixação',
    botTitle: 'Simulador de Muro de Vidro & Triagem Técnica',
    botSubtitle:
      'Compare a transparência do vidro e o sistema de colunas na planta e elevação antes de gerar seu protocolo VL-.',
  },

  'vidro-temperado': {
    slug: 'vidro-temperado',
    indexNumber: '02',
    shortName: 'Vidro Temperado',
    eyebrow: 'Vidros Sob Medida · Vidraçaria Liderança',
    heroTitle: 'Vidro Temperado e Vidros Especiais Sob Medida em Umuarama',
    heroLead:
      'Fechamentos de áreas gourmet, divisões de lavanderia, painéis de controle solar, tampos e lousas de vidro corporativas com têmpera industrial a 650°C e medida conferida no local.',
    heroCtaLabel: 'Simular Projeto em Vidro',
    heroTrustTitle: 'Têmpera Industrial Blindex Parceira',
    heroTrustSubtitle: '5x mais resistente que vidro comum · Recortes milimétricos',
    kpis: [
      { value: '5x Mais Forte', label: 'Têmpera Térmica Controlada a 650°C', accent: true },
      { value: '8mm & 10mm', label: 'Espessuras Estruturais Sob Medida' },
      { value: 'Controle Solar', label: 'Opções que Reduzem o Calor da Tarde', accent: true },
      { value: '7–12 Dias Úteis', label: 'Prazo Médio com Conferência no Local' },
    ],
    safetyBadge: 'Vidro Temperado de Segurança · Padrão VL',
    safetyRightLabel: 'Precisão Milimétrica',
    safetyTitle: 'Resistência Térmica e Mecânica para Uso Diário Intenso',
    safetyIntro:
      'Depois de temperado no forno industrial, o vidro não pode mais ser cortado nem furado. Por isso Diego e Jonathan conferem prumo, nível e esquadro pessoalmente antes do pedido de têmpera:',
    hardwareCarouselTitle: 'Sistemas de Aplicação do Vidro Temperado',
    hardwareSlides: [
      {
        id: 'vt-gourmet',
        code: '01 · FECHAMENTO GOURMET',
        title: 'Painéis Deslizantes com Trilho Múltiplo',
        badge: 'Mais Pedido em Umuarama',
        subtitle:
          'Folhas de 8mm ou 10mm que integram churrasqueira e jardim com abertura ampla, protegendo contra vento e chuva nos dias de evento.',
        highlights: [
          'Roldanas duplas blindadas de deslize silencioso',
          'Fechadura central ou lateral em alumínio/inox',
          'Escovas de vedação de alta densidade',
        ],
        visualKey: 'track',
      },
      {
        id: 'vt-prolongador',
        code: '02 · FIXAÇÃO PONTUAL INOX',
        title: 'Botões e Prolongadores em Aço Inox',
        badge: 'Design Limpo',
        subtitle:
          'Fixação minimalista para painéis fixos, lousas de vidro corporativas e placas arquitetônicas com afastamento elegante da parede.',
        highlights: [
          'Aço inox 304 escovado ou polido',
          'Bucha interna em nylon protegendo o furo do vidro',
          'Montagem limpa sem sujeira de obra',
        ],
        visualKey: 'inox',
      },
      {
        id: 'vt-perfil',
        code: '03 · PERFIL U & VEDAÇÃO',
        title: 'Perfis Estruturais Slim com Silicone Neutro',
        badge: 'Acabamento Perfeito',
        subtitle:
          'Enquadramento discreto em preto fosco, branco ou bronze para painéis fixos de lavanderia, escadas e vãos iluminados.',
        highlights: [
          'Compensa pequenos desníveis da alvenaria',
          'Silicone cura neutra anti-mofo',
          'Fácil limpeza e zero infiltração',
        ],
        visualKey: 'seal',
      },
    ],
    anatomyTabs: [
      {
        id: 'vt-tempera',
        index: '01',
        label: 'Choque Térmico 650°C',
        headline: 'Segurança na fragmentação',
        detail:
          'Em caso de impacto extremo, o vidro temperado fragmenta-se em pequenos grãos arredondados em vez de lascas cortantes, além de suportar variações de calor perto da churrasqueira.',
        metric: 'Resistência 5×',
        cutawayType: 'tempered',
      },
      {
        id: 'vt-solar',
        index: '02',
        label: 'Controle Solar UV',
        headline: 'Menos calor na área gourmet',
        detail:
          'Vidros refletivos ou neutros de controle solar barram grande parte do calor radiante do sol poente de Umuarama preservando a vista do jardim.',
        metric: 'Redução Térmica',
        cutawayType: 'solar',
      },
      {
        id: 'vt-lapidacao',
        index: '03',
        label: 'Lapidação Diamantada',
        headline: 'Bordas suaves e transparentes',
        detail:
          'Acabamento reto lapidado e polido em todas as arestas visíveis, garantindo toque seguro em tampos de mesa, prateleiras e lousas de vidro.',
        metric: 'Acabamento Fino',
        cutawayType: 'laminated',
      },
    ],
    catalogEyebrow: 'Catálogo de Aplicações',
    catalogTitle: 'Soluções em Vidro Temperado e Especiais',
    catalogSubtitle:
      'Escolha a aplicação desejada para visualizar o esquema técnico e enviar as medidas no filtro interno.',
    filters: [
      { id: 'todos', label: 'Todas as Soluções (4)' },
      { id: 'residencial', label: 'Área Gourmet & Casa' },
      { id: 'corporativo', label: 'Lousas & Especiais' },
    ],
    models: [
      {
        id: 'vt-area-gourmet',
        simVariant: 'gourmet-4folhas',
        categories: ['residencial'],
        kicker: 'Integração com Jardim · 10mm',
        title: 'Fechamento de Área Gourmet',
        description:
          'Conjunto de folhas fixas e de correr em vidro temperado 10mm para proteger o espaço da churrasqueira sem fechar a vista externa.',
        specs: 'Temperado 10mm · 4 ou 6 Folhas · Trilho Preto/Branco',
      },
      {
        id: 'vt-lavanderia',
        simVariant: 'painel-lavanderia',
        categories: ['residencial'],
        kicker: 'Privacidade & Luz Natural',
        title: 'Painel e Porta de Lavanderia',
        description:
          'Separa cozinha e área de serviço com vidro jateado, acidato ou incolor, bloqueando odores e ruído da máquina sem escurecer.',
        specs: 'Temperado 8mm · Incolor ou Jateado · Perfil Slim',
      },
      {
        id: 'vt-lousa',
        simVariant: 'lousa-vidro',
        categories: ['corporativo'],
        kicker: 'Escritórios, Clínicas e Escolas',
        title: 'Lousa de Vidro (Branca / Magnética)',
        description:
          'Quadro em vidro temperado que nunca mancha com caneta, fácil de apagar e personalizável com o logotipo da sua empresa.',
        specs: 'Temperado 6/8mm · Fixação Inox ou Invisível · Não Mancha',
      },
      {
        id: 'vt-controle-solar',
        simVariant: 'controle-solar',
        categories: ['residencial', 'corporativo'],
        kicker: 'Conforto Térmico · Sol do Paraná',
        title: 'Painéis Extra Clear & Controle Solar',
        description:
          'Vidros cristalinos Extra Clear para decoração de alto padrão ou chapas com filtro solar para fachadas e varandas ensolaradas.',
        specs: 'Proteção UV · Alta Transparência · Sob Medida',
      },
    ],
    mostWantedSubtitle: 'Os pedidos mais frequentes em vidro temperado nas residências e empresas de Umuarama.',
    mostWanted: [
      {
        id: 'mw-vt-1',
        simVariant: 'gourmet-4folhas',
        tag: 'Campeão em Residências',
        title: 'Fechamento Gourmet 4 Folhas 10mm',
        description:
          'Duas folhas fixas e duas centrais de correr em vidro incolor ou verde com perfis preto fosco.',
        footerMeta: 'Integração Total',
      },
      {
        id: 'mw-vt-2',
        simVariant: 'painel-lavanderia',
        tag: 'Prático e Clean',
        title: 'Divisão Cozinha / Lavanderia Acidato',
        description:
          'Vidro fosco acetinado que esconde a área de serviço mantendo toda a claridade entrando na cozinha.',
        footerMeta: 'Instalação Rápida',
      },
      {
        id: 'mw-vt-3',
        simVariant: 'lousa-vidro',
        tag: 'Empresas & Consultórios',
        title: 'Lousa de Vidro Branca Magnética',
        description:
          'Visual moderno para salas de reunião e planejamento de equipes, sem nunca encardir.',
        footerMeta: 'Sob Medida Corporativa',
      },
    ],
    actionBannerEyebrow: 'Triagem Técnica em 45 Segundos',
    actionBannerTitle: 'Precisa de vidro temperado sob medida?',
    actionBannerDesc:
      'Simule o fechamento abaixo, informe a largura e altura aproximadas do vão e gere seu protocolo VL- para atendimento direto de Diego ou Jonathan.',
    actionBannerCta: 'Abrir Simulador de Vidro',
    simulatorFamily: 'vidro-temperado',
    defaultVariant: 'gourmet-4folhas',
    dimensionMode: 'width-height',
    dimensionLabels: {
      primary: 'Largura do Vão (m)',
      secondary: 'Altura do Vão (m)',
      primaryDefault: '3.60',
      secondaryDefault: '2.30',
    },
    finishOptions: [
      { id: 'incolor', label: 'Incolor 10mm', swatch: '#D8F1F8' },
      { id: 'fume', label: 'Fumê', swatch: '#4B5563' },
      { id: 'verde', label: 'Verde', swatch: '#86BFA8' },
      { id: 'jateado', label: 'Acidato / Fosco', swatch: '#E2E8F0' },
    ],
    secondaryOptions: [
      { id: 'preto', label: 'Perfis Preto Fosco' },
      { id: 'branco', label: 'Perfis Branco' },
      { id: 'inox', label: 'Ferragem Inox' },
    ],
    secondaryOptionLabel: 'Acabamento dos Perfis',
    botTitle: 'Simulador de Vidro Temperado & Triagem Técnica',
    botSubtitle:
      'Teste a abertura das folhas, escolha a cor do vidro e gere o protocolo VL- diretamente nesta página.',
  },

  'espelhos-sob-medida': {
    slug: 'espelhos-sob-medida',
    indexNumber: '03',
    shortName: 'Espelhos Sob Medida',
    eyebrow: 'Decoração & Iluminação · Vidraçaria Liderança',
    heroTitle: 'Espelhos Sob Medida com LED, Bisotê, Bronze e Fumê',
    heroLead:
      'Amplie salas de jantar, valorize lavabos e transforme suítes com espelhos de reflexo fiel sem distorção, retroiluminação LED quente/neutra/fria e fixação neutra que evita manchas nas bordas.',
    heroCtaLabel: 'Simular Meu Espelho com LED',
    heroTrustTitle: 'Fixação Exclusiva com Adesivo Neutro',
    heroTrustSubtitle: 'Protege a camada prata contra oxidação e manchas escuras',
    kpis: [
      { value: 'Zero Distorção', label: 'Espelho Cristal de Primeira Linha', accent: true },
      { value: 'LED 3000K–6000K', label: 'Luz Quente, Neutra ou Fria com Touch' },
      { value: 'Anti-Manchas', label: 'Colagem Neutra Especial para Espelhos', accent: true },
      { value: 'Sob Medida', label: 'Retangular, Redondo, Arco ou Orgânico' },
    ],
    safetyBadge: 'Acabamento Fino & Proteção Anti-Oxidação',
    safetyRightLabel: 'Bisotê & Iluminação LED',
    safetyTitle: 'Reflexo Nítido e Brilho Impecável por Muitos Anos',
    safetyIntro:
      'Manchas pretas nas bordas acontecem quando se usa silicone ácido comum. Nossa equipe aplica exclusivamente fixadores neutros, espaçamento traseiro para ventilação e acabamento lapidado ou bisotado:',
    hardwareCarouselTitle: 'Detalhes Técnicos de Acabamento & LED',
    hardwareSlides: [
      {
        id: 'esp-led',
        code: '01 · RETROILUMINAÇÃO LED',
        title: 'Fita LED de Alta Densidade + Fonte Blindada',
        badge: 'Mais Desejado',
        subtitle:
          'Luz contínua e uniforme sem pontinhos aparentes na parede, com opção de acionamento no interruptor da parede ou botão touch no vidro.',
        highlights: [
          'Temperatura 3000K (quente), 4000K (neutra) ou 6000K (fria)',
          'Chassi traseiro em alumínio com efeito flutuante',
          'Fácil manutenção e baixo consumo elétrico',
        ],
        visualKey: 'led',
      },
      {
        id: 'esp-bisote',
        code: '02 · LAPIDAÇÃO & BISOTÊ',
        title: 'Borda Chanfrada de 10mm a 25mm',
        badge: 'Alta Decoração',
        subtitle:
          'Lapidação industrial que cria uma moldura sutil no próprio espelho, refletindo a luz ambiente com requinte em salas de jantar e halls.',
        highlights: [
          'Acabamento reto lapidado ou bisotado sob medida',
          'Encaixe perfeito para painéis de parede inteira',
          'Disponível em espelho Prata, Bronze e Fumê',
        ],
        visualKey: 'structural',
      },
      {
        id: 'esp-cola',
        code: '03 · FIXAÇÃO ANTI-MANCHAS',
        title: 'Adesivo Neutro + Espaçamento Técnico',
        badge: 'Durabilidade Real',
        subtitle:
          'Aplicação em cordões verticais com cola neutra própria para espelhos, evitando retenção de umidade atrás da peça em banheiros.',
        highlights: [
          'Não ataca a camada refletiva traseira',
          'Adesão segura em porcelanato, gesso ou marcenaria',
          'Opção de película de segurança no verso',
        ],
        visualKey: 'seal',
      },
    ],
    anatomyTabs: [
      {
        id: 'esp-camada',
        index: '01',
        label: 'Espelho Copper-Free',
        headline: 'Reflexo cristalino sem distorção óptica',
        detail:
          'Espelhos de 4mm, 5mm e 6mm com camada protetora livre de cobre, altamente resistentes à umidade de banheiros e lavabos.',
        metric: '4mm · 5mm · 6mm',
        cutawayType: 'laminated',
      },
      {
        id: 'esp-tons',
        index: '02',
        label: 'Prata, Bronze & Fumê',
        headline: 'Harmonia com a marcenaria do ambiente',
        detail:
          'Prata para reflexo fiel em bancadas e closets; Bronze para aquecer salas com madeira; Fumê para lavabos modernos com metais pretos.',
        metric: '3 Tonalidades',
        cutawayType: 'solar',
      },
      {
        id: 'esp-seg',
        index: '03',
        label: 'Película Traseira',
        headline: 'Segurança em portas de closet e academias',
        detail:
          'Em grandes painéis de parede e portas de guarda-roupa, aplicamos proteção traseira que retém fragmentos em caso de impacto acidental.',
        metric: 'Proteção Extra',
        cutawayType: 'seal',
      },
    ],
    catalogEyebrow: 'Modelos Sob Medida',
    catalogTitle: 'Espelhos para Banheiros, Salas, Closets e Comércio',
    catalogSubtitle:
      'Use o simulador para testar a cor da luz LED (quente, neutra ou fria) e o tom do espelho (Prata, Bronze ou Fumê).',
    filters: [
      { id: 'todos', label: 'Todos os Modelos (4)' },
      { id: 'led', label: 'Com LED & Orgânicos' },
      { id: 'paineis', label: 'Salas & Closets' },
    ],
    models: [
      {
        id: 'esp-led-flutuante',
        simVariant: 'led-redondo',
        categories: ['led'],
        kicker: 'Lavabos & Suítes · Efeito Flutuante',
        title: 'Espelho com Iluminação LED',
        description:
          'Iluminação indireta traseira ou faixa frontal jateada em formatos retangular, redondo, arco ou cápsula sob medida da bancada.',
        specs: 'Espelho 4mm · LED 3000K/4000K/6000K · Bivolt',
      },
      {
        id: 'esp-parede-sala',
        simVariant: 'painel-bronze',
        categories: ['paineis'],
        kicker: 'Amplitude Visual · Sala de Jantar',
        title: 'Painel de Parede Inteira / Bisotê',
        description:
          'Grandes folhas ou composição modulada com bisotê em espelho Prata, Bronze ou Fumê para duplicar a luz e o espaço da sala.',
        specs: 'Espelho 5/6mm · Bisotê ou Lapidado · Cola Neutra',
      },
      {
        id: 'esp-organico',
        simVariant: 'organico',
        categories: ['led'],
        kicker: 'Tendência em Arquitetura',
        title: 'Espelho Orgânico / Arco Sob Medida',
        description:
          'Cortes fluidos e cantos arredondados com ou sem retroiluminação LED, perfeitos para lavabos, penteadeiras e halls de entrada.',
        specs: 'Corte CNC Preciso · Borda Polida · Suporte Oculto',
      },
      {
        id: 'esp-closet',
        simVariant: 'closet-academia',
        categories: ['paineis'],
        kicker: 'Quartos, Academias e Salões',
        title: 'Espelhos para Closets e Academias',
        description:
          'Revestimento preciso para portas de correr de marcenaria planejada ou paredes técnicas de estúdios, salões e academias.',
        specs: 'Reflexo Fiel · Fixação Segura · Corte Sob Medida',
      },
    ],
    mostWantedSubtitle: 'Os modelos de espelhos sob medida mais solicitados em obras e reformas de Umuarama.',
    mostWanted: [
      {
        id: 'mw-esp-1',
        simVariant: 'led-redondo',
        tag: 'Campeão em Lavabos',
        title: 'Espelho Redondo / Orgânico com LED Quente',
        description:
          'Luz indireta 3000K que destaca revestimentos 3D, pedras naturais e metais dourados ou pretos.',
        footerMeta: 'Pronto p/ Instalar',
      },
      {
        id: 'mw-esp-2',
        simVariant: 'painel-bronze',
        tag: 'Salas de Jantar',
        title: 'Painel em Espelho Bronze com Bisotê',
        description:
          'Tonalidade quente sofisticada que amplia a sala de jantar sem criar reflexo frio excessivo.',
        footerMeta: 'Alta Decoração',
      },
      {
        id: 'mw-esp-3',
        simVariant: 'closet-academia',
        tag: 'Suítes & Bancadas',
        title: 'Espelho Prata Lapidado até o Teto',
        description:
          'Corte exato acompanhando bancada e marcenaria superior com furação para arandelas ou tomadas.',
        footerMeta: 'Sob Medida Milimétrica',
      },
    ],
    actionBannerEyebrow: 'Triagem Técnica de Espelhos',
    actionBannerTitle: 'Quer simular o espelho ideal para sua bancada ou parede?',
    actionBannerDesc:
      'Teste a cor do LED e o tom do espelho abaixo, informe largura e altura aproximadas e gere seu protocolo VL- sem sair da página.',
    actionBannerCta: 'Simular Espelho Agora',
    simulatorFamily: 'espelho',
    defaultVariant: 'led-redondo',
    dimensionMode: 'width-height',
    dimensionLabels: {
      primary: 'Largura do Espelho (m)',
      secondary: 'Altura do Espelho (m)',
      primaryDefault: '1.20',
      secondaryDefault: '1.00',
    },
    finishOptions: [
      { id: 'prata', label: 'Prata Cristal', swatch: '#E5ECF2' },
      { id: 'bronze', label: 'Bronze Quente', swatch: '#B38B6D' },
      { id: 'fume', label: 'Fumê Moderno', swatch: '#64748B' },
    ],
    secondaryOptions: [
      { id: '3000k', label: 'LED Quente 3000K' },
      { id: '4000k', label: 'LED Neutro 4000K' },
      { id: '6000k', label: 'LED Frio 6000K' },
      { id: 'sem-led', label: 'Sem LED (Lapidado/Bisotê)' },
    ],
    secondaryOptionLabel: 'Iluminação LED',
    botTitle: 'Simulador de Espelhos & LED + Triagem Técnica',
    botSubtitle:
      'Visualize o efeito da luz LED e da cor do espelho em tempo real e gere seu protocolo VL- na tela.',
  },

  'fechamento-de-sacada': {
    slug: 'fechamento-de-sacada',
    indexNumber: '04',
    shortName: 'Fechamento de Sacada',
    eyebrow: 'Cortina de Vidro Panorâmica · Vidraçaria Liderança',
    heroTitle: 'Fechamento de Sacada com Abertura Panorâmica Total',
    heroLead:
      'Integre sua varanda gourmet à sala o ano inteiro protegendo contra vento forte, chuva e poeira, seguindo rigorosamente o padrão de cor e vidro aprovado pelo seu condomínio em Umuarama.',
    heroCtaLabel: 'Simular Cortina de Vidro',
    heroTrustTitle: 'Padrão Condominial Garantido em Umuarama',
    heroTrustSubtitle: 'Recolhimento total no canto · Limpeza segura pelo lado interno',
    kpis: [
      { value: '100% Abertura', label: 'Folhas Recolhidas em 90° no Canto', accent: true },
      { value: '8mm / 10mm', label: 'Temperado ou Laminado p/ Vento Forte' },
      { value: 'Limpeza Interna', label: 'Limpe os Dois Lados Dentro da Sacada', accent: true },
      { value: 'Vedação Dupla', label: 'Escovas e Silicone UV Contra Chuva' },
    ],
    safetyBadge: 'Engenharia para Ventos & Sacadas · Padrão VL',
    safetyRightLabel: 'Abertura Europeia & Roll Door',
    safetyTitle: 'Vista Livre Sem Montantes e Proteção Contra Tempestades',
    safetyIntro:
      'Os edifícios de Umuarama sofrem incidência direta de ventos fortes em andares altos. Nosso sistema utiliza rolamentos em inox, trava de segurança na folha pivô e vedação de alta estanqueidade:',
    hardwareCarouselTitle: 'Sistemas de Envidraçamento de Sacadas',
    hardwareSlides: [
      {
        id: 'sac-europeu',
        code: '01 · CORTINA COM ROLDANAS',
        title: 'Sistema Panorâmico com Giro 90°',
        badge: 'Abertura Total',
        subtitle:
          'Folhas individuais correm sobre trilho reforçado e giram 90° no estacionamento lateral, permitindo abrir completamente o vão da sacada.',
        highlights: [
          'Sem colunas verticais atrapalhando a vista da cidade',
          'Permite limpar a face externa com total segurança',
          'Trava multiponto com chave na folha de abertura',
        ],
        visualKey: 'inox',
      },
      {
        id: 'sac-rolldoor',
        code: '02 · SISTEMA ROLL DOOR',
        title: 'Painéis Paralelos em Trilhos Múltiplos',
        badge: 'Varandas Térreas & Gourmet',
        subtitle:
          'Folhas deslizantes sobre trilhos paralelos sem precisar de espaço lateral para giro de 90°, excelente para espaços com móveis próximos.',
        highlights: [
          'Não ocupa área interna da bancada ao abrir',
          'Deslize suave com roldanas blindadas pesadas',
          'Integração fluida com varandas térreas e piscinas',
        ],
        visualKey: 'track',
      },
      {
        id: 'sac-vedacao',
        code: '03 · VEDAÇÃO & DRENAGEM',
        title: 'Perfil Captação + Veda-Fresta Transparente',
        badge: 'Conforto Acústico e Pluvial',
        subtitle:
          'Perfis com câmara de drenagem e vedação em silicone/PVC translúcido entre as folhas que reduzem barulho urbano, poeira e entrada de chuva.',
        highlights: [
          'Reduz significativamente o ruído da avenida',
          'Protege móveis e churrasqueira da varanda gourmet',
          'Cores conforme convenção do condomínio',
        ],
        visualKey: 'seal',
      },
    ],
    anatomyTabs: [
      {
        id: 'sac-giro',
        index: '01',
        label: 'Estacionamento 90°',
        headline: 'Todas as folhas recolhidas num canto',
        detail:
          'A primeira folha abre como porta de giro e as seguintes deslizam até o mesmo ponto e dobram paralelamente, deixando quase 100% do vão livre.',
        metric: 'Giro Suave 90°',
        cutawayType: 'anchor',
      },
      {
        id: 'sac-vidro',
        index: '02',
        label: 'Vidro Laminado / 10mm',
        headline: 'Segurança em andares altos',
        detail:
          'Dimensionamos vidro 8mm ou 10mm (temperado com película ou laminado) conforme a altura do pavimento e as exigências do edifício.',
        metric: 'Alta Pressão de Vento',
        cutawayType: 'laminated',
      },
      {
        id: 'sac-solar',
        index: '03',
        label: 'Controle Solar',
        headline: 'Conforto no sol da tarde',
        detail:
          'Opções em vidro incolor, fumê, verde ou controle solar neutro/refletivo que amenizam o calor sem perder a claridade na sala.',
        metric: 'Bloqueio UV',
        cutawayType: 'solar',
      },
    ],
    catalogEyebrow: 'Sistemas de Sacada',
    catalogTitle: 'Modelos de Fechamento de Sacada e Varanda',
    catalogSubtitle:
      'Clique em "Ver Planta & 3D" para observar na planta baixa como as folhas recolhem no canto ou correm paralelamente.',
    filters: [
      { id: 'todos', label: 'Todos os Sistemas (4)' },
      { id: 'retratil', label: 'Abertura Total 90°' },
      { id: 'deslizante', label: 'Roll Door & Especiais' },
    ],
    models: [
      {
        id: 'sac-cortina-roldana',
        simVariant: 'cortina-90',
        categories: ['retratil'],
        kicker: 'Mais Pedido em Apartamentos',
        title: 'Cortina de Vidro com Roldanas',
        description:
          'Envidraçamento panorâmico onde cada folha desliza e gira 90° no canto, liberando totalmente a varanda nos dias agradáveis.',
        specs: 'Vidro 8/10mm · Recolhimento 90° · Aço Inox 304',
      },
      {
        id: 'sac-sem-roldana',
        simVariant: 'sem-roldana',
        categories: ['retratil'],
        kicker: 'Minimalista · Baixa Manutenção',
        title: 'Sacada Panorâmica sem Roldanas',
        description:
          'Sistema de deslizamento direto em polímero de engenharia de alta durabilidade, silencioso e sem componentes sujeitos a oxidação.',
        specs: 'Deslize Direto · Visual Limpo · Fácil Manutenção',
      },
      {
        id: 'sac-roll-door',
        simVariant: 'roll-door',
        categories: ['deslizante'],
        kicker: 'Sem Giro Interno · Ideal c/ Móveis',
        title: 'Sistema Roll Door (Trilhos Paralelos)',
        description:
          'Painéis que deslizam paralelamente sem invadir o interior da sacada, ótimo quando há bancada, mesa ou cortina próxima ao guarda-corpo.',
        specs: 'Trilho Múltiplo · Zero Invasão Interna · Deslize Leve',
      },
      {
        id: 'sac-controle-solar',
        simVariant: 'solar-sacada',
        categories: ['retratil', 'deslizante'],
        kicker: 'Face Oeste · Sol Forte à Tarde',
        title: 'Sacada com Vidro Controle Solar',
        description:
          'Envidraçamento equipado com vidro seletivo que filtra o calor excessivo da tarde e protege o mobiliário da varanda contra desbotamento.',
        specs: 'Filtro Solar · Redução Térmica · Padrão Condomínio',
      },
    ],
    mostWantedSubtitle: 'As configurações de sacada mais aprovadas em condomínios verticais de Umuarama.',
    mostWanted: [
      {
        id: 'mw-sac-1',
        simVariant: 'cortina-90',
        tag: 'Padrão Condominial',
        title: 'Cortina de Vidro 10mm Incolor',
        description:
          'Máxima transparência com recolhimento lateral em 90° e perfis na cor exata do edifício (branco, preto ou bronze).',
        footerMeta: 'Mais Aprovada',
      },
      {
        id: 'mw-sac-2',
        simVariant: 'roll-door',
        tag: 'Varandas com Churrasqueira',
        title: 'Sistema Roll Door em 4 ou 6 Folhas',
        description:
          'Perfeito para apartamentos com bancada encostada no parapeito onde não há espaço para girar folhas para dentro.',
        footerMeta: 'Zero Interferência',
      },
      {
        id: 'mw-sac-3',
        simVariant: 'solar-sacada',
        tag: 'Conforto Térmico',
        title: 'Sacada com Controle Solar Neutro',
        description:
          'Mantém a varanda utilizável mesmo nas tardes quentes de Umuarama sem escurecer o apartamento.',
        footerMeta: 'Conforto no Sol',
      },
    ],
    actionBannerEyebrow: 'Triagem Técnica de Sacadas',
    actionBannerTitle: 'Quer fechar sua sacada seguindo o padrão do condomínio?',
    actionBannerDesc:
      'Teste o recolhimento das folhas no simulador abaixo e informe as dimensões aproximadas para gerar seu protocolo VL- interno.',
    actionBannerCta: 'Simular Minha Sacada',
    simulatorFamily: 'sacada',
    defaultVariant: 'cortina-90',
    dimensionMode: 'width-height',
    dimensionLabels: {
      primary: 'Comprimento Total da Sacada (m)',
      secondary: 'Altura do Vão Acima do Guarda-Corpo (m)',
      primaryDefault: '4.50',
      secondaryDefault: '1.60',
    },
    finishOptions: [
      { id: 'incolor', label: 'Incolor', swatch: '#D8F1F8' },
      { id: 'fume', label: 'Fumê', swatch: '#4B5563' },
      { id: 'verde', label: 'Verde', swatch: '#86BFA8' },
      { id: 'controle-solar', label: 'Controle Solar', swatch: '#7C93A8' },
    ],
    secondaryOptions: [
      { id: 'branco', label: 'Alumínio Branco' },
      { id: 'preto', label: 'Alumínio Preto Fosco' },
      { id: 'bronze', label: 'Bronze / Corten' },
    ],
    secondaryOptionLabel: 'Cor do Perfil do Condomínio',
    botTitle: 'Simulador de Sacada Panorâmica & Triagem Técnica',
    botSubtitle:
      'Arraste o controle de abertura para ver as folhas estacionando em 90° ou deslizando no Roll Door e gere seu protocolo VL-.',
  },

  'guarda-corpo-de-vidro': {
    slug: 'guarda-corpo-de-vidro',
    indexNumber: '05',
    shortName: 'Guarda-Corpo de Vidro',
    eyebrow: 'Proteção Arquitetônica · Vidraçaria Liderança',
    heroTitle: 'Guarda-Corpo de Vidro Laminado com Máxima Segurança e Leveza',
    heroLead:
      'Escadas, mezaninos, sacadas e piscinas protegidos com vidros laminados de alta resistência, altura segura a partir de 1,10m e ferragens maciças em Aço Inox 304 ou perfil autoportante embutido.',
    heroCtaLabel: 'Simular Guarda-Corpo',
    heroTrustTitle: 'Exclusivamente Vidro Laminado de Segurança',
    heroTrustSubtitle: 'Mantém o vão fechado mesmo sob impacto · Inox 304 que não enferruja',
    kpis: [
      { value: 'Vidro Laminado', label: 'Duas Chapas + Película Estrutural PVB', accent: true },
      { value: 'Altura ≥ 1,10m', label: 'Rigidez e Proteção para Toda a Família' },
      { value: 'Aço Inox 304', label: 'Resistente ao Sol, Chuva e Cloro', accent: true },
      { value: '3 Fixações', label: 'Embutido, Botões Laterais ou Torres' },
    ],
    safetyBadge: 'Segurança Estrutural em Desníveis · Padrão VL',
    safetyRightLabel: 'Vidro Laminado Obrigatório',
    safetyTitle: 'Por Que Usamos Vidro Laminado em Todo Guarda-Corpo?',
    safetyIntro:
      'Em áreas com risco de queda, a segurança não admite improvisos. O vidro laminado mantém os fragmentos presos à película interna mesmo se sofrer um choque forte, evitando abertura de vão:',
    hardwareCarouselTitle: 'Sistemas de Fixação do Guarda-Corpo',
    hardwareSlides: [
      {
        id: 'gc-embutido',
        code: '01 · AUTOPORTANTE EMBUTIDO',
        title: 'Perfil Estrutural Oculto no Piso',
        badge: 'Efeito Vidro Infinito',
        subtitle:
          'O canal estrutural fica embutido no contrapiso ou viga, deixando apenas a lâmina contínua de vidro visível para um visual minimalista.',
        highlights: [
          'Nenhuma coluna ou parafuso à vista',
          'Trabalha com laminado 12mm ou temperado-laminado',
          'Valoriza escadas modernas e mezaninos amplos',
        ],
        visualKey: 'structural',
      },
      {
        id: 'gc-botoes',
        code: '02 · BOTÕES INOX 304',
        title: 'Prolongadores Laterais Maciços',
        badge: 'Favorito em Escadas',
        subtitle:
          'Fixados na lateral da viga ou dos degraus, não roubam nenhum centímetro da largura útil de passagem da escada interna.',
        highlights: [
          'Aço Inox 304 escovado, polido ou preto fosco',
          'Visual leve que exibe o desenho dos degraus',
          'Fácil limpeza ao redor dos suportes',
        ],
        visualKey: 'inox',
      },
      {
        id: 'gc-torres',
        code: '03 · TORRES / PINÇAS INOX',
        title: 'Torres de Base para Piscinas e Decks',
        badge: 'Área Externa & Piscina',
        subtitle:
          'Pinças estruturais ancoradas no piso que deixam vão inferior para passagem livre de água de chuva e lavagem do deck.',
        highlights: [
          'Inox 304 resistente ao cloro da piscina',
          'Protege crianças e pets sem fechar a vista do lazer',
          'Instalação rápida sobre piso pronto',
        ],
        visualKey: 'pillar',
      },
    ],
    anatomyTabs: [
      {
        id: 'gc-pvb',
        index: '01',
        label: 'Laminado com PVB',
        headline: 'Barreira contínua mesmo sob impacto',
        detail:
          'Duas lâminas de vidro coladas sob calor e pressão com película PVB de alta tenacidade garantem retenção total em desníveis.',
        metric: '10mm / 12mm Laminado',
        cutawayType: 'laminated',
      },
      {
        id: 'gc-ancora',
        index: '02',
        label: 'Chumbamento Químico',
        headline: 'Firmeza sem folga ao apoiar',
        detail:
          'Parafusos prisioneiros e ancoragem química em concreto armado asseguram estabilidade lateral rígida para sacadas e mezaninos.',
        metric: 'Ancoragem Rígida',
        cutawayType: 'anchor',
      },
      {
        id: 'gc-corrimao',
        index: '03',
        label: 'Corrimão Inox / Alumínio',
        headline: 'Ergonomia e amarração superior',
        detail:
          'Opção de corrimão tubular em aço inox 304, perfil U de proteção de borda ou topo lapidado livre conforme o projeto arquitetônico.',
        metric: 'Opcional Sob Medida',
        cutawayType: 'seal',
      },
    ],
    catalogEyebrow: 'Modelos de Guarda-Corpo',
    catalogTitle: 'Soluções para Escadas, Mezaninos, Sacadas e Piscinas',
    catalogSubtitle:
      'Compare a fixação embutida, por botões laterais ou por torres de inox diretamente no diagrama técnico de cada modelo.',
    filters: [
      { id: 'todos', label: 'Todos os Modelos (4)' },
      { id: 'escadas', label: 'Escadas & Mezaninos' },
      { id: 'externo', label: 'Sacadas & Piscinas' },
    ],
    models: [
      {
        id: 'gc-mod-embutido',
        simVariant: 'embutido',
        categories: ['escadas', 'externo'],
        kicker: 'Minimalista · Vidro Infinito',
        title: 'Autoportante Embutido na Base',
        description:
          'Fixação estrutural oculta sob o piso acabado para máxima pureza visual em mezaninos, sacadas e varandas de alto padrão.',
        specs: 'Laminado 12mm · Perfil Oculto · Sem Colunas',
      },
      {
        id: 'gc-mod-botoes',
        simVariant: 'botoes',
        categories: ['escadas'],
        kicker: 'Não Reduz Largura dos Degraus',
        title: 'Guarda-Corpo em Botões de Inox',
        description:
          'Prolongadores maciços fixados na lateral da viga da escada, combinando leveza, transparência e facilidade de limpeza.',
        specs: 'Laminado 10/12mm · Botões Inox 304 · Escadas',
      },
      {
        id: 'gc-mod-torres',
        simVariant: 'torres',
        categories: ['externo'],
        kicker: 'Piscinas, Decks e Varandas',
        title: 'Guarda-Corpo em Torres de Inox',
        description:
          'Torres verticais de base com respiro inferior para drenagem da água, ideais para cercamento seguro ao redor de piscinas.',
        specs: 'Inox 304 Anti-Cloro · Escoamento Livre · Seguro p/ Crianças',
      },
      {
        id: 'gc-mod-colunas',
        simVariant: 'colunas-corrimao',
        categories: ['escadas', 'externo'],
        kicker: 'Estrutura Completa com Corrimão',
        title: 'Guarda-Corpo com Montantes & Corrimão',
        description:
          'Solução versátil com colunas e corrimão superior em aço inox ou alumínio preto/branco para sacadas e acessos comerciais.',
        specs: 'Laminado 8/10mm · Corrimão Integrado · Alta Rigidez',
      },
    ],
    mostWantedSubtitle: 'Os modelos de guarda-corpo mais instalados em sobrados e áreas de lazer de Umuarama.',
    mostWanted: [
      {
        id: 'mw-gc-1',
        simVariant: 'botoes',
        tag: 'Campeão em Escadas',
        title: 'Botões Inox 304 + Laminado 10mm',
        description:
          'Destaca degraus em porcelanato ou madeira sem diminuir o espaço útil de circulação da escada.',
        footerMeta: 'Visual Leve',
      },
      {
        id: 'mw-gc-2',
        simVariant: 'torres',
        tag: 'Proteção de Piscina',
        title: 'Torres Inox 304 + Portão de Acesso',
        description:
          'Cercamento seguro contra quedas acidentais de crianças e pets mantendo a área de lazer integrada.',
        footerMeta: 'Resistente ao Cloro',
      },
      {
        id: 'mw-gc-3',
        simVariant: 'embutido',
        tag: 'Mezaninos & Sacadas',
        title: 'Autoportante Embutido Laminado 12mm',
        description:
          'Apenas o vidro à vista com acabamento de alto padrão para residências contemporâneas.',
        footerMeta: 'Linha Arquitetura',
      },
    ],
    actionBannerEyebrow: 'Triagem Técnica de Guarda-Corpo',
    actionBannerTitle: 'Proteja sua escada, sacada ou piscina com segurança real',
    actionBannerDesc:
      'Compare os sistemas de fixação no simulador abaixo, informe o comprimento linear e gere seu protocolo VL- interno.',
    actionBannerCta: 'Simular Guarda-Corpo',
    simulatorFamily: 'guarda-corpo',
    defaultVariant: 'botoes',
    dimensionMode: 'linear-height',
    dimensionLabels: {
      primary: 'Comprimento Linear Total (m)',
      secondary: 'Altura Desejada (mín. 1,10m)',
      primaryDefault: '4.20',
      secondaryDefault: '1.10',
    },
    finishOptions: [
      { id: 'incolor', label: 'Laminado Incolor', swatch: '#D8F1F8' },
      { id: 'extra-clear', label: 'Extra Clear', swatch: '#F0F9FF' },
      { id: 'fume', label: 'Laminado Fumê', swatch: '#4B5563' },
      { id: 'verde', label: 'Laminado Verde', swatch: '#86BFA8' },
    ],
    secondaryOptions: [
      { id: 'inox', label: 'Aço Inox 304' },
      { id: 'preto', label: 'Preto Fosco' },
      { id: 'embutido', label: 'Perfil Oculto na Base' },
    ],
    secondaryOptionLabel: 'Acabamento das Ferragens',
    botTitle: 'Simulador de Guarda-Corpo & Triagem Técnica',
    botSubtitle:
      'Alterne entre fixação embutida, botões de inox e torres de base para definir a melhor solução para sua obra.',
  },

  'portas-de-vidro': {
    slug: 'portas-de-vidro',
    indexNumber: '06',
    shortName: 'Portas de Vidro',
    eyebrow: 'ESPECIALIDADE 06 · UMUARAMA E REGIÃO',
    heroTitle: 'Portas de Vidro Sob Medida',
    heroLead:
      '15 sistemas de abertura sob medida em vidro temperado e esquadrias de alumínio para integrar ambientes residenciais e comerciais.',
    heroCtaLabel: 'Simular projeto',
    heroTrustTitle: 'Vidro Temperado NBR 14698 & ABNT NBR 7199',
    heroTrustSubtitle: 'Medição técnica in loco e ferragens de precisão',
    kpis: [
      { value: '15 Sistemas', label: 'Aberturas Sob Medida (06.01 a 06.15)', accent: true },
      { value: 'NBR 14698', label: 'Vidro Temperado de Segurança Certificado' },
      { value: 'NBR 7199', label: 'Conformidade Técnica em Portas e Vãos', accent: true },
      { value: 'In loco', label: 'Medição Presencial e Ferragens de Precisão' },
    ],
    safetyBadge: 'Conformidade ABNT NBR 7199 & NBR 14698',
    safetyRightLabel: '15 Modelos Sob Medida',
    safetyTitle: 'Soluções de Engenharia em Vidro Temperado e Esquadrias de Alumínio',
    safetyIntro:
      'Cada sistema de abertura é especificado na avaliação técnica presencial considerando vão útil, peso por folha, carga de vento (ABNT NBR 6123) e ferragens adequadas ao fluxo do ambiente.',
    hardwareCarouselTitle: 'Sistemas de Abertura e Ferragens',
    hardwareSlides: [
      {
        id: 'por-correr',
        code: '01 · CORRER & TELESCÓPICA',
        title: 'Trilhos Múltiplos e Roldanas Blindadas',
        badge: 'Integração Residencial',
        subtitle:
          'De 2 a 6 folhas e sistemas telescópicos multi-trilhos em esquadrias de alumínio sob medida conforme projeto para vencer grandes larguras.',
        highlights: [
          'Vidro temperado conforme ABNT NBR 14698 e NBR 7199',
          'Opções em 2, 3 ou mais pistas paralelas',
          'Roldanas de precisão com deslize leve e equilibrado',
        ],
        visualKey: 'track',
      },
      {
        id: 'por-suspenso',
        code: '02 · ROLL DOOR & HSW 90°',
        title: 'Sistemas Suspensos sem Trilho no Piso',
        badge: 'Piso Contínuo',
        subtitle:
          'Roldanas aparentes em aço inox (Roll Door) e paredes móveis suspensas HSW 90° que mantêm o piso livre de trilhos e degraus.',
        highlights: [
          'Rodízios visíveis para 50 a 100 kg por folha no Roll Door',
          'Empilhamento a 90° de 3 a 15+ painéis no sistema HSW',
          'Exige conferência estrutural da viga superior in loco',
        ],
        visualKey: 'inox',
      },
      {
        id: 'por-giro-auto',
        code: '03 · PIVOTANTE, GIRO & AUTOMÁTICAS',
        title: 'Molas Hidráulicas, Dobradiças e Acionamento',
        badge: 'Entradas & Alto Tráfego',
        subtitle:
          'Portas de giro 90°, pivotantes de eixo deslocado, vai-e-vem 180°, ACM com visor e portas automáticas com sensores de segurança.',
        highlights: [
          'Molas hidráulicas de piso calibradas ao peso da folha',
          'Sistemas osciloparalelo com vedação multiponto',
          'Portas automáticas com sensores de presença e antiesmagamento',
        ],
        visualKey: 'spring',
      },
    ],
    anatomyTabs: [
      {
        id: 'por-vidro10',
        index: '01',
        label: 'NBR 14698 & 7199',
        headline: 'Vidro de segurança obrigatório em portas',
        detail:
          'A ABNT NBR 7199 exige vidro de segurança (temperado ou laminado) na folha da porta e nos painéis fixos situados até 600 mm adjacentes.',
        metric: '8mm / 10mm / 12mm',
        cutawayType: 'tempered',
      },
      {
        id: 'por-vedacao',
        index: '02',
        label: 'Esquadrias & Vedação',
        headline: 'Esquadrias de alumínio sob medida',
        detail:
          'Esquadrias de alumínio sob medida conforme projeto, carga de vento (NBR 6123), escovas de alta densidade e vedação multiponto quando aplicável.',
        metric: 'NBR 6123',
        cutawayType: 'seal',
      },
      {
        id: 'por-medicao',
        index: '03',
        label: 'Medição in loco',
        headline: 'Dimensionamento presencial de vão e ferragens',
        detail:
          'Medidas exatas, folgas de recolhimento, recuos de pacote e capacidade de viga superior são definidos na avaliação técnica presencial.',
        metric: 'Avaliação VL',
        cutawayType: 'anchor',
      },
    ],
    catalogEyebrow: 'ESPECIALIDADE 06 · 15 SISTEMAS',
    catalogTitle: 'Sistemas de Abertura e Modelos de Portas',
    catalogSubtitle:
      'Soluções de engenharia sob medida em vidro temperado e esquadrias de alumínio.',
    filters: [
      { id: 'todos', label: 'Todos os Modelos (15)' },
      { id: 'correr', label: 'Correr & Telescópica' },
      { id: 'suspenso', label: 'Roll Door & HSW' },
      { id: 'giro', label: 'Giro, Pivotante & Camarão' },
      { id: 'especiais', label: 'Osciloparalela, ACM & Automáticas' },
    ],
    models: [
      {
        id: 'por-06-01',
        code: '06.01',
        simVariant: 'correr-2folhas',
        categories: ['correr'],
        kicker: '06.01 · Correr Convencional 2 Folhas (1F+1M ou 2M)',
        title: 'Correr Convencional 2 Folhas (1F + 1M ou 2M paralelas)',
        technicalDescription:
          'Folha móvel desliza sobre o fixo (ou duas móveis alternadas), sem invadir a circulação; em 1F+1M libera até cerca de 50% do vão (ABNT NBR 7199 exige vidro de segurança na porta e até 600 mm ao lado).',
        description:
          'Praticidade para integrar ambientes sem tomar espaço de abertura interna: escolha ideal para divisões e acessos cotidianos.',
        specs: '1F + 1M ou 2M paralelas · Até ~50% de vão útil · ABNT NBR 7199 & NBR 14698',
        imageUrl: '/assets/images/modelos/portas/porta_06_01.jpg',
        imageAlt:
          'Porta de correr convencional 2 folhas (1F + 1M ou 2M paralelas) em vidro temperado e esquadrias de alumínio sob medida.',
        abntRef: 'ABNT NBR 7199 (vidro de segurança na porta e até 600 mm ao lado) & NBR 14698',
        glassSpec: 'Vidro temperado 8 mm ou 10 mm (incolor, fumê, verde, bronze ou jateado)',
        hardwareSpec: 'Trilho superior/inferior em alumínio, roldanas blindadas e fechadura bico-de-papagaio',
        restrictions:
          'Em configuração 1F + 1M a abertura útil é de até cerca de 50% do vão total devido à sobreposição das folhas.',
      },
      {
        id: 'por-06-02',
        code: '06.02',
        simVariant: 'correr-3folhas',
        categories: ['correr'],
        kicker: '06.02 · Correr Convencional 3 Folhas (2F+1M central)',
        title: 'Correr Convencional 3 Folhas (2F + 1M central)',
        technicalDescription:
          'Dois painéis fixos laterais e uma folha móvel no centro que corre sobre um dos lados em trilho superior/inferior.',
        description:
          'Entrada centralizada para fachadas e passagens onde as laterais ficam próximas a móveis ou pilares.',
        specs: '2F + 1M central · Trilho superior/inferior · Entrada centralizada',
        imageUrl: '/assets/images/modelos/portas/porta_06_02.jpg',
        imageAlt:
          'Porta de correr convencional 3 folhas (2F + 1M central) em vidro temperado com abertura centralizada.',
        abntRef: 'ABNT NBR 7199 & NBR 14698',
        glassSpec: 'Vidro temperado 8 mm ou 10 mm dimensionado conforme altura do vão',
        hardwareSpec: 'Trilho duplo em alumínio, roldanas de precisão e puxador tubular sob medida',
        restrictions:
          'Libera aproximadamente 1/3 da largura total no centro; ideal quando móveis ou pilares ocupam as laterais.',
      },
      {
        id: 'por-06-03',
        code: '06.03',
        simVariant: 'correr-4folhas',
        categories: ['correr'],
        kicker: '06.03 · Correr Convencional 4 Folhas (2F+2M)',
        title: 'Correr Convencional 4 Folhas Abertura Central (2F + 2M)',
        technicalDescription:
          'Dois fixos nas extremidades e duas folhas centrais que correm para lados opostos abrindo simetricamente pelo meio.',
        description:
          'Clássica para salas e varandas: abertura central simétrica, boa vedação e passagem confortável para o dia a dia.',
        specs: '2F + 2M abertura central simétrica · Até ~50% de passagem central',
        imageUrl: '/assets/images/modelos/portas/porta_06_03.jpg',
        imageAlt:
          'Porta de correr convencional 4 folhas abertura central (2F + 2M) integrando sala e varanda.',
        abntRef: 'ABNT NBR 7199 & NBR 14698',
        glassSpec: 'Vidro temperado 8 mm ou 10 mm ou encaixilhado em esquadrias de alumínio sob medida',
        hardwareSpec: 'Trilho reforçado, encontro central com vedação em escova e fecho central de precisão',
        restrictions:
          'Abertura central de até cerca de 50% da largura total com folhas móveis estacionadas sobre os fixos laterais.',
      },
      {
        id: 'por-06-04',
        code: '06.04',
        simVariant: 'correr-6folhas',
        categories: ['correr'],
        kicker: '06.04 · Correr 6 Folhas para Grandes Vãos',
        title: 'Correr 6 Folhas para Grandes Vãos (4F + 2M ou 3F + 3M)',
        technicalDescription:
          'Múltiplas folhas em 2 ou 3 trilhos com esquadrias de alumínio sob medida conforme projeto e carga de vento (NBR 6123) para vencer larguras amplas.',
        description:
          'Integração em grande escala entre sala, jardim e área gourmet, mantendo o deslizamento leve e equilibrado.',
        specs: '4F+2M ou 3F+3M · 2 ou 3 trilhos · Carga de vento NBR 6123',
        imageUrl: '/assets/images/modelos/portas/porta_06_04.jpg',
        imageAlt:
          'Porta de correr 6 folhas para grandes vãos em esquadrias de alumínio sob medida integrando sala e jardim.',
        abntRef: 'ABNT NBR 7199, NBR 14698, NBR 10821 & NBR 6123 (Carga de Vento)',
        glassSpec: 'Vidro temperado ou laminado especificado conforme pressão de vento e dimensões das folhas',
        hardwareSpec: 'Esquadrias de alumínio sob medida conforme projeto em 2 ou 3 trilhos com roldanas de alta carga',
        restrictions:
          'Profundidade do marco varia conforme número de trilhos; vãos de grande porte exigem validação estrutural do contra-marco e verga.',
      },
      {
        id: 'por-06-05',
        code: '06.05',
        simVariant: 'correr-telescopica',
        categories: ['correr'],
        kicker: '06.05 · Correr Telescópica / Multi-Trilhos (3F a 12+)',
        title: 'Correr Telescópica / Multi-Trilhos (3F 1F+2M, 6F 2F+4M até 10–12+ painéis)',
        technicalDescription:
          'Folhas móveis em pistas paralelas arrastam-se juntas atrás dos painéis fixos, ampliando o vão útil de passagem para até cerca de 70% ou mais.',
        description:
          'Amplie a passagem sem abrir espaço para dentro: as folhas correm em trilhos paralelos e estacionam empilhadas atrás do vidro fixo.',
        specs: '3F a 10–12+ painéis · Pistas paralelas · Até ~70%+ de vão útil',
        imageUrl: '/assets/images/modelos/portas/porta_06_05.jpg',
        imageAlt:
          'Porta de correr telescópica multi-trilhos com folhas paralelas estacionando atrás do painel fixo.',
        abntRef: 'ABNT NBR 7199, NBR 14698 & NBR 6123',
        glassSpec: 'Vidro temperado 8/10 mm ou esquadrias de alumínio sob medida conforme projeto',
        hardwareSpec: 'Trilhos múltiplos paralelos (3 a 6+ pistas) com arrastadores sincronizados e drenagem quando externo',
        restrictions:
          'Não promove abertura de 100% por manter o módulo fixo de estacionamento; requer espessura de parede/vão compatível com a quantidade de pistas.',
      },
      {
        id: 'por-06-06',
        code: '06.06',
        simVariant: 'correr-sobre-parede',
        categories: ['correr'],
        kicker: '06.06 · Correr sobre Parede sem Fixo (0F+1M ou 0F+2M)',
        title: 'Correr sobre Parede sem Fixo de Vidro (0F + 1M ou 0F + 2M)',
        technicalDescription:
          'Folha suspensa em trilho superior desliza inteiramente sobre a alvenaria lateral, liberando quase toda a largura do vão sem dividir a abertura com vidro fixo.',
        description:
          'Aproveita a largura total da passagem correndo diretamente sobre a parede ao lado, com visual limpo e funcional.',
        specs: '0F + 1M ou 0F + 2M · Desliza sobre alvenaria · Sem fixo no vão',
        imageUrl: '/assets/images/modelos/portas/porta_06_06.jpg',
        imageAlt:
          'Porta de correr sobre parede sem fixo de vidro em trilho superior com passagem ampla.',
        abntRef: 'ABNT NBR 7199 & NBR 14698',
        glassSpec: 'Vidro temperado 8 mm ou 10 mm com bordas lapidadas',
        hardwareSpec: 'Trilho superior com capa de acabamento, guia inferior discreta fora da passagem e puxador cava ou tubular',
        restrictions:
          'Exige parede lateral livre (sem interruptores, quadros ou móveis encostados) com largura equivalente à da folha móvel.',
      },
      {
        id: 'por-06-07',
        code: '06.07',
        simVariant: 'roll-door-porta',
        categories: ['suspenso'],
        kicker: '06.07 · Correr com Roldana Aparente (Roll Door)',
        title: 'Correr com Roldana Aparente (Roll Door — 0F+1M, 1F+1M, 2F+1M, 2F+2M)',
        technicalDescription:
          'Folhas suspensas por rodízios visíveis em tubo ou barra superior em aço inox; kits operam tipicamente na faixa de 50 a 100 kg por folha sem trilho atravessando o piso.',
        description:
          'Ferragem em destaque e piso contínuo sem trilho no chão: transforma a porta em elemento decorativo entre sala, cozinha ou suíte.',
        specs: 'Tubo/barra inox · 50 a 100 kg/folha · Piso contínuo sem trilho',
        imageUrl: '/assets/images/modelos/portas/porta_06_07.jpg',
        imageAlt:
          'Porta de correr com roldana aparente (Roll Door) em aço inox sem trilho atravessando o piso.',
        abntRef: 'ABNT NBR 7199 & NBR 14698',
        glassSpec: 'Vidro temperado 8 mm ou 10 mm com furação técnica para roldanas aparentes',
        hardwareSpec: 'Tubo ou barra chata em aço inox 304, roldanas aparentes de rolamento blindado e batedores com amortecimento',
        restrictions:
          'Suporte superior deve ser ancorado em alvenaria estrutural ou viga firme (não fixar diretamente em forro de gesso sem reforço).',
      },
      {
        id: 'por-06-08',
        code: '06.08',
        simVariant: 'parede-movel-hsw',
        categories: ['suspenso'],
        kicker: '06.08 · Parede Móvel Suspensa HSW 90° (3 a 15+ painéis)',
        title: 'Deslizante-Giratória 90° / Parede Móvel Suspensa (HSW — 3 a 15+ painéis)',
        technicalDescription:
          'Painéis suspensos apenas no teto (sem trilho no piso) que deslizam, giram 90° e empilham juntos no canto; aceita porta de giro integrada e exige viga superior dimensionada.',
        description:
          'Una dois ambientes sem deixar trilho no chão: os painéis correm pelo teto, viram 90 graus e ficam estacionados juntos no canto, escalando de 3 até 15 ou mais folhas conforme o vão.',
        specs: '3 a 15+ painéis suspensos · Giro 90° · Sem trilho no piso',
        imageUrl: '/assets/images/modelos/portas/porta_06_08.jpg',
        imageAlt:
          'Parede móvel suspensa deslizante-giratória 90° (HSW) com painéis recolhendo no canto sem trilho no piso.',
        abntRef: 'ABNT NBR 7199 & NBR 14698 · Verificação estrutural da viga superior (ART/RRT)',
        glassSpec: 'Vidro temperado 10 mm ou laminado temperado dimensionado por altura e vão',
        hardwareSpec: 'Trilho estrutural superior em alumínio reforçado, carros deslizantes rotativos e pinos de travamento ao piso',
        restrictions:
          'Todo o peso dos painéis fica suspenso no teto, exigindo viga estrutural dimensionada por responsável técnico e espaço livre para o pacote estacionado no canto.',
      },
      {
        id: 'por-06-09',
        code: '06.09',
        simVariant: 'giro-simples',
        categories: ['giro'],
        kicker: '06.09 · Abrir / Giro 90° (1 ou 2 folhas)',
        title: 'Abrir / Giro 90° (1 folha 0F+1M ou 2 folhas 0F+2M)',
        technicalDescription:
          'Articulação lateral por dobradiças no batente ou parede (em 2 folhas, uma ativa e outra com trinco); exige arco livre de abertura no ambiente.',
        description:
          'Vedação eficiente e aproveitamento completo da largura de passagem para entradas, escritórios e áreas internas.',
        specs: '0F+1M ou 0F+2M · Dobradiças laterais · Boa vedação',
        imageUrl: '/assets/images/modelos/portas/porta_06_09.jpg',
        imageAlt:
          'Porta de abrir com giro 90° em vidro temperado com dobradiças laterais de alta precisão.',
        abntRef: 'ABNT NBR 7199 & NBR 14698',
        glassSpec: 'Vidro temperado 8 mm ou 10 mm com opção em caixilho de esquadrias de alumínio sob medida',
        hardwareSpec: 'Dobradiças laterais reforçadas em aço inox ou alumínio, fechadura com chave e perfil batedor',
        restrictions:
          'Requer raio livre interno ou externo correspondente à largura da folha para abertura completa sem colidir com móveis.',
      },
      {
        id: 'por-06-10',
        code: '06.10',
        simVariant: 'pivotante',
        categories: ['giro'],
        kicker: '06.10 · Porta Pivotante (1 ou 2 folhas)',
        title: 'Pivotante (1 ou 2 folhas em eixo vertical deslocado ou central)',
        technicalDescription:
          'Gira em torno de pinos superior e inferior recuados da borda; suporta portas amplas e monumentais, considerando o avanço da borda traseira ao abrir.',
        description:
          'Presença arquitetônica para entradas principais e grandes dimensões, com giro suave e puxador vertical em aço inox.',
        specs: 'Eixo vertical deslocado ou central · 1 ou 2 folhas · Puxador inox',
        imageUrl: '/assets/images/modelos/portas/porta_06_10.jpg',
        imageAlt:
          'Porta pivotante em vidro temperado com eixo vertical deslocado e puxador vertical em aço inox.',
        abntRef: 'ABNT NBR 7199 & NBR 14698',
        glassSpec: 'Vidro temperado 10 mm ou 12 mm ou folha estruturada em esquadrias de alumínio sob medida',
        hardwareSpec: 'Pivôs superior/inferior ou mola hidráulica de piso calibrada e puxador tubular vertical em aço inox',
        restrictions:
          'O recuo do eixo reduz levemente o vão útil livre de passagem e projeta a borda traseira da folha para o lado oposto ao giro.',
      },
      {
        id: 'por-06-11',
        code: '06.11',
        simVariant: 'vai-e-vem',
        categories: ['giro'],
        kicker: '06.11 · Vai-e-Vem / Giro Bidirecional 180°',
        title: 'Vai-e-Vem / Giro Bidirecional 180° (1 ou 2 folhas)',
        technicalDescription:
          'Pivô ou mola hidráulica de piso permite empurrar a folha nos dois sentidos com retorno automático controlado à posição fechada.',
        description:
          'Agilidade para passagens de fluxo constante em clínicas, comércios e cozinhas onde se circula com as mãos ocupadas.',
        specs: 'Giro 180° bidirecional · Mola hidráulica de piso · Retorno automático',
        imageUrl: '/assets/images/modelos/portas/porta_06_11.jpg',
        imageAlt:
          'Porta vai-e-vem com giro bidirecional 180° e mola hidráulica de piso para circulação comercial.',
        abntRef: 'ABNT NBR 7199 & NBR 14698',
        glassSpec: 'Vidro temperado 10 mm com cantos e furações CNC de alta precisão',
        hardwareSpec: 'Mola hidráulica embutida no piso com regulagem de velocidade/fechamento e parada opcional a 90°',
        restrictions:
          'Exige recorte técnico no piso para caixa da mola hidráulica (verificar tubulações sob o contrapiso) e folgas técnicas de giro bidirecional.',
      },
      {
        id: 'por-06-12',
        code: '06.12',
        simVariant: 'articulada-camarao',
        categories: ['giro'],
        kicker: '06.12 · Articulada / Camarão / Sanfonada (2 a 8+ folhas)',
        title: 'Articulada / Camarão / Sanfonada (de 2 até 6 ou 8+ folhas)',
        technicalDescription:
          'Folhas ligadas em zigue-zague que dobram para um lado (unilateral) ou para ambos os lados (bilateral), exigindo recuo lateral compatível ao pacote dobrado.',
        description:
          'Abertura dobrável em sanfona que libera quase toda a largura da área gourmet ou passagem, ajustando a quantidade de folhas ao tamanho do vão.',
        specs: '2 a 6 ou 8+ folhas · Unilateral ou bilateral · Dobra em zigue-zague',
        imageUrl: '/assets/images/modelos/portas/porta_06_12.jpg',
        imageAlt:
          'Porta articulada camarão sanfonada em vidro e alumínio dobrando em zigue-zague para área gourmet.',
        abntRef: 'ABNT NBR 7199, NBR 14698 & NBR 10821',
        glassSpec: 'Vidro temperado ou encaixilhado em esquadrias de alumínio sob medida conforme projeto',
        hardwareSpec: 'Dobradiças articuladas de alta resistência, carros guia superiores e fechos multiponto',
        restrictions:
          'As folhas dobradas ocupam espessura lateral de estacionamento (não atinge 100% literal do vão) e requerem espaço livre perpendicular ao trilho.',
      },
      {
        id: 'por-06-13',
        code: '06.13',
        simVariant: 'osciloparalela',
        categories: ['especiais'],
        kicker: '06.13 · Osciloparalela (1F+1M)',
        title: 'Osciloparalela (1F + 1M)',
        technicalDescription:
          'Um comando na maçaneta inclina o topo da folha para ventilação segura; outro afasta a folha para correr paralelamente sobre o painel fixo com vedação multiponto.',
        description:
          'Une alta vedação térmica e acústica de porta de giro com a praticidade de correr paralela sem invadir totalmente a sala.',
        specs: '1F + 1M · Ventilação tombante + correr paralelo · Vedação multiponto',
        imageUrl: '/assets/images/modelos/portas/porta_06_13.jpg',
        imageAlt:
          'Porta osciloparalela (1F + 1M) com inclinação superior para ventilação e deslizamento paralelo vedado.',
        abntRef: 'ABNT NBR 10821 & NBR 7199',
        glassSpec: 'Vidro laminado, temperado ou duplo insulado em esquadrias de alumínio sob medida conforme projeto',
        hardwareSpec: 'Kit osciloparalelo multiponto com guarnições EPDM perimetrais e maçaneta de comando duplo',
        restrictions:
          'Melhora expressivamente a atenuação térmica e sonora conforme vidro e vedação, sem prometer isolamento acústico absoluto (100%); exige espaço frontal mínimo para projeção paralela.',
      },
      {
        id: 'por-06-14',
        code: '06.14',
        simVariant: 'acm-persiana',
        categories: ['especiais'],
        kicker: '06.14 · Porta em ACM com Visor / Persiana Integrada',
        title: 'Porta em ACM com Visor de Vidro e Porta com Persiana Integrada',
        technicalDescription:
          'Folha pivotante ou de giro revestida em ACM resistente à abrasão do toque diário (com ou sem visor de vidro), ou porta em esquadria de alumínio com persiana embutida no caixilho.',
        description:
          'Privacidade e visual contemporâneo na entrada social: escolha entre porta imponente em ACM com visor ou controle de luminosidade com persiana integrada.',
        specs: 'ACM com visor de vidro · Esquadria com persiana integrada',
        imageUrl: '/assets/images/modelos/portas/porta_06_14.jpg',
        imageAlt:
          'Porta em ACM com visor de vidro e porta em esquadria de alumínio com persiana integrada.',
        abntRef: 'ABNT NBR 10821 & NBR 7199',
        glassSpec: 'Visor em vidro temperado/laminado ou esquadrias de alumínio sob medida com persiana integrada',
        hardwareSpec: 'Estrutura interna reforçada, fechadura multiponto ou eletrônica preparada, puxador inox e recolhedor manual ou motorizado na persiana',
        restrictions:
          'No modelo com persiana integrada motorizada, prever ponto elétrico próximo ao vão antes da instalação final.',
      },
      {
        id: 'por-06-15',
        code: '06.15',
        simVariant: 'automatica-deslizante',
        categories: ['especiais'],
        kicker: '06.15 · Portas Automáticas Deslizantes e Giratórias',
        title: 'Portas Automáticas Deslizantes e Giratórias (1M, 2M, telescópica, curva ou 3–4 asas)',
        technicalDescription:
          'Acionamento motorizado com sensores de presença, controle de acesso e dispositivos de segurança antiesmagamento para alto tráfego.',
        description:
          'Conforto, acessibilidade e controle de climatização para lojas, clínicas e recepções comerciais em Umuarama e região.',
        specs: '1M, 2M, telescópica, curva ou 3–4 asas · Sensores & antiesmagamento',
        imageUrl: '/assets/images/modelos/portas/porta_06_15.jpg',
        imageAlt:
          'Portas automáticas deslizantes e giratórias com sensores de presença para recepções e lojas.',
        abntRef: 'ABNT NBR 7199, NBR 14698 & normas de acessibilidade / segurança de automação',
        glassSpec: 'Vidro temperado 10 mm ou laminado de segurança para alto tráfego comercial',
        hardwareSpec: 'Operador automatizado com sensores de radar/presença, fotocélula antiesmagamento, nobreak opcional e seletor de funções',
        restrictions:
          'Requer alimentação elétrica estabilizada no cabeçote superior e manutenção preventiva periódica de sensores e correia conforme intensidade de fluxo.',
      },
    ],
    mostWantedSubtitle: 'As portas de vidro mais instaladas em residências e comércios de Umuarama.',
    mostWanted: [
      {
        id: 'mw-por-1',
        simVariant: 'correr-4folhas',
        tag: 'Integração Residencial',
        title: '06.03 · Correr 4 Folhas Abertura Central (2F+2M)',
        description:
          'Duas folhas fixas laterais e duas móveis centrais com abertura simétrica para sala e varanda gourmet.',
        footerMeta: 'Mais Procurada',
      },
      {
        id: 'mw-por-2',
        simVariant: 'roll-door-porta',
        tag: 'Piso Contínuo',
        title: '06.07 · Correr com Roldana Aparente (Roll Door)',
        description:
          'Rodízios aparentes em aço inox sem trilho atravessando o piso, unindo design e praticidade.',
        footerMeta: 'Design Clean',
      },
      {
        id: 'mw-por-3',
        simVariant: 'pivotante',
        tag: 'Entradas Nobres',
        title: '06.10 · Porta Pivotante com Puxador Inox',
        description:
          'Presença arquitetônica para entradas principais com giro equilibrado e ferragens de precisão.',
        footerMeta: 'Alto Padrão',
      },
    ],
    actionBannerEyebrow: 'Triagem Técnica de Portas',
    actionBannerTitle: 'Vamos transformar seu espaço com portas de vidro?',
    actionBannerDesc:
      'Projetos sob medida com a qualidade e confiança da Vidraçaria Liderança em Umuarama e região.',
    actionBannerCta: 'Conversar sobre meu projeto',
    simulatorFamily: 'porta',
    defaultVariant: 'correr-4folhas',
    dimensionMode: 'width-height',
    dimensionLabels: {
      primary: 'Largura Total do Vão (m)',
      secondary: 'Altura Total do Vão (m)',
      primaryDefault: '2.80',
      secondaryDefault: '2.20',
    },
    finishOptions: [
      { id: 'incolor', label: 'Incolor 10mm', swatch: '#D8F1F8' },
      { id: 'fume', label: 'Fumê', swatch: '#4B5563' },
      { id: 'verde', label: 'Verde', swatch: '#86BFA8' },
      { id: 'jateado', label: 'Jateado / Fosco', swatch: '#E2E8F0' },
    ],
    secondaryOptions: [
      { id: 'preto', label: 'Esquadria / Ferragem Preto Fosco' },
      { id: 'inox', label: 'Aço Inox 304 Escovado' },
      { id: 'branco', label: 'Alumínio Branco' },
    ],
    secondaryOptionLabel: 'Acabamento das Ferragens e Perfis',
    botTitle: 'Simulador de Portas de Vidro & Triagem Técnica',
    botSubtitle:
      'Selecione um dos 15 sistemas de abertura, simule o vão e envie sua triagem para medição técnica in loco.',
  },

  'janelas-e-troca-de-vidro': {
    slug: 'janelas-e-troca-de-vidro',
    indexNumber: '07',
    shortName: 'Janelas e Troca de Vidro',
    eyebrow: 'Ventilação & Reposição Ágil · Vidraçaria Liderança',
    heroTitle: 'Janelas de Vidro Sob Medida e Troca Rápida de Vidros',
    heroLead:
      'Janelas de correr (2 e 4 folhas), maxim-ar, basculante, panorâmicas e opções acústicas ou de controle solar, além de substituição ágil de vidros quebrados em Umuarama e região.',
    heroCtaLabel: 'Simular Janela ou Troca',
    heroTrustTitle: 'Vedação Contra Chuva e Vento do Noroeste PR',
    heroTrustSubtitle: 'Atendimento para obras novas e reposição na estrutura existente',
    kpis: [
      { value: '2 e 4 Folhas', label: 'Janelas Blindex 8mm & Esquadrias', accent: true },
      { value: 'Maxim-Ar 90°', label: 'Ventilação Mesmo em Dias de Chuva' },
      { value: 'Troca Rápida', label: 'Reposição de Vidro Quebrado Sob Medida', accent: true },
      { value: 'Controle Solar', label: 'Menos Calor em Quartos e Salas' },
    ],
    safetyBadge: 'Conforto Térmico, Vedação & Reposição · Padrão VL',
    safetyRightLabel: 'Obras Novas & Reparos',
    safetyTitle: 'Ventilação Inteligente Sem Entrar Chuva nem Barulho',
    safetyIntro:
      'Cada ambiente pede um movimento diferente de abertura — do maxim-ar que não atrapalha cortinas até janelas de correr amplas de 4 folhas. Compare os sistemas ao lado:',
    hardwareCarouselTitle: 'Sistemas de Abertura de Janelas',
    hardwareSlides: [
      {
        id: 'jan-correr',
        code: '01 · CORRER 2 OU 4 FOLHAS',
        title: 'Trilho Duplo com Fecho Bate-Fecha',
        badge: 'Mais Pedido',
        subtitle:
          'Deslize suave sobre roldanas duplas em alumínio anodizado ou pintado, com trilho inferior drenado para escoar água da chuva.',
        highlights: [
          'Vidro temperado 8mm incolor, verde ou fumê',
          'Fácil limpeza e excelente entrada de luz',
          'Trava automática segura ao fechar',
        ],
        visualKey: 'track',
      },
      {
        id: 'jan-maximar',
        code: '02 · BRAÇO MAXIM-AR INOX',
        title: 'Projeção Externa Até 90°',
        badge: 'Banheiros, Cozinhas e Fachadas',
        subtitle:
          'A folha projeta inteira para fora sobre braços articulados de aço inox, liberando o espaço interno para cortinas, persianas e bancadas.',
        highlights: [
          'Permite ventilar mesmo com garoa leve',
          'Borrachas perimetrais de vedação hermética',
          'Alavanca de fechamento por compressão',
        ],
        visualKey: 'inox',
      },
      {
        id: 'jan-acustica',
        code: '03 · VEDAÇÃO & TROCA',
        title: 'Substituição de Folhas & Controle Solar',
        badge: 'Reposição Precisa',
        subtitle:
          'Medimos a folha danificada mantendo exatamente o tom e a espessura das demais, ou fazemos upgrade para vidro laminado acústico/solar.',
        highlights: [
          'Reposição limpa sem trocar a janela inteira',
          'Opções de vidro laminado antirruído',
          'Atendimento em residências e comércios',
        ],
        visualKey: 'seal',
      },
    ],
    anatomyTabs: [
      {
        id: 'jan-dreno',
        index: '01',
        label: 'Drenagem Pluvial',
        headline: 'Trilhos com furos de escoamento',
        detail:
          'Perfis inferiores com câmaras de drenagem e vedação em silicone neutro evitam empoçamento e infiltrações na parede interna.',
        metric: 'Zero Infiltração',
        cutawayType: 'seal',
      },
      {
        id: 'jan-acustico',
        index: '02',
        label: 'Vidro Acústico / Solar',
        headline: 'Quartos mais silenciosos e frescos',
        detail:
          'Para quartos voltados a ruas movimentadas ou sol da tarde, o vidro laminado acústico ou de controle solar eleva muito o bem-estar.',
        metric: 'Conforto no Sono',
        cutawayType: 'acoustic',
      },
      {
        id: 'jan-reposicao',
        index: '03',
        label: 'Troca Sob Medida',
        headline: 'Quebrou um vidro? Medimos no local',
        detail:
          'Conferimos folgas, recortes de fechadura e tonalidade original para repor apenas a folha danificada com rapidez.',
        metric: 'Reposição Exata',
        cutawayType: 'tempered',
      },
    ],
    catalogEyebrow: 'Modelos de Janelas & Reposição',
    catalogTitle: 'Escolha o Tipo de Abertura para Cada Ambiente',
    catalogSubtitle:
      'Veja a animação do movimento maxim-ar, basculante ou de correr clicando em "Ver Planta & 3D" em cada card.',
    filters: [
      { id: 'todos', label: 'Todos os Modelos (4)' },
      { id: 'novas', label: 'Janelas Sob Medida' },
      { id: 'troca', label: 'Acústica & Troca' },
    ],
    models: [
      {
        id: 'jan-correr-4f',
        simVariant: 'correr-4f',
        categories: ['novas'],
        kicker: 'Clássico · Salas e Quartos',
        title: 'Janela Blindex de Correr (2 e 4 Folhas)',
        description:
          'Vidro temperado 8mm sobre trilhos de alumínio com excelente vedação, trava segura e ótimo aproveitamento da iluminação natural.',
        specs: 'Temperado 8mm · 2 ou 4 Folhas · Drenagem Integrada',
      },
      {
        id: 'jan-maxim-ar',
        simVariant: 'maxim-ar',
        categories: ['novas'],
        kicker: 'Projeção Externa · Sem Invadir Cortina',
        title: 'Janela Maxim-Ar Sob Medida',
        description:
          'Abre projetando a folha para fora, ideal para banheiros, cozinhas, lavanderias e fachadas modernas de alto padrão.',
        specs: 'Braços Inox · Vedação por Compressão · Até 90°',
      },
      {
        id: 'jan-basculante',
        simVariant: 'basculante',
        categories: ['novas'],
        kicker: 'Ventilação Alta & Compacta',
        title: 'Janela Basculante / Pivotante',
        description:
          'Acionamento leve por corrente ou alavanca lateral, prática para vãos altos em áreas de serviço e banheiros.',
        specs: 'Temperado 8mm · Acionamento Leve · Sob Medida',
      },
      {
        id: 'jan-troca-vidro',
        simVariant: 'troca-acustica',
        categories: ['troca'],
        kicker: 'Atendimento Ágil · Residencial e Comercial',
        title: 'Troca de Vidro Quebrado / Upgrade Acústico',
        description:
          'Substituição precisa de vidros trincados em janelas existentes ou atualização para vidro laminado acústico e de controle solar.',
        specs: 'Medição no Local · Mesma Tonalidade · Limpeza Inclusa',
      },
    ],
    mostWantedSubtitle: 'Os modelos de janelas e serviços de reposição mais solicitados em Umuarama.',
    mostWanted: [
      {
        id: 'mw-jan-1',
        simVariant: 'correr-4f',
        tag: 'Mais Pedida',
        title: 'Janela Blindex 4 Folhas 8mm Preto',
        description:
          'Visual moderno em alumínio preto fosco com vidro incolor, verde ou fumê para salas e quartos.',
        footerMeta: 'Melhor Custo-Benefício',
      },
      {
        id: 'mw-jan-2',
        simVariant: 'maxim-ar',
        tag: 'Banheiros & Cozinhas',
        title: 'Janela Maxim-Ar com Braço Inox',
        description:
          'Permite ventilação constante protegendo contra respingos de chuva com excelente estanqueidade.',
        footerMeta: 'Vedação Superior',
      },
      {
        id: 'mw-jan-3',
        simVariant: 'troca-acustica',
        tag: 'Solução Rápida',
        title: 'Troca de Folha Quebrada na Medida',
        description:
          'Equipe própria vai ao imóvel medir, remover estilhaços e reinstalar o vidro novo alinhado.',
        footerMeta: 'Atendimento Umuarama',
      },
    ],
    actionBannerEyebrow: 'Triagem Técnica de Janelas',
    actionBannerTitle: 'Precisa de janelas novas ou trocar um vidro quebrado?',
    actionBannerDesc:
      'Simule o tipo de abertura abaixo, informe a medida aproximada do vão e gere seu protocolo VL- na hora.',
    actionBannerCta: 'Abrir Simulador de Janelas',
    simulatorFamily: 'janela',
    defaultVariant: 'maxim-ar',
    dimensionMode: 'width-height',
    dimensionLabels: {
      primary: 'Largura da Janela (m)',
      secondary: 'Altura da Janela (m)',
      primaryDefault: '1.50',
      secondaryDefault: '1.20',
    },
    finishOptions: [
      { id: 'incolor', label: 'Incolor 8mm', swatch: '#D8F1F8' },
      { id: 'fume', label: 'Fumê', swatch: '#4B5563' },
      { id: 'verde', label: 'Verde', swatch: '#86BFA8' },
      { id: 'mini-boreal', label: 'Mini Boreal / Fosco', swatch: '#E2E8F0' },
    ],
    secondaryOptions: [
      { id: 'preto', label: 'Alumínio Preto Fosco' },
      { id: 'branco', label: 'Alumínio Branco' },
      { id: 'bronze', label: 'Bronze / Natural' },
    ],
    secondaryOptionLabel: 'Cor da Esquadria',
    botTitle: 'Simulador de Janelas & Triagem Técnica',
    botSubtitle:
      'Teste a abertura maxim-ar, de correr ou basculante no diagrama abaixo e gere seu protocolo VL- interno.',
  },

  'esquadrias-de-aluminio': {
    slug: 'esquadrias-de-aluminio',
    indexNumber: '08',
    shortName: 'Esquadrias de Alumínio',
    eyebrow: 'Obra Completa · Vidraçaria Liderança',
    heroTitle: 'Esquadrias de Alumínio Sob Medida Conforme Projeto',
    heroLead:
      'Fabricação própria em Umuarama para residências e obras comerciais: esquadrias de alumínio sob medida conforme projeto para grandes vãos (32–42mm) e dormitórios (25mm), persianas integradas blackout e painéis ripados em alumínio amadeirado ou preto fosco.',
    heroCtaLabel: 'Simular Esquadrias da Obra',
    heroTrustTitle: 'Oficina Própria em Umuarama · Barra 6m Sob Medida',
    heroTrustSubtitle: 'Corte preciso, vedação superior e pintura eletrostática durável',
    kpis: [
      { value: 'Sob Medida', label: 'Perfis Dimensionados para Cada Vão', accent: true },
      { value: 'Persiana Blackout', label: 'Escurecimento 100% em Dormitórios' },
      { value: 'Ripado Alumínio', label: 'Efeito Madeira Sem Empenar nem Verniz', accent: true },
      { value: 'Oficina Própria', label: 'Montagem e Calibração em Umuarama' },
    ],
    safetyBadge: 'Esquadrias de Alto Desempenho · Padrão VL',
    safetyRightLabel: 'Estanqueidade & Acústica',
    safetyTitle: 'O Perfil Certo para Cada Vão da Sua Construção',
    safetyIntro:
      'Combinar esquadrias de alumínio sob medida conforme projeto — perfis estruturais 32–42mm nos grandes vãos da sala/gourmet e perfis 25mm nos quartos — mantém o mesmo visual na casa inteira com o melhor equilíbrio estrutural e de investimento:',
    hardwareCarouselTitle: 'Comparativo dos Perfis de Alumínio',
    hardwareSlides: [
      {
        id: 'esq-gold',
        code: '01 · PERFIS ESTRUTURAIS 32–42MM',
        title: 'Esquadrias Sob Medida para Grandes Vãos',
        badge: 'Alto Padrão',
        subtitle:
          'Estrutura de 32mm a 42mm com roldanas de alta carga que suportam folhas altas de sala e varanda gourmet com excelente vedação acústica.',
        highlights: [
          'Suporta folhas largas e pé-direito alto sem fletir',
          'Fechos embutidos tipo concha de alto acabamento',
          'Opções em preto fosco, bronze, branco ou amadeirado',
        ],
        visualKey: 'structural',
      },
      {
        id: 'esq-suprema',
        code: '02 · PERFIL RESIDENCIAL 25MM',
        title: 'Versatilidade e Ótima Vedação',
        badge: 'Melhor Equilíbrio',
        subtitle:
          'Perfil de 25mm consagrado para quartos, janelas, portas balcão e escritórios, com escovas duplas e escoamento de chuva eficiente.',
        highlights: [
          'Ótimo desempenho contra vento e chuva',
          'Compatível com tela mosquiteira e persiana integrada',
          'Mesma pintura eletrostática de toda a residência',
        ],
        visualKey: 'track',
      },
      {
        id: 'esq-persiana',
        code: '03 · PERSIANA INTEGRADA & RIPADO',
        title: 'Blackout Integrado + Ripado Amadeirado',
        badge: 'Conforto & Fachada',
        subtitle:
          'Palhetas de alumínio com isolamento térmico recolhíveis na caixa superior e ripados externos que entregam beleza de madeira sem manutenção.',
        highlights: [
          'Bloqueio total da luz solar nos dormitórios',
          'Ripados que não descascam no sol forte do PR',
          'Acionamento manual (fita) ou controle remoto na persiana',
        ],
        visualKey: 'seal',
      },
    ],
    anatomyTabs: [
      {
        id: 'esq-pintura',
        index: '01',
        label: 'Pintura Eletrostática',
        headline: 'Acabamento que não desbota nem descasca',
        detail:
          'Pintura a pó curada em estufa e opções sublimadas efeito madeira que resistem ao sol intenso e chuva sem jamais precisar de verniz.',
        metric: 'Zero Manutenção',
        cutawayType: 'acm-core',
      },
      {
        id: 'esq-vedacao',
        index: '02',
        label: 'Vedação Perimetral',
        headline: 'Conforto térmico e redução de ruído',
        detail:
          'Guarnições em EPDM e escovas com barreira central bloqueiam rajadas de vento e otimizam o uso de ar-condicionado.',
        metric: 'EPDM + Escova Dupla',
        cutawayType: 'acoustic',
      },
      {
        id: 'esq-corte',
        index: '03',
        label: 'Montagem na Oficina',
        headline: 'Esquadro perfeito conferido antes da obra',
        detail:
          'Cortamos barras de 6m em nossa oficina em Umuarama com conferência de prumo e nível no local antes da instalação.',
        metric: 'Produção Local VL',
        cutawayType: 'anchor',
      },
    ],
    catalogEyebrow: 'Linhas de Esquadrias',
    catalogTitle: 'Sistemas em Alumínio para Toda a Residência ou Obra',
    catalogSubtitle:
      'Compare os perfis sob medida (25mm, estrutural 32–42mm), Persiana Integrada e Ripados no diagrama técnico abaixo.',
    filters: [
      { id: 'todos', label: 'Todas as Opções (4)' },
      { id: 'perfis', label: 'Perfis 25mm, 32–42mm & Minimalista' },
      { id: 'especiais', label: 'Persiana & Ripados' },
    ],
    models: [
      {
        id: 'esq-mod-gold',
        simVariant: 'linha-gold',
        categories: ['perfis'],
        kicker: 'Grandes Vãos · Sala e Gourmet',
        title: 'Esquadrias Estruturais (Perfis 32–42mm)',
        description:
          'Perfis robustos para portas amplas de correr de 2 a 6 folhas, suportando vidros espessos com deslize leve e vedação de alto padrão.',
        specs: 'Perfis 32–42mm · Roldana Pesada · Grandes Vãos',
      },
      {
        id: 'esq-mod-suprema',
        simVariant: 'linha-suprema',
        categories: ['perfis'],
        kicker: 'Residencial Completo · Versátil',
        title: 'Esquadrias Residenciais (Perfil 25mm)',
        description:
          'Solução completa para janelas de correr, maxim-ar e portas balcão com excelente vedação contra chuva e poeira.',
        specs: 'Perfil 25mm · Escovas Duplas · Melhor Custo-Benefício',
      },
      {
        id: 'esq-mod-persiana',
        simVariant: 'persiana-integrada',
        categories: ['especiais'],
        kicker: 'Dormitórios & Suítes · 100% Blackout',
        title: 'Janela / Porta com Persiana Integrada',
        description:
          'Escurece completamente o quarto na hora de dormir e melhora o isolamento térmico nos dias quentes de Umuarama.',
        specs: 'Palhetas Termoacústicas · Caixa Integrada · Blackout Total',
      },
      {
        id: 'esq-mod-ripado',
        simVariant: 'ripado-aluminio',
        categories: ['especiais'],
        kicker: 'Fachadas & Portões · Efeito Madeira',
        title: 'Ripados e Brises de Alumínio',
        description:
          'Painéis arquitetônicos em alumínio preto ou amadeirado que compõem fachadas modernas com durabilidade permanente.',
        specs: 'Amadeirado ou Preto · Não Empena · Zero Verniz',
      },
    ],
    mostWantedSubtitle: 'Os pacotes de esquadrias mais executados em construções novas de Umuarama.',
    mostWanted: [
      {
        id: 'mw-esq-1',
        simVariant: 'linha-gold',
        tag: 'Obras Alto Padrão',
        title: 'Combo Sob Medida: 32–42mm na Sala + 25mm nos Quartos',
        description:
          'Firmeza máxima nas portas grandes da área gourmet com economia inteligente nos demais ambientes.',
        footerMeta: 'Projeto Completo',
      },
      {
        id: 'mw-esq-2',
        simVariant: 'persiana-integrada',
        tag: 'Conforto nas Suítes',
        title: 'Porta Balcão c/ Persiana Integrada Preta',
        description:
          'Escurecimento total e proteção térmica em um conjunto único pronto para a suíte.',
        footerMeta: 'Blackout 100%',
      },
      {
        id: 'mw-esq-3',
        simVariant: 'ripado-aluminio',
        tag: 'Destaque na Fachada',
        title: 'Painel Ripado Amadeirado + Esquadria Preta',
        description:
          'Visual acolhedor de madeira natural com a resistência definitiva do alumínio.',
        footerMeta: 'Zero Manutenção',
      },
    ],
    actionBannerEyebrow: 'Orçamento de Obra & Esquadrias',
    actionBannerTitle: 'Está construindo ou reformando em Umuarama e região?',
    actionBannerDesc:
      'Simule a linha de esquadria abaixo e envie os dados iniciais pelo nosso Bot de Triagem para receber o protocolo VL- e agendar conferência da planta.',
    actionBannerCta: 'Simular Esquadrias',
    simulatorFamily: 'esquadria',
    defaultVariant: 'linha-gold',
    dimensionMode: 'width-height',
    dimensionLabels: {
      primary: 'Largura do Vão Principal (m)',
      secondary: 'Altura do Vão Principal (m)',
      primaryDefault: '4.00',
      secondaryDefault: '2.40',
    },
    finishOptions: [
      { id: 'preto', label: 'Preto Fosco', swatch: '#18191B' },
      { id: 'amadeirado', label: 'Amadeirado', swatch: '#8C5835' },
      { id: 'branco', label: 'Branco', swatch: '#F8FAFC' },
      { id: 'bronze', label: 'Bronze / Corten', swatch: '#5C4033' },
    ],
    secondaryOptions: [
      { id: 'gold', label: 'Estrutural 32–42mm' },
      { id: 'suprema', label: 'Residencial 25mm' },
      { id: 'combo', label: 'Combo Obra Completa' },
    ],
    secondaryOptionLabel: 'Linha Estrutural',
    botTitle: 'Simulador de Esquadrias & Triagem de Obra',
    botSubtitle:
      'Visualize o perfil, cor do alumínio e acionamento de persiana integrada antes de gerar seu protocolo VL-.',
  },

  'cobertura-de-vidro': {
    slug: 'cobertura-de-vidro',
    indexNumber: '09',
    shortName: 'Cobertura de Vidro',
    eyebrow: 'Pergolados & Proteção Solar · Vidraçaria Liderança',
    heroTitle: 'Cobertura de Vidro Laminado com Controle Solar para Pergolados',
    heroLead:
      'Proteja sua área gourmet, pergolado de madeira ou corredor lateral contra a chuva sem escurecer a casa — sempre com vidro laminado de segurança, controle de calor solar e vedação sem goteiras.',
    heroCtaLabel: 'Simular Cobertura de Vidro',
    heroTrustTitle: 'Conforto Térmico Pensado para o Sol de Umuarama',
    heroTrustSubtitle: 'Vidro laminado de segurança com bloqueio de até 99% dos raios UV',
    kpis: [
      { value: '100% Laminado', label: 'Segurança Contra Granizo e Impactos', accent: true },
      { value: 'Até 99% UV', label: 'Filtro Solar que Reduz o Calor Embaixo' },
      { value: 'Fixa ou Retrátil', label: 'Opção de Abertura para Ventilação', accent: true },
      { value: 'Caimento ≥ 5%', label: 'Vedação Técnica + Rufos Sem Goteiras' },
    ],
    safetyBadge: 'Segurança em Coberturas & Pergolados · Padrão VL',
    safetyRightLabel: 'Vidro Laminado Obrigatório',
    safetyTitle: 'Luz Natural Sem Efeito Estufa e Sem Infiltrações',
    safetyIntro:
      'No clima quente do Noroeste do Paraná, escolher o vidro certo faz toda a diferença. Especificamos vidro laminado de controle solar com inclinação correta, borrachas EPDM e rufos de alumínio sob medida:',
    hardwareCarouselTitle: 'Sistemas Construtivos de Cobertura',
    hardwareSlides: [
      {
        id: 'cob-pergolado',
        code: '01 · SOBRE PERGOLADO EXISTENTE',
        title: 'Fixação em Madeira, Ferro ou Alumínio',
        badge: 'Mais Pedido',
        subtitle:
          'Instalamos perfis de apoio com gaxetas EPDM e tampa de alumínio diretamente sobre o seu pergolado pronto, com total estanqueidade.',
        highlights: [
          'Aproveita sua estrutura de madeira cumaru ou aço',
          'Rufo de parede sob medida contra infiltração',
          'Silicone estrutural neutro resistente ao sol',
        ],
        visualKey: 'structural',
      },
      {
        id: 'cob-retratil',
        code: '02 · SISTEMA RETRÁTIL',
        title: 'Módulos Deslizantes para Ventilação',
        badge: 'Ventilação Natural',
        subtitle:
          'Painéis móveis que se sobrepõem nos trilhos permitindo abrir parte do teto nos dias frescos e fechar rapidamente quando chove.',
        highlights: [
          'Dissipa o ar quente acumulado sob a cobertura',
          'Ideal para jardins de inverno e espaços gourmet',
          'Calha frontal integrada em alumínio',
        ],
        visualKey: 'track',
      },
      {
        id: 'cob-calha',
        code: '03 · CALHAS & VEDAÇÃO UV',
        title: 'Escoamento Pluvial & Silicone Estrutural',
        badge: 'Zero Goteiras',
        subtitle:
          'Caimento mínimo planejado de 5% direcionando a água das chuvas fortes para calhas integradas com vedação elástica de longa vida.',
        highlights: [
          'Evita retorno de água em chuvas de vento',
          'Acabamento limpo visto de baixo do pergolado',
          'Fácil lavagem periódica',
        ],
        visualKey: 'seal',
      },
    ],
    anatomyTabs: [
      {
        id: 'cob-lam',
        index: '01',
        label: 'Laminado 8/10mm',
        headline: 'Proteção real acima da cabeça',
        detail:
          'Jamais usamos vidro comum ou temperado simples sem laminação em teto: o laminado mantém a placa íntegra mesmo em chuvas de granizo.',
        metric: 'Segurança Estrutural',
        cutawayType: 'laminated',
      },
      {
        id: 'cob-solar',
        index: '02',
        label: 'Controle Solar',
        headline: 'Bloqueio do calor sem escurecer',
        detail:
          'Vidros refletivos champanhe, prata ou neutros seletivos reduzem drasticamente a sensação térmica sob o pergolado no verão de Umuarama.',
        metric: 'Conforto Térmico',
        cutawayType: 'solar',
      },
      {
        id: 'cob-vedacao',
        index: '03',
        label: 'Inclinação & Rufo',
        headline: 'Drenagem sem poças nem goteiras',
        detail:
          'União entre chapas com perfil tampa + gaxeta EPDM + silicone neutro UV asseguram estanqueidade mesmo após anos de dilatação.',
        metric: 'Caimento ≥ 5%',
        cutawayType: 'seal',
      },
    ],
    catalogEyebrow: 'Modelos de Cobertura',
    catalogTitle: 'Soluções para Pergolados, Corredores e Áreas Gourmet',
    catalogSubtitle:
      'Use o simulador interativo para comparar a cobertura fixa, o módulo retrátil aberto e a proteção solar.',
    filters: [
      { id: 'todos', label: 'Todos os Modelos (4)' },
      { id: 'fixa', label: 'Fixas & Pergolados' },
      { id: 'retratil', label: 'Retrátil & Solar' },
    ],
    models: [
      {
        id: 'cob-mod-pergolado',
        simVariant: 'pergolado-fixo',
        categories: ['fixa'],
        kicker: 'Sobre Madeira, Alumínio ou Ferro',
        title: 'Cobertura Fixa para Pergolado',
        description:
          'Instalação de vidros laminados sobre estrutura existente ou nova em alumínio, protegendo móveis externos da chuva.',
        specs: 'Laminado 8/10mm · Gaxeta EPDM · Rufo Sob Medida',
      },
      {
        id: 'cob-mod-retratil',
        simVariant: 'retratil-aberto',
        categories: ['retratil'],
        kicker: 'Abre para Ventilar · Fecha na Chuva',
        title: 'Cobertura de Vidro Retrátil',
        description:
          'Painéis deslizantes sobre trilhos que liberam circulação de ar quente nos dias de calor e fecham o ambiente com facilidade.',
        specs: 'Abertura Deslizante · Calha Integrada · Laminado',
      },
      {
        id: 'cob-mod-solar',
        simVariant: 'controle-solar',
        categories: ['fixa', 'retratil'],
        kicker: 'Clima Quente do Noroeste PR',
        title: 'Cobertura com Vidro de Controle Solar',
        description:
          'Camada seletiva que reflete o calor infravermelho e filtra 99% dos raios UV mantendo o ambiente agradável e luminoso.',
        specs: 'Refletivo Champanhe / Prata / Neutro · UV 99%',
      },
      {
        id: 'cob-mod-corredor',
        simVariant: 'corredor-entrada',
        categories: ['fixa'],
        kicker: 'Corredores Laterais & Garagens',
        title: 'Cobertura Estruturada em Alumínio',
        description:
          'Estrutura própria leve em alumínio preto ou branco com vidro laminado para cobrir corredores, entradas sociais e garagens.',
        specs: 'Estrutura Própria · Zero Ferrugem · Calha Oculta',
      },
    ],
    mostWantedSubtitle: 'As coberturas de vidro mais instaladas em residências e jardins de Umuarama.',
    mostWanted: [
      {
        id: 'mw-cob-1',
        simVariant: 'controle-solar',
        tag: 'Campeã no Verão PR',
        title: 'Pergolado + Laminado Controle Solar',
        description:
          'Reduz o calor sob o deck e protege sofás e madeira externa contra chuva e desbotamento solar.',
        footerMeta: 'Conforto Térmico',
      },
      {
        id: 'mw-cob-2',
        simVariant: 'retratil-aberto',
        tag: 'Área Gourmet',
        title: 'Cobertura Retrátil em Estrutura Preta',
        description:
          'Permite abrir o teto para dissipar calor e fumaça da churrasqueira e fechar ao sinal de chuva.',
        footerMeta: 'Ventilação Ativa',
      },
      {
        id: 'mw-cob-3',
        simVariant: 'corredor-entrada',
        tag: 'Praticidade Diária',
        title: 'Cobertura de Corredor / Entrada Social',
        description:
          'Protege o acesso sem tirar a iluminação natural das janelas laterais da residência.',
        footerMeta: 'Obra Limpa',
      },
    ],
    actionBannerEyebrow: 'Triagem Técnica de Coberturas',
    actionBannerTitle: 'Quer cobrir seu pergolado ou área externa sem passar calor?',
    actionBannerDesc:
      'Teste a abertura retrátil e o filtro solar no simulador abaixo e gere seu protocolo VL- com a metragem aproximada.',
    actionBannerCta: 'Simular Cobertura Agora',
    simulatorFamily: 'cobertura',
    defaultVariant: 'pergolado-fixo',
    dimensionMode: 'width-height',
    dimensionLabels: {
      primary: 'Largura da Cobertura (m)',
      secondary: 'Projeção / Comprimento (m)',
      primaryDefault: '4.00',
      secondaryDefault: '3.00',
    },
    finishOptions: [
      { id: 'controle-solar', label: 'Controle Solar Champanhe', swatch: '#B8A890' },
      { id: 'fume', label: 'Laminado Fumê', swatch: '#4B5563' },
      { id: 'verde', label: 'Laminado Verde', swatch: '#86BFA8' },
      { id: 'incolor', label: 'Laminado Incolor UV', swatch: '#D8F1F8' },
    ],
    secondaryOptions: [
      { id: 'estrutura-existente', label: 'Já tenho o pergolado pronto' },
      { id: 'estrutura-aluminio', label: 'Incluir estrutura de alumínio' },
      { id: 'retratil', label: 'Sistema Retrátil Móvel' },
    ],
    secondaryOptionLabel: 'Tipo de Estrutura',
    botTitle: 'Simulador de Cobertura de Vidro & Triagem Técnica',
    botSubtitle:
      'Observe o caimento pluvial, o filtro solar e o deslizamento retrátil antes de gerar seu protocolo VL-.',
  },

  'divisorias-de-vidro': {
    slug: 'divisorias-de-vidro',
    indexNumber: '10',
    shortName: 'Divisórias de Vidro',
    eyebrow: 'Corporativo & Residencial · Vidraçaria Liderança',
    heroTitle: 'Divisórias de Vidro Piso-Teto, Acústicas e Estilo Industrial',
    heroLead:
      'Organize clínicas, escritórios, salas de reunião e ambientes residenciais mantendo a amplitude e a luz natural — com montagem limpa sobre piso pronto em Umuarama e região.',
    heroCtaLabel: 'Simular Divisória de Vidro',
    heroTrustTitle: 'Montagem Limpa Sem Quebrar Porcelanato',
    heroTrustSubtitle: 'Opções acústicas, estilo industrial preto e vidro polarizado inteligente',
    kpis: [
      { value: 'Estilo Industrial', label: 'Perfis Pretos Slim em Alta Tendência', accent: true },
      { value: 'Acústica', label: 'Privacidade Sonora p/ Clínicas e Reuniões' },
      { value: 'Obra Seca', label: 'Instalação Rápida Sobre Piso Acabado', accent: true },
      { value: 'Privacidade', label: 'Jateado, Persiana Interna ou Polarizado' },
    ],
    safetyBadge: 'Divisórias Corporativas & Residenciais · Padrão VL',
    safetyRightLabel: 'Acústica & Design Slim',
    safetyTitle: 'Integração Visual com Privacidade na Medida Certa',
    safetyIntro:
      'Seja para isolar o som de um consultório em Umuarama ou dividir a cozinha da lavanderia com estilo industrial, projetamos cada painel no prumo exato do forro ao piso:',
    hardwareCarouselTitle: 'Sistemas de Divisórias de Vidro',
    hardwareSlides: [
      {
        id: 'div-industrial',
        code: '01 · ESTILO INDUSTRIAL SLIM',
        title: 'Perfis Pretos em Quadros Geométricos',
        badge: 'Tendência Arquitetônica',
        subtitle:
          'Estrutura em alumínio slim preto fosco com requadros alinhados e porta de correr ou giro integrada, ideal para escritórios, clínicas e cozinhas.',
        highlights: [
          'Visual contemporâneo com máxima entrada de luz',
          'Fácil limpeza e pintura eletrostática resistente',
          'Compatível com vidro incolor, canelado ou jateado',
        ],
        visualKey: 'structural',
      },
      {
        id: 'div-acustica',
        code: '02 · PISO-TETO ACÚSTICA',
        title: 'Vidro Laminado Acústico + Vedação Perimetral',
        badge: 'Salas de Reunião & Clínicas',
        subtitle:
          'Sistema piso-teto com vedação em borrachas acústicas e opção de vidro duplo com persiana interna embutida livre de poeira.',
        highlights: [
          'Sigilo nas conversas de consultórios e advocacia',
          'Persiana entre vidros sem precisar lavar',
          'Visual corporativo limpo de alto padrão',
        ],
        visualKey: 'seal',
      },
      {
        id: 'div-polarizada',
        code: '03 · VIDRO INTELIGENTE',
        title: 'Privacidade Instantânea (Transparente ↔ Fosco)',
        badge: 'Tecnologia Sob Comando',
        subtitle:
          'Lâmina especial que alterna de totalmente transparente para branco fosco opaco ao toque de um interruptor quando a sala entra em reunião.',
        highlights: [
          'Dispensa cortinas ou persianas em salas executivas',
          'Transição instantânea de privacidade visual',
          'Acabamento limpo com cabeamento oculto no perfil',
        ],
        visualKey: 'led',
      },
    ],
    anatomyTabs: [
      {
        id: 'div-som',
        index: '01',
        label: 'Bloqueio Acústico',
        headline: 'Conversas protegidas dentro da sala',
        detail:
          'Vidro laminado acústico + veda-porta inferior + borrachas perimetrais atenuam ruídos entre recepção e consultórios.',
        metric: 'Alta Atenuação Sonora',
        cutawayType: 'acoustic',
      },
      {
        id: 'div-piso',
        index: '02',
        label: 'Fixação Limpa',
        headline: 'Zero sujeira de alvenaria',
        detail:
          'Perfis slim instalados sobre piso pronto e forro de gesso, permitindo entrega rápida para escritórios em operação.',
        metric: 'Montagem Seca',
        cutawayType: 'anchor',
      },
      {
        id: 'div-priv',
        index: '03',
        label: 'Opções de Privacidade',
        headline: 'Faixas jateadas, canelado ou polarizado',
        detail:
          'Personalizamos o nível de transparência conforme a rotina do ambiente, do vidro cristal ao jateado parcial ou inteligente.',
        metric: 'Sob Medida',
        cutawayType: 'laminated',
      },
    ],
    catalogEyebrow: 'Modelos de Divisórias',
    catalogTitle: 'Soluções para Escritórios, Clínicas e Residências',
    catalogSubtitle:
      'Teste no simulador a divisória industrial, a acústica e o interruptor do vidro polarizado inteligente.',
    filters: [
      { id: 'todos', label: 'Todos os Modelos (4)' },
      { id: 'corporativo', label: 'Clínicas & Escritórios' },
      { id: 'residencial', label: 'Industrial & Casa' },
    ],
    models: [
      {
        id: 'div-mod-industrial',
        simVariant: 'industrial',
        categories: ['residencial', 'corporativo'],
        kicker: 'Tendência · Cozinha, Home Office e Clínicas',
        title: 'Divisória Estilo Industrial Preta',
        description:
          'Perfis finos em alumínio preto fosco formando quadros simétricos, com porta de correr ou de giro no mesmo alinhamento.',
        specs: 'Perfis Slim Pretos · Vidro 8/10mm · Com ou Sem Porta',
      },
      {
        id: 'div-mod-pisoteto',
        simVariant: 'piso-teto',
        categories: ['corporativo'],
        kicker: 'Corporativo Clean · Junta Seca',
        title: 'Divisória Piso-Teto Minimalista',
        description:
          'Painéis contínuos do piso ao teto sem montantes verticais, trazendo amplitude máxima para recepções e escritórios.',
        specs: 'Temperado 10mm · Perfis Discretos · Máxima Luz',
      },
      {
        id: 'div-mod-acustica',
        simVariant: 'acustica-persiana',
        categories: ['corporativo'],
        kicker: 'Salas de Diretoria & Consultórios',
        title: 'Divisória Acústica c/ Persiana Interna',
        description:
          'Vidro duplo ou laminado acústico com opção de persiana embutida protegida contra poeira para total privacidade.',
        specs: 'Isolamento Sonoro · Persiana Interna Opcional · Sigilo',
      },
      {
        id: 'div-mod-polarizada',
        simVariant: 'polarizada',
        categories: ['corporativo'],
        kicker: 'Transparente ou Fosca no Botão',
        title: 'Divisória Polarizada Inteligente',
        description:
          'Alterna instantaneamente entre vidro transparente e opaco fosco ao acionar o comando elétrico na parede.',
        specs: 'Vidro Inteligente · Privacidade Imediata · Alto Padrão',
      },
    ],
    mostWantedSubtitle: 'As divisórias de vidro mais procuradas por clínicas, escritórios e residências em Umuarama.',
    mostWanted: [
      {
        id: 'mw-div-1',
        simVariant: 'industrial',
        tag: 'Destaque em Design',
        title: 'Divisória Industrial Preta c/ Porta Correr',
        description:
          'Perfeita para integrar cozinha e lavanderia ou criar um escritório elegante sem perder iluminação.',
        footerMeta: 'Tendência Atual',
      },
      {
        id: 'mw-div-2',
        simVariant: 'acustica-persiana',
        tag: 'Clínicas & Advocacia',
        title: 'Divisória Piso-Teto Laminado Acústico',
        description:
          'Garante silêncio e sofisticação em salas de atendimento e reuniões confidenciais.',
        footerMeta: 'Isolamento Sonoro',
      },
      {
        id: 'mw-div-3',
        simVariant: 'polarizada',
        tag: 'Salas Executivas',
        title: 'Sala de Reunião c/ Vidro Polarizado',
        description:
          'Impacto tecnológico imediato: sala aberta para integração ou totalmente fosca durante reuniões.',
        footerMeta: 'Privacidade no Toque',
      },
    ],
    actionBannerEyebrow: 'Triagem Técnica de Divisórias',
    actionBannerTitle: 'Quer dividir seu espaço com leveza e acabamento limpo?',
    actionBannerDesc:
      'Experimente o estilo industrial ou o modo polarizado no simulador abaixo e gere seu protocolo VL- em segundos.',
    actionBannerCta: 'Simular Divisória Agora',
    simulatorFamily: 'divisoria',
    defaultVariant: 'industrial',
    dimensionMode: 'width-height',
    dimensionLabels: {
      primary: 'Largura Total da Divisória (m)',
      secondary: 'Pé-Direito / Altura (m)',
      primaryDefault: '3.40',
      secondaryDefault: '2.70',
    },
    finishOptions: [
      { id: 'incolor', label: 'Incolor', swatch: '#D8F1F8' },
      { id: 'jateado', label: 'Jateado / Faixa Fosca', swatch: '#E2E8F0' },
      { id: 'fume', label: 'Fumê', swatch: '#4B5563' },
      { id: 'polarizado', label: 'Polarizado Inteligente', swatch: '#CBD5E1' },
    ],
    secondaryOptions: [
      { id: 'preto', label: 'Perfil Preto Industrial' },
      { id: 'anodizado', label: 'Alumínio Natural / Prata' },
      { id: 'branco', label: 'Alumínio Branco' },
    ],
    secondaryOptionLabel: 'Acabamento dos Perfis',
    botTitle: 'Simulador de Divisórias & Triagem Técnica',
    botSubtitle:
      'Teste o estilo industrial, a persiana embutida ou o botão do vidro polarizado e gere seu protocolo VL- na tela.',
  },

  'fachadas-de-vidro': {
    slug: 'fachadas-de-vidro',
    indexNumber: '11',
    shortName: 'Fachadas de Vidro',
    eyebrow: 'Arquitetura Comercial & Residencial · Vidraçaria Liderança',
    heroTitle: 'Fachadas em Pele de Vidro (Glazing), Spider Glass e Pé-Direito Duplo',
    heroLead:
      'Valorize clínicas, sedes comerciais e residências de alto padrão em Umuarama com fachadas de vidro laminado de controle solar, brises de alumínio e integração perfeita com Revestimento em ACM.',
    heroCtaLabel: 'Simular Fachada de Vidro',
    heroTrustTitle: 'Conforto Térmico & Economia no Ar-Condicionado',
    heroTrustSubtitle: 'Vidros refletivos e neutros de controle solar + brises e ACM',
    kpis: [
      { value: 'Pele de Vidro', label: 'Sistema Glazing Sem Alumínio Aparente', accent: true },
      { value: 'Controle Solar', label: 'Redução de Calor e Privacidade Diurna' },
      { value: 'Spider Glass', label: 'Fixação Pontual em Aço Inox 304', accent: true },
      { value: 'Vidro + ACM', label: 'Execução Conjunta pela Mesma Equipe' },
    ],
    safetyBadge: 'Engenharia de Fachadas · Padrão VL',
    safetyRightLabel: 'Laminado Solar & Estrutural',
    safetyTitle: 'Presença Arquitetônica com Desempenho Térmico Real',
    safetyIntro:
      'Em avenidas ensolaradas do Noroeste do Paraná, uma fachada de vidro precisa combinar estética imponente com controle solar eficiente para não sobrecarregar o ar-condicionado:',
    hardwareCarouselTitle: 'Sistemas de Fachada Arquitetônica',
    hardwareSlides: [
      {
        id: 'fac-glazing',
        code: '01 · PELE DE VIDRO (GLAZING)',
        title: 'Colagem Estrutural Sem Perfil Externo',
        badge: 'Comercial & Clínicas',
        subtitle:
          'Os quadros de alumínio ficam ocultos atrás dos vidros, formando um plano contínuo espelhado ou neutro com janelas maxim-ar camufladas.',
        highlights: [
          'Estética corporativa de alto valor agregado',
          'Folhas de ventilação invisíveis quando fechadas',
          'Alta estanqueidade contra chuva de vento',
        ],
        visualKey: 'structural',
      },
      {
        id: 'fac-spider',
        code: '02 · SPIDER GLASS INOX',
        title: 'Fixação Pontual por Conectores Inox',
        badge: 'Máxima Transparência',
        subtitle:
          'Aranhas estruturais em aço inox 304 fixam os painéis laminados temperados em recepções, concessionárias e acessos monumentais.',
        highlights: [
          'Visual limpo sem caixilhos pesados',
          'Ferragens em aço inox maciço polido/escovado',
          'Forte destaque para interiores iluminados',
        ],
        visualKey: 'inox',
      },
      {
        id: 'fac-brise',
        code: '03 · PÉ-DIREITO DUPLO + BRISE',
        title: 'Residências Contemporâneas + Brise Solar',
        badge: 'Residencial Alto Padrão',
        subtitle:
          'Grandes panos de vidro para salas de pé-direito duplo integrados a brises amadeirados ou pretos que filtram o sol poente.',
        highlights: [
          'Iluminação natural monumental no hall e escada',
          'Protege móveis e cortinas contra raios UV',
          'Integração direta com ACM e esquadrias de alumínio sob medida conforme projeto',
        ],
        visualKey: 'pillar',
      },
    ],
    anatomyTabs: [
      {
        id: 'fac-solar',
        index: '01',
        label: 'Vidro Controle Solar',
        headline: 'Privacidade diurna e economia de energia',
        detail:
          'Vidros laminados refletivos ou neutros seletivos barram a radiação infravermelha mantendo ótima visibilidade de dentro para fora.',
        metric: 'Fator Solar Otimizado',
        cutawayType: 'solar',
      },
      {
        id: 'fac-silicone',
        index: '02',
        label: 'Silicone Estrutural',
        headline: 'Colagem certificada e vedação elástica',
        detail:
          'Fixação com fita estrutural de alta adesão e silicone estrutural neutro, absorvendo dilatação térmica e carga de vento.',
        metric: 'Estanqueidade Total',
        cutawayType: 'seal',
      },
      {
        id: 'fac-acm-int',
        index: '03',
        label: 'Integração c/ ACM',
        headline: 'Fachada completa em um só fornecedor',
        detail:
          'Integramos Pele de Vidro com nosso carro-chefe Revestimento em ACM e Brises de Alumínio com alinhamento milimétrico.',
        metric: 'Solução Unificada',
        cutawayType: 'acm-core',
      },
    ],
    catalogEyebrow: 'Sistemas de Fachada',
    catalogTitle: 'Modelos de Fachadas de Vidro Comerciais e Residenciais',
    catalogSubtitle:
      'Visualize o sistema Pele de Vidro, Spider Glass e Pé-Direito Duplo no simulador técnico de fachada.',
    filters: [
      { id: 'todos', label: 'Todos os Sistemas (4)' },
      { id: 'comercial', label: 'Pele de Vidro & Spider' },
      { id: 'residencial', label: 'Pé-Direito Duplo & Brise' },
    ],
    models: [
      {
        id: 'fac-mod-glazing',
        simVariant: 'pele-vidro',
        categories: ['comercial'],
        kicker: 'Prédios, Clínicas e Sedes',
        title: 'Pele de Vidro (Sistema Glazing)',
        description:
          'Painel contínuo de vidro laminado de controle solar com perfis ocultos e módulos maxim-ar integrados na mesma modulação.',
        specs: 'Laminado Controle Solar · Colagem Estrutural · Maxim-Ar Oculto',
      },
      {
        id: 'fac-mod-duplo',
        simVariant: 'pe-direito-duplo',
        categories: ['residencial'],
        kicker: 'Condomínios & Sobrados Modernos',
        title: 'Fachada Residencial Pé-Direito Duplo',
        description:
          'Grandes vãos envidraçados para salas e halls duplos com esquadrias de alumínio sob medida conforme projeto e vidros de conforto térmico.',
        specs: 'Laminado 10/12mm · Perfis Reforçados · Alta Luminosidade',
      },
      {
        id: 'fac-mod-spider',
        simVariant: 'spider-glass',
        categories: ['comercial'],
        kicker: 'Concessionárias & Lojas Conceito',
        title: 'Fachada Spider Glass em Inox',
        description:
          'Fixação pontual por conectores em aço inox que entrega transparência máxima e sofisticação tecnológica.',
        specs: 'Conectores Inox 304 · Laminado Temperado · Vão Livre',
      },
      {
        id: 'fac-mod-brise',
        simVariant: 'vidro-brise',
        categories: ['comercial', 'residencial'],
        kicker: 'Controle Solar Arquitetônico',
        title: 'Fachada de Vidro + Brises & ACM',
        description:
          'Composição harmoniosa entre vidro refletivo, brises amadeirados/pretos e painéis em ACM para máximo destaque urbano.',
        specs: 'Vidro + Brise + ACM · Projeto Unificado VL',
      },
    ],
    mostWantedSubtitle: 'Os projetos de fachada mais executados em clínicas, comércios e condomínios de Umuarama.',
    mostWanted: [
      {
        id: 'mw-fac-1',
        simVariant: 'pele-vidro',
        tag: 'Clínicas & Corporativo',
        title: 'Pele de Vidro Refletivo Prata / Champanhe',
        description:
          'Visual corporativo impecável com conforto térmico e privacidade diurna para salas de atendimento.',
        footerMeta: 'Alto Impacto',
      },
      {
        id: 'mw-fac-2',
        simVariant: 'pe-direito-duplo',
        tag: 'Sobrados Contemporâneos',
        title: 'Pé-Direito Duplo Controle Solar Neutro',
        description:
          'Valoriza a escada e a sala sem transformar o interior em estufa no sol da tarde.',
        footerMeta: 'Linha Residencial',
      },
      {
        id: 'mw-fac-3',
        simVariant: 'vidro-brise',
        tag: 'Combo Completo',
        title: 'Pele de Vidro + Revestimento em ACM',
        description:
          'Nossa solução integrada de fachada comercial com alinhamento garantido entre vidro e ACM.',
        footerMeta: 'Integração VL',
      },
    ],
    actionBannerEyebrow: 'Triagem Técnica de Fachadas',
    actionBannerTitle: 'Quer projetar a fachada de vidro do seu imóvel ou empresa?',
    actionBannerDesc:
      'Simule o sistema e a tonalidade do vidro abaixo e gere seu protocolo VL- para agendar visita técnica no local.',
    actionBannerCta: 'Simular Fachada Agora',
    simulatorFamily: 'fachada',
    defaultVariant: 'pele-vidro',
    dimensionMode: 'facade-area',
    dimensionLabels: {
      primary: 'Largura da Fachada (m)',
      secondary: 'Altura Total da Fachada (m)',
      primaryDefault: '6.50',
      secondaryDefault: '5.50',
    },
    finishOptions: [
      { id: 'prata', label: 'Refletivo Prata', swatch: '#94A3B8' },
      { id: 'champanhe', label: 'Refletivo Champanhe', swatch: '#C5B091' },
      { id: 'neutro-azul', label: 'Controle Solar Neutro', swatch: '#6488A5' },
      { id: 'fume', label: 'Laminado Fumê', swatch: '#3F4652' },
    ],
    secondaryOptions: [
      { id: 'so-vidro', label: 'Somente Fachada de Vidro' },
      { id: 'com-acm', label: 'Integrada com Revestimento em ACM' },
      { id: 'com-brise', label: 'Integrada com Brises de Alumínio' },
    ],
    secondaryOptionLabel: 'Composição Arquitetônica',
    botTitle: 'Simulador de Fachada de Vidro & Triagem Técnica',
    botSubtitle:
      'Teste a modulação Pele de Vidro, Spider Glass ou Pé-Direito Duplo e gere seu protocolo VL- diretamente aqui.',
  },

  'vitrines-comerciais': {
    slug: 'vitrines-comerciais',
    indexNumber: '12',
    shortName: 'Vitrines Comerciais',
    eyebrow: 'Varejo & Showrooms · Vidraçaria Liderança',
    heroTitle: 'Vitrines Comerciais de Alta Transparência para Destacar sua Loja',
    heroLead:
      'Grandes painéis sem colunas no meio (junta seca), opção Extra Clear para fidelidade real das cores dos seus produtos e vidro laminado de segurança para lojas de rua, galerias e shoppings em Umuarama.',
    heroCtaLabel: 'Simular Minha Vitrine',
    heroTrustTitle: 'Instalação Programada Sem Parar sua Loja',
    heroTrustSubtitle: 'Junta seca limpa · Extra Clear ou Laminado de Segurança 10/12mm',
    kpis: [
      { value: 'Junta Seca', label: 'Visão Limpa Sem Colunas no Meio', accent: true },
      { value: 'Extra Clear', label: 'Cores Reais Sem Reflexo Esverdeado' },
      { value: 'Laminado 10/12mm', label: 'Mais Proteção para Lojas de Rua', accent: true },
      { value: 'Horário Flexível', label: 'Montagem Alinhada ao Comércio' },
    ],
    safetyBadge: 'Vitrines Comerciais & Segurança Patrimonial',
    safetyRightLabel: 'Visibilidade Máxima',
    safetyTitle: 'Sua Vitrine é o Maior Vendedor da Sua Loja na Avenida',
    safetyIntro:
      'Uma vitrine bem projetada elimina barreiras visuais entre quem passa na calçada e seus produtos, combinando transparência superior com proteção patrimonial:',
    hardwareCarouselTitle: 'Sistemas de Vitrine Comercial',
    hardwareSlides: [
      {
        id: 'vit-junta',
        code: '01 · JUNTA SECA CONTÍNUA',
        title: 'Perfis Apenas no Piso e no Teto',
        badge: 'Visão Sem Interrupção',
        subtitle:
          'Folhas amplas unidas verticalmente apenas por fino cordão de silicone estrutural transparente, sem colunas dividindo os manequins.',
        highlights: [
          'Destaque total da exposição interna',
          'Acabamento limpo em preto fosco, branco ou inox',
          'Porta pivotante ou de correr integrada no mesmo plano',
        ],
        visualKey: 'structural',
      },
      {
        id: 'vit-extraclear',
        code: '02 · VIDRO EXTRA CLEAR',
        title: 'Fidelidade Total às Cores dos Produtos',
        badge: 'Boutiques & Joalherias',
        subtitle:
          'Baixíssimo teor de óxido de ferro que remove o tom esverdeado comum do vidro espesso, valorizando tecidos claros, móveis e joias.',
        highlights: [
          'Transparência cristalina de alto impacto',
          'Realça a iluminação interna da loja à noite',
          'Disponível em temperado ou laminado',
        ],
        visualKey: 'led',
      },
      {
        id: 'vit-seguranca',
        code: '03 · LAMINADO ANTI-IMPACTO',
        title: 'Proteção Reforçada para Lojas de Rua',
        badge: 'Segurança Patrimonial',
        subtitle:
          'Vidros laminados de 10mm a 12mm (ou multilaminados) que retêm os fragmentos na película PVB e dificultam arrombamentos.',
        highlights: [
          'Maior resistência contra impactos da calçada',
          'Filtra raios UV evitando desbotar roupas na vitrine',
          'Reduz ruído do trânsito dentro da loja',
        ],
        visualKey: 'seal',
      },
    ],
    anatomyTabs: [
      {
        id: 'vit-uv',
        index: '01',
        label: 'Proteção UV da Vitrine',
        headline: 'Preserva roupas, calçados e móveis expostos',
        detail:
          'O vidro laminado filtra até 99% dos raios UV, protegendo mercadorias caras posicionadas perto da fachada contra o sol.',
        metric: 'Bloqueio UV 99%',
        cutawayType: 'laminated',
      },
      {
        id: 'vit-clareza',
        index: '02',
        label: 'Extra Clear vs Comum',
        headline: 'Cores fiéis sem distorção verde',
        detail:
          'Em espessuras de 10mm e 12mm, o Extra Clear faz diferença imediata na nitidez da loja vista da rua ou do corredor do shopping.',
        metric: 'Cristalino',
        cutawayType: 'solar',
      },
      {
        id: 'vit-porta',
        index: '03',
        label: 'Acesso Integrado',
        headline: 'Porta pivotante calibrada no mesmo alinhamento',
        detail:
          'Integramos porta pivotante com mola hidráulica de piso ou porta de correr manual mantendo o mesmo recorte e ferragem.',
        metric: 'Conjunto Completo',
        cutawayType: 'anchor',
      },
    ],
    catalogEyebrow: 'Modelos de Vitrines',
    catalogTitle: 'Vitrines Sob Medida para Lojas de Rua, Galerias e Showrooms',
    catalogSubtitle:
      'Compare no simulador a diferença entre vidro Extra Clear, junta seca e vitrine de canto sem coluna.',
    filters: [
      { id: 'todos', label: 'Todos os Modelos (4)' },
      { id: 'rua', label: 'Lojas de Rua & Segurança' },
      { id: 'conceito', label: 'Extra Clear & Galerias' },
    ],
    models: [
      {
        id: 'vit-mod-juntaseca',
        simVariant: 'junta-seca',
        categories: ['rua', 'conceito'],
        kicker: 'Mais Pedido · Frente Limpa',
        title: 'Vitrine Junta Seca Piso-Teto',
        description:
          'Grandes painéis contínuos sem montantes metálicos verticais, com porta de vidro integrada e acabamento slim preto ou inox.',
        specs: 'Vidro 10/12mm · Junta Seca · Porta Integrada',
      },
      {
        id: 'vit-mod-extraclear',
        simVariant: 'extra-clear',
        categories: ['conceito'],
        kicker: 'Boutiques, Óticas & Joalherias',
        title: 'Vitrine Cristalina Extra Clear',
        description:
          'Máxima fidelidade de cores e brilho para vitrines exigentes em avenidas comerciais, galerias e shoppings.',
        specs: 'Extra Clear 10/12mm · Zero Tom Esverdeado · Alto Padrão',
      },
      {
        id: 'vit-mod-laminada',
        simVariant: 'laminada-seguranca',
        categories: ['rua'],
        kicker: 'Lojas de Rua · Proteção Patrimonial',
        title: 'Vitrine em Vidro Laminado de Segurança',
        description:
          'Camada dupla com PVB que protege o estoque contra impactos e bloqueia raios UV que desbotam mercadorias.',
        specs: 'Laminado 10/12mm · UV 99% · Alta Resistência',
      },
      {
        id: 'vit-mod-canto',
        simVariant: 'vitrine-canto',
        categories: ['rua', 'conceito'],
        kicker: 'Lojas de Esquina · Visão 180°',
        title: 'Vitrine de Canto em L Sem Coluna',
        description:
          'Encontro limpo vidro-com-vidro na quina da loja de esquina para máxima exposição em duas ruas simultaneamente.',
        specs: 'Quina 90° Junta Seca · Visibilidade Dupla · Sob Medida',
      },
    ],
    mostWantedSubtitle: 'As configurações de vitrine mais escolhidas por lojistas de Umuarama e região.',
    mostWanted: [
      {
        id: 'mw-vit-1',
        simVariant: 'junta-seca',
        tag: 'Comércio de Avenida',
        title: 'Vitrine Laminado 10mm + Porta Pivotante',
        description:
          'Combina proteção patrimonial na rua com transparência limpa e porta de alto fluxo.',
        footerMeta: 'Mais Vendida',
      },
      {
        id: 'mw-vit-2',
        simVariant: 'extra-clear',
        tag: 'Moda & Decoração',
        title: 'Vitrine Extra Clear Junta Seca Preta',
        description:
          'Destaca roupas, joias e iluminação de showroom sem interferência visual.',
        footerMeta: 'Transparência Máxima',
      },
      {
        id: 'mw-vit-3',
        simVariant: 'vitrine-canto',
        tag: 'Pontos de Esquina',
        title: 'Vitrine de Canto 90° + Revestimento ACM',
        description:
          'Projeto completo integrando a vitrine de esquina ao nosso carro-chefe Revestimento em ACM.',
        footerMeta: 'Combo Loja Nova',
      },
    ],
    actionBannerEyebrow: 'Triagem Comercial Rápida',
    actionBannerTitle: 'Montando ou reformando sua loja em Umuarama?',
    actionBannerDesc:
      'Simule o layout da sua vitrine abaixo, informe a frente da loja e gere seu protocolo VL- para agilizar a medição.',
    actionBannerCta: 'Simular Vitrine Comercial',
    simulatorFamily: 'vitrine',
    defaultVariant: 'junta-seca',
    dimensionMode: 'width-height',
    dimensionLabels: {
      primary: 'Frente Total da Vitrine (m)',
      secondary: 'Pé-Direito da Loja (m)',
      primaryDefault: '5.00',
      secondaryDefault: '3.00',
    },
    finishOptions: [
      { id: 'extra-clear', label: 'Extra Clear Cristal', swatch: '#F0F9FF' },
      { id: 'incolor', label: 'Laminado Incolor', swatch: '#D8F1F8' },
      { id: 'controle-solar', label: 'Controle Solar Neutro', swatch: '#94A3B8' },
    ],
    secondaryOptions: [
      { id: 'preto', label: 'Perfil Preto Fosco' },
      { id: 'inox', label: 'Acabamento Inox' },
      { id: 'branco', label: 'Alumínio Branco' },
    ],
    secondaryOptionLabel: 'Moldura Perimetral',
    botTitle: 'Simulador de Vitrine Comercial & Triagem Técnica',
    botSubtitle:
      'Compare Extra Clear, junta seca e vitrine de esquina no diagrama interativo e gere seu protocolo VL-.',
  },

  'manutencao-de-vidros': {
    slug: 'manutencao-de-vidros',
    indexNumber: '13',
    shortName: 'Manutenção de Vidros',
    eyebrow: 'Assistência Técnica Especializada · Vidraçaria Liderança',
    heroTitle: 'Manutenção de Box, Portas, Sacadas, Molas de Piso e Vedação',
    heroLead:
      'Seu box está pesado, a porta está raspando no chão ou batendo forte, ou a cobertura está com infiltração? Nossa equipe própria faz regulagem, troca de roldanas, molas hidráulicas e nova vedação em Umuarama.',
    heroCtaLabel: 'Diagnosticar Problema Agora',
    heroTrustTitle: 'Atendemos Mesmo Obras de Outras Vidraçarias',
    heroTrustSubtitle: 'Peças blindadas de primeira linha · Prevenção de quebras e acidentes',
    kpis: [
      { value: 'Prevenção Real', label: 'Evita Quebra por Desalinhamento', accent: true },
      { value: 'Roldanas Blindadas', label: 'Deslize Novo em Boxes e Portas' },
      { value: 'Molas de Piso', label: 'Regulagem e Troca em Lojas e Prédios', accent: true },
      { value: 'Todas as Marcas', label: 'Revisão Mesmo se Instalado por Terceiros' },
    ],
    safetyBadge: 'Manutenção Preventiva & Corretiva · Padrão VL',
    safetyRightLabel: 'Segurança no Uso Diário',
    safetyTitle: 'Um Ajuste Simples Hoje Evita a Quebra do Vidro Amanhã',
    safetyIntro:
      'Vidro temperado não tolera contato direto com metal ou piso ao raspar. Quando um box ou porta fica pesado, trocar roldanas gastas e realinhar o conjunto restaura o funcionamento seguro por anos:',
    hardwareCarouselTitle: 'Peças e Serviços de Manutenção',
    hardwareSlides: [
      {
        id: 'man-roldanas',
        code: '01 · KIT ROLDANAS BLINDADAS',
        title: 'Revisão Completa de Box e Portas de Correr',
        badge: 'Mais Solicitado',
        subtitle:
          'Substituição de roldanas gastas, batedores e guias inferiores + limpeza do trilho e regulagem de prumo para voltar a deslizar com um toque.',
        highlights: [
          'Rolamento blindado resistente à umidade do banheiro',
          'Elimina rangidos e travamentos no trilho',
          'Previne choque do vidro contra o alumínio',
        ],
        visualKey: 'inox',
      },
      {
        id: 'man-mola',
        code: '02 · MOLA HIDRÁULICA DE PISO',
        title: 'Troca e Calibração de Molas Comerciais',
        badge: 'Lojas & Condomínios',
        subtitle:
          'Solução para portas pivotantes que estão batendo forte, vazando óleo ou desalinhadas na fechadura.',
        highlights: [
          'Regulagem fina das duas velocidades de fechamento',
          'Substituição limpa no caixilho de piso',
          'Mais segurança para clientes e moradores',
        ],
        visualKey: 'spring',
      },
      {
        id: 'man-vedacao',
        code: '03 · RENOVAÇÃO DE VEDAÇÃO',
        title: 'Silicone Neutro UV & Escovas Novas',
        badge: 'Coberturas & Sacadas',
        subtitle:
          'Remoção completa de silicone antigo ressecado ou mofado e aplicação de nova vedação elástica contra goteiras e vento.',
        highlights: [
          'Silicone cura neutra anti-fungo para banheiros',
          'Silicone UV estrutural para coberturas e janelas',
          'Troca de escovas e veda-frestas em sacadas',
        ],
        visualKey: 'seal',
      },
    ],
    anatomyTabs: [
      {
        id: 'man-alerta',
        index: '01',
        label: 'Sinal de Alerta',
        headline: 'Porta pesada ou raspando é risco real',
        detail:
          'O vidro temperado tem sua maior vulnerabilidade nas bordas e cantos. Raspar no chão ou bater seco no perfil pode causar quebra súbita.',
        metric: 'Revisão Preventiva',
        cutawayType: 'tempered',
      },
      {
        id: 'man-pecas',
        index: '02',
        label: 'Peças de Qualidade',
        headline: 'Roldanas e ferragens de longa vida',
        detail:
          'Substituímos peças plásticas gastas por roldanas blindadas, guias novos e parafusos que não oxidam.',
        metric: 'Durabilidade',
        cutawayType: 'anchor',
      },
      {
        id: 'man-limpeza',
        index: '03',
        label: 'Vedação Renovada',
        headline: 'Fim de vazamento em box e cobertura',
        detail:
          'Removemos o silicone antigo antes de reaplicar a nova camada neutra, garantindo aderência limpa e acabamento discreto.',
        metric: 'Estanqueidade',
        cutawayType: 'seal',
      },
    ],
    catalogEyebrow: 'Serviços de Assistência',
    catalogTitle: 'Selecione o Problema que Precisa Resolver',
    catalogSubtitle:
      'Clique em "Ver Planta & 3D" para visualizar o ponto exato de desgaste e ajuste técnico de cada serviço.',
    filters: [
      { id: 'todos', label: 'Todos os Reparos (4)' },
      { id: 'box-portas', label: 'Box, Portas & Molas' },
      { id: 'sacada-vedacao', label: 'Sacadas & Vedação' },
    ],
    models: [
      {
        id: 'man-mod-box',
        simVariant: 'revisao-box',
        categories: ['box-portas'],
        kicker: 'Mais Solicitado · Prevenção',
        title: 'Revisão de Box e Troca de Roldanas',
        description:
          'Troca do kit de roldanas, batedores, guia inferior e renovação de silicone para o box voltar a correr leve e seguro.',
        specs: 'Roldanas Blindadas · Regulagem de Prumo · Silicone Neutro',
      },
      {
        id: 'man-mod-mola',
        simVariant: 'mola-piso',
        categories: ['box-portas'],
        kicker: 'Lojas, Clínicas e Prédios',
        title: 'Troca / Regulagem de Mola de Piso',
        description:
          'Corrige portas de vidro que fecham rápido demais, raspam no piso ou não alinham mais com a fechadura.',
        specs: 'Mola Hidráulica Nova · Ajuste de Velocidade · Alinhamento',
      },
      {
        id: 'man-mod-sacada',
        simVariant: 'revisao-sacada',
        categories: ['sacada-vedacao'],
        kicker: 'Apartamentos · Conforto',
        title: 'Revisão Completa de Sacada',
        description:
          'Lubrificação técnica, troca de roldanas desgastadas, alinhamento das folhas e substituição dos veda-frestas amarelados.',
        specs: 'Alinhamento de Folhas · Veda-Frestas Novos · Deslize Leve',
      },
      {
        id: 'man-mod-vedacao',
        simVariant: 'vedacao-cobertura',
        categories: ['sacada-vedacao'],
        kicker: 'Coberturas, Janelas e Fachadas',
        title: 'Renovação de Vedação Contra Goteiras',
        description:
          'Limpeza profunda das juntas e reaplicação de silicone estrutural UV em coberturas de vidro, janelas e fachadas.',
        specs: 'Remoção de Silicone Velho · Silicone UV Neutro · Estanque',
      },
    ],
    mostWantedSubtitle: 'Os chamados de manutenção mais rápidos e solicitados em Umuarama.',
    mostWanted: [
      {
        id: 'mw-man-1',
        simVariant: 'revisao-box',
        tag: 'Preventiva Anual',
        title: 'Kit Revisão Box (Roldanas + Guia + Vedação)',
        description:
          'Deixa o box correndo leve como no dia da instalação e elimina risco de desencaixe.',
        footerMeta: 'Serviço Rápido',
      },
      {
        id: 'mw-man-2',
        simVariant: 'mola-piso',
        tag: 'Comércio & Condomínios',
        title: 'Substituição de Mola Hidráulica de Piso',
        description:
          'Restaura o fechamento suave de portas de grande circulação sem precisar trocar o vidro.',
        footerMeta: 'Atendimento Ágil',
      },
      {
        id: 'mw-man-3',
        simVariant: 'revisao-sacada',
        tag: 'Apartamentos',
        title: 'Revisão de Sacada + Troca de Veda-Frestas',
        description:
          'Renova a transparência entre as folhas e elimina assobios de vento em dias de chuva.',
        footerMeta: 'Conforto Renovado',
      },
    ],
    actionBannerEyebrow: 'Triagem de Manutenção Rápida',
    actionBannerTitle: 'Box enroscando, porta batendo ou cobertura vazando?',
    actionBannerDesc:
      'Selecione o sintoma no diagnóstico abaixo para gerar seu protocolo VL- e agendar nossa equipe técnica.',
    actionBannerCta: 'Abrir Diagnóstico Técnico',
    simulatorFamily: 'manutencao',
    defaultVariant: 'revisao-box',
    dimensionMode: 'diagnostic',
    dimensionLabels: {
      primary: 'Quantidade de Folhas / Itens',
      secondary: 'Altura Aproximada (m)',
      primaryDefault: '2',
      secondaryDefault: '2.10',
    },
    finishOptions: [
      { id: 'box', label: 'Box de Banheiro', swatch: '#45B8E8' },
      { id: 'porta', label: 'Porta Comercial/Residencial', swatch: '#123B60' },
      { id: 'sacada', label: 'Sacada / Varanda', swatch: '#343D46' },
      { id: 'cobertura', label: 'Cobertura / Janela', swatch: '#ADB8C2' },
    ],
    secondaryOptions: [
      { id: 'pesado', label: 'Pesado / Enroscando no trilho' },
      { id: 'batendo', label: 'Batendo forte / Mola sem pressão' },
      { id: 'vazando', label: 'Vazamento de água / Silicone velho' },
      { id: 'fechadura', label: 'Fechadura / Puxador solto' },
    ],
    secondaryOptionLabel: 'Principal Sintoma Observado',
    botTitle: 'Diagnóstico Interativo & Triagem de Manutenção',
    botSubtitle:
      'Indique o componente com desgaste para visualizar o ponto de ajuste e gerar seu protocolo VL- interno.',
  },
};
