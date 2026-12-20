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
    indexNumber: '15',
    shortName: 'Revestimento em ACM',
    eyebrow: 'Fachadas & Arquitetura · Vidraçaria Liderança',
    heroTitle: 'Revestimento em ACM de Alto Padrão para Fachadas e Pórticos',
    heroLead:
      'Painéis em Alumínio Composto (ACM 3mm e 4mm PVDF) usinados em bandejas sob medida, subestrutura nivelada em alumínio e integração completa com vitrines e Pele de Vidro em Umuarama e região.',
    heroCtaLabel: 'Simular Fachada em ACM',
    heroTrustTitle: 'Projeto Integrado: ACM + Vidros na Mesma Equipe',
    heroTrustSubtitle: 'Medição a laser no local por Diego e Jonathan · Zero desalinhamento',
    kpis: [
      { value: '7 Soluções', label: 'Especialidade 15 · Catálogo Oficial VL', accent: true },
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
    catalogEyebrow: 'ESPECIALIDADE 15 · 7 SISTEMAS',
    catalogTitle: 'Aplicações em ACM para Comércio e Arquitetura',
    catalogSubtitle:
      'Abra qualquer aplicação para consultar especificações técnicas de chapas, fixação, núcleo FR e enviar ao orçamento.',
    filters: [
      { id: 'todos', label: 'Todas as Aplicações (7)' },
      { id: 'comercial', label: 'Fachadas e Revestimentos' },
      { id: 'arquitetonico', label: 'Portas, Janelas e Portões' },
    ],
    models: [
      {
        id: 'acm-15-01',
        code: '15.01',
        simVariant: 'fachada-modulada',
        categories: ['comercial'],
        kicker: '15.01 · Fachadas e Revestimentos',
        title: 'Fachada em ACM Sistema Bandeja / Cassete Parafusada',
        description:
          'Modulação sob medida de painéis em bandejas usinadas com juntas alinhadas integradas às esquadrias, vitrines e acessos de vidro.',
        specs: 'ACM 4mm PVDF · Subestrutura Alumínio · Junta Estrutural',
        abntRef: 'Normas ABNT e regulatórias aplicáveis · NBR 6123',
        glassSpec: 'Chapa composta ACM 4mm com pintura PVDF para uso externo (opção núcleo mineral FR quando exigido pelo projeto/Corpo de Bombeiros)',
        hardwareSpec: 'Subestrutura metálica em alumínio nivelada, cantoneiras de fixação mecânica oculta, cordão de polietileno e silicone estrutural neutro',
        restrictions: 'A estrutura de suporte da fachada, cálculo de carga de vento e requisitos de reação ao fogo (FR) devem constar no projeto arquitetônico/estrutural da obra (ART/RRT).',
        technicalDescription: 'Painéis usinados em CNC e dobrados em formato bandeja/cassete com fixação mecânica oculta e juntas técnicas de dilatação de 10–15 mm para acabamento plano e durável.',
      },
      {
        id: 'acm-15-02',
        code: '15.02',
        simVariant: 'retrofit',
        categories: ['comercial'],
        kicker: '15.02 · Fachadas e Revestimentos',
        title: 'Revestimento em ACM com Fixação por Fita Estrutural VHB',
        description:
          'Montagem seca e rápida sobre substrato nivelado para modernização de lojas térreas e salas comerciais sem quebra-quebra.',
        specs: 'Montagem Seca · Fita Estrutural VHB · Acabamento Limpo',
        abntRef: 'Normas ABNT e regulatórias aplicáveis',
        glassSpec: 'Painéis de ACM 3mm ou 4mm conforme exposição solar, altura de instalação e requisito normativo do imóvel',
        hardwareSpec: 'Subestrutura em alumínio, primer técnico de aderência, fita estrutural dupla-face VHB e selante neutro nas juntas',
        restrictions: 'Fixação por fita estrutural depende de avaliação técnica prévia do substrato, altura de fachada e carga de vento; em áreas elevadas recomenda-se sistema mecânico em bandeja com ART/RRT.',
        technicalDescription: 'Sistema de montagem seca de alta limpeza visual, indicado para retrofit de lojas térreas e frentes comerciais sobre subestrutura nivelada.',
      },
      {
        id: 'acm-15-03',
        code: '15.03',
        simVariant: 'marquise',
        categories: ['comercial'],
        kicker: '15.03 · Fachadas e Revestimentos',
        title: 'Encamisamento de Platibandas, Marquises, Testeiras e Pilares',
        description:
          'Revestimento geométrico de balanços, forros externos de marquises, testeiras e pilares com dobras contínuas em CNC.',
        specs: 'Dobras CNC · Forro Integrado · Pingadeira Oculta',
        abntRef: 'Normas ABNT e regulatórias aplicáveis · NBR 6123',
        glassSpec: 'Chapas ACM 3mm ou 4mm PVDF com dobra usinada para arestas contínuas e pingadeiras ocultas',
        hardwareSpec: 'Subestrutura em alumínio fixada à estrutura existente, parafusos inox/alumínio e selagem perimetral contra infiltrações',
        restrictions: 'A estrutura de concreto ou metálica de marquises, balanços e platibandas deve estar íntegra e dimensionada por responsável técnico (ART/RRT); impermeabilização civil é de responsabilidade da obra.',
        technicalDescription: 'Revestimento contínuo de elementos arquitetônicos externos que protege a alvenaria das intempéries e alinha visualmente marquises, testeiras e pilares.',
      },
      {
        id: 'acm-15-04',
        code: '15.04',
        simVariant: 'volumetria-3d',
        categories: ['comercial'],
        kicker: '15.04 · Fachadas e Revestimentos',
        title: 'Fachada Ventilada em ACM e Núcleos Retardantes ao Fogo (FR / Minerais)',
        description:
          'Sistema com câmara ventilada e opção de núcleo mineral retardante ao fogo para projetos comerciais exigentes.',
        specs: 'Fachada Ventilada · Núcleo Mineral FR · Conforto Térmico',
        abntRef: 'Normas ABNT, NBR 6123 e exigências de segurança contra incêndio',
        glassSpec: 'ACM com núcleo mineral retardante ao fogo (FR / A2 conforme especificação do projeto e normas do Corpo de Bombeiros)',
        hardwareSpec: 'Subestrutura ventilada em alumínio com afastamento térmico, fixação mecânica em bandeja e juntas técnicas abertas ou seladas',
        restrictions: 'A especificação da classe de reação ao fogo (FR/mineral) e o dimensionamento da fachada ventilada devem seguir o projeto preventivo de incêndio e estrutural do cliente (ART/RRT).',
        technicalDescription: 'Envoltória arquitetônica com câmara de ar entre o revestimento e a parede, contribuindo para redução térmica e atendendo requisitos elevados de segurança contra propagação de chamas.',
      },
      {
        id: 'acm-15-05',
        code: '15.05',
        simVariant: 'porta-acm',
        categories: ['arquitetonico'],
        kicker: '15.05 · Portas, Janelas e Portões',
        title: 'Porta Social em ACM (Pivotante ou Giro 90–180°)',
        description:
          'Portas de entrada residencial ou corporativa em ACM preto fosco, corten ou amadeirado que não empenam no sol e na chuva.',
        specs: 'Estrutura Interna Alumínio · Puxador Inox · Zero Empenamento',
        abntRef: 'ABNT NBR 10821 · Diretriz Técnica VL',
        glassSpec: 'Revestimento dupla face em ACM PVDF (cores lisas ou amadeiradas) sobre estrutura tubular de alumínio sob medida',
        hardwareSpec: 'Pivôs reforçados de alta carga ou dobradiças de giro, fechadura multiponto/rolete, puxador tubular em inox e vedação perimetral',
        restrictions: 'Vãos de grande altura ou largura exigem verificação de piso, verga superior e peso do conjunto na medição in loco antes da fabricação.',
        technicalDescription: 'Folha social estruturada internamente em alumínio e revestida em ACM de alta resistência climática, imune a empenamento e umidade em fachadas expostas.',
      },
      {
        id: 'acm-15-06',
        code: '15.06',
        simVariant: 'fachada-modulada',
        categories: ['arquitetonico'],
        kicker: '15.06 · Portas, Janelas e Portões',
        title: 'Janela com Acabamento / Emolduramento em ACM',
        description:
          'Requadro arquitetônico em bandejas de ACM integrado diretamente ao marco das esquadrias de alumínio e vidro.',
        specs: 'Requadro Integrado · Vedação Perimetral · Acabamento Fino',
        abntRef: 'ABNT NBR 10821 · Normas aplicáveis',
        glassSpec: 'Bandejas usinadas em ACM 3mm/4mm integradas a esquadrias de alumínio sob medida conforme projeto',
        hardwareSpec: 'Perfis de arremate, pingadeiras dobradas, gaxetas e selante neutro UV de estanqueidade perimetral',
        restrictions: 'O emolduramento exige alinhamento prévio dos contramarcos e verificação de drenagem das pingadeiras na medição técnica.',
        technicalDescription: 'Moldura arquitetônica externa em ACM que cria volume e profundidade em torno das janelas, eliminando emendas visíveis entre alvenaria e esquadria.',
      },
      {
        id: 'acm-15-07',
        code: '15.07',
        simVariant: 'porta-acm',
        categories: ['arquitetonico'],
        kicker: '15.07 · Portas, Janelas e Portões',
        title: 'Portão Veicular e Social em ACM (Correr ou Basculante)',
        description:
          'Folhas leves de altíssima rigidez revestidas em ACM com proteção UV e visual uniforme alinhado à fachada da residência.',
        specs: 'Estrutura Leve em Alumínio · Correr ou Basculante · Sob Medida',
        abntRef: 'Normas ABNT e segurança mecânica aplicáveis',
        glassSpec: 'Revestimento externo em ACM PVDF com estrutura tubular leve em alumínio ou aço tratado sob medida',
        hardwareSpec: 'Trilhos, roldanas de carga ou braços basculantes dimensionados ao vão (instalação estrutural e serralheria sob avaliação técnica)',
        restrictions: 'Infraestrutura civil (pilares, viga, caixa de contrapeso ou trilho embutido no piso) e eventual automação externa devem ser alinhadas previamente na avaliação técnica da obra (ART/RRT quando aplicável).',
        technicalDescription: 'Portões sociais e veiculares com face contínua em ACM que harmonizam o fechamento frontal com o restante da fachada, reduzindo o peso total sobre ferragens e guias.',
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
        footerMeta: 'Linha Comercial',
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
    actionBannerEyebrow: 'Simulador de Fachadas em ACM',
    actionBannerTitle: 'Vai revestir ou modernizar sua fachada em ACM?',
    actionBannerDesc:
      'Explore cores e modulações de painéis no simulador e leve sua seleção direto para avaliação técnica e orçamento sob medida.',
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
    botTitle: 'Configurador Visual de ACM Sob Medida',
    botSubtitle:
      'Explore acabamentos, simule a modulação dos painéis e envie sua configuração direto para o orçamento.',
  },

  'muro-de-vidro': {
    slug: 'muro-de-vidro',
    indexNumber: '14',
    shortName: 'Muro de Vidro',
    eyebrow: 'ABNT NBR 7199:2025 · Fechamento Perimetral Sob Medida',
    heroTitle: 'Muro de Vidro de Segurança Sob Medida para Fachadas e Jardins',
    heroLead:
      'Substitua muros fechados por painéis em vidro de segurança (temperado ou laminado Classe 1 obrigatório quando houver desnível maior que 1,0 m entre pisos, conforme ABNT NBR 7199:2025), valorizando jardins, fachadas e casas de veraneio em Umuarama, Porto Camargo (distrito de Icaraíma — PR, Rio Paraná) e região.',
    heroCtaLabel: 'Simular Meu Muro de Vidro',
    heroTrustTitle: 'Vidro de Segurança · Temperado ou Laminado Classe 1',
    heroTrustSubtitle: 'Laminado Classe 1 obrigatório em desníveis > 1,0 m (ABNT NBR 7199:2025)',
    kpis: [
      { value: 'Classe 1 / 10mm', label: 'Temperado ou Laminado Classe 1 (> 1,0 m)', accent: true },
      { value: 'Zero Ferrugem', label: 'Montantes Alumínio Eletrostático ou Inox 304' },
      { value: 'Privacidade', label: 'Opções Incolor, Fumê, Verde ou Refletivo', accent: true },
      { value: 'Sob Medida', label: 'Medição e Instalação Conferida In Loco' },
    ],
    safetyBadge: 'ABNT NBR 7199:2025 · Segurança Perimetral',
    safetyRightLabel: 'Desnível > 1,0 m = Laminado Classe 1',
    safetyTitle: 'Transparência e Conformidade com a ABNT NBR 7199:2025',
    safetyIntro:
      'O muro de vidro utiliza vidro de segurança temperado ou laminado Classe 1 (obrigatório quando houver desnível superior a 1,0 m entre pisos, conforme ABNT NBR 7199:2025). Baldrame e mureta devem estar nivelados e estruturados sob responsabilidade técnica da obra:',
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
    catalogEyebrow: 'ESPECIALIDADE 14 · 5 SISTEMAS',
    catalogTitle: 'Modelos de Muro de Vidro para Residências e Empresas',
    catalogSubtitle:
      'Abra qualquer modelo para consultar fixação na mureta, requisitos ABNT de carga de vento e solicitar orçamento.',
    filters: [
      { id: 'todos', label: 'Todos os Modelos (5)' },
      { id: 'colunas', label: 'Muros Fixos' },
      { id: 'privacidade', label: 'Portões Integrados' },
    ],
    models: [
      {
        id: 'muro-14-01',
        code: '14.01',
        simVariant: 'perfil-u',
        categories: ['colunas'],
        kicker: '14.01 · Muros Fixos',
        title: 'Muro Fixo com Perfil U Embutido no Baldrame / Mureta',
        description:
          'Painéis fixados diretamente na base estrutural sobre a mureta de concreto, entregando máxima transparência sem divisão vertical.',
        specs: 'Laminado ou Temperado 10/12mm · Perfil U Embutido · Visual Contínuo',
        abntRef: 'ABNT NBR 7199:2025 · NBR 6123',
        glassSpec: 'Vidro laminado de segurança ou temperado 10mm/12mm (incolor, fumê, verde ou refletivo) dimensionado conforme altura e vento',
        hardwareSpec: 'Perfil U estrutural em alumínio ancorado/embutido na mureta, calços de neoprene, cunhas de travamento e selagem neutra UV',
        restrictions: 'Baldrame e mureta de concreto armado devem possuir resistência estrutural, nível e impermeabilização executados pela obra com responsável técnico (ART/RRT).',
        technicalDescription: 'Fixação linear pela base que elimina colunas verticais intermediárias, destacando o paisagismo com engastamento calculado para carga de vento.',
      },
      {
        id: 'muro-14-02',
        code: '14.02',
        simVariant: 'torres-inox',
        categories: ['colunas'],
        kicker: '14.02 · Muros Fixos',
        title: 'Muro Fixo com Botões / Spigots de Aço Inox',
        description:
          'Pinças ou botões em aço inox 304 fixados na mureta mantendo respiro inferior para escoamento de chuva e limpeza rápida.',
        specs: 'Torres / Spigots Inox 304 · Vão de Escoamento · Área Externa',
        abntRef: 'ABNT NBR 7199:2025 · NBR 6123',
        glassSpec: 'Vidro temperado 10/12mm ou laminado temperado (obrigatório quando houver desnível acentuado ou função de guarda-corpo)',
        hardwareSpec: 'Torres/spigots ou prolongadores maciços em aço inox 304 com chumbadores químicos/mecânicos e juntas de proteção EPDM',
        restrictions: 'Exige mureta de concreto maciço (não indicado para alvenaria oca sem cinta armada) sob responsabilidade técnica da obra (ART/RRT).',
        technicalDescription: 'Ancoragem pontual que eleva discretamente os painéis sobre a mureta, facilitando a drenagem de água pluvial e a conservação do jardim.',
      },
      {
        id: 'muro-14-03',
        code: '14.03',
        simVariant: 'colunas-preto',
        categories: ['colunas'],
        kicker: '14.03 · Muros Fixos',
        title: 'Muro Fixo com Montantes / Pilares Verticais',
        description:
          'Montantes estruturais em alumínio preto fosco, branco ou grafite sobre mureta baixa, ideal para frentes amplas e terrenos de esquina.',
        specs: 'Vidro 10mm · Colunas Estruturais · Borracha EPDM',
        abntRef: 'ABNT NBR 7199:2025 · NBR 6123',
        glassSpec: 'Vidro temperado 10mm ou laminado de segurança (incolor, fumê, verde ou refletivo conforme privacidade desejada)',
        hardwareSpec: 'Colunas verticais em alumínio estrutural sob medida, sapatas/chumbadores de base, borrachas EPDM e pintura eletrostática UV',
        restrictions: 'Mureta, fundação e eventuais pilares de alvenaria de extremidade devem ser dimensionados e executados pela obra com ART/RRT.',
        technicalDescription: 'Modulação estruturada por montantes verticais que absorvem esforços laterais de vento em frentes extensas e lotes de esquina sem contato metal-vidro.',
      },
      {
        id: 'muro-14-04',
        code: '14.04',
        simVariant: 'colunas-preto',
        categories: ['privacidade'],
        kicker: '14.04 · Portões Integrados',
        title: 'Portão Social Integrado (Giro 90°, Pivotante ou Portinhola Baixa)',
        description:
          'Acesso de pedestres integrado ao mesmo plano visual do muro em vidro temperado com fechadura e puxador tubular.',
        specs: 'Giro 90° ou Pivotante · Mesma Linha do Muro · Ferragem Inox/Alumínio',
        abntRef: 'ABNT NBR 7199:2025',
        glassSpec: 'Vidro de segurança temperado 10mm ou laminado temperado alinhado à tonalidade dos painéis fixos do muro',
        hardwareSpec: 'Dobradiças ou pivôs externos em aço inox/alumínio, fechadura externa, batedor e puxador tubular resistente a intempéries',
        restrictions: 'Exige pilar rígido (alvenaria armada ou coluna metálica dimensionada) para sustentar o peso da folha móvel de giro ou pivotante.',
        technicalDescription: 'Acesso de pedestres em vidro de segurança alinhado ao plano do muro perimetral, preservando a leveza visual da fachada residencial.',
      },
      {
        id: 'muro-14-05',
        code: '14.05',
        simVariant: 'fume-privacidade',
        categories: ['privacidade'],
        kicker: '14.05 · Portões Integrados',
        title: 'Portão Veicular Integrado em Vidro (Correr, Basculante ou Articulado)',
        description:
          'Estrutura metálica reforçada com painéis de vidro incolor, fumê ou refletivo mantendo segurança e harmonia estética da fachada.',
        specs: 'Correr, Basculante ou Articulado · Quadro Reforçado · Vidro Segurança',
        abntRef: 'ABNT NBR 7199:2025 · NBR 6123',
        glassSpec: 'Vidro de segurança laminado ou temperado encaixilhado em quadro perimetral rígido com gaxetas antivibração',
        hardwareSpec: 'Quadro estrutural reforçado em alumínio/aço tratado sob medida, gaxetas EPDM, roldanas de carga ou braços articulados',
        restrictions: 'Infraestrutura civil de trilho, pilares, contrapesos e eventual automação de portão veicular devem ser avaliados e executados com responsável técnico da obra (ART/RRT).',
        technicalDescription: 'Portão veicular em estrutura perimetral fechada com vidros de segurança modulados, mantendo uniformidade estética com o muro de vidro frontal.',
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
    actionBannerEyebrow: 'Simulador Perimetral · Vidraçaria Liderança',
    actionBannerTitle: 'Quer projetar o Muro de Vidro da sua casa?',
    actionBannerDesc:
      'Compare o sistema de fixação e a cor do vidro no simulador e informe a metragem aproximada para avaliação técnica.',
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
    botTitle: 'Simulador de Muro de Vidro Sob Medida',
    botSubtitle:
      'Compare a transparência do vidro e o sistema de colunas na planta e elevação antes de enviar para o orçamento.',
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
    heroTrustTitle: 'Têmpera Industrial Certificada ABNT',
    heroTrustSubtitle: '5x mais resistente que vidro comum · Recortes milimétricos',
    kpis: [
      { value: '5x Mais Forte', label: 'Têmpera Térmica Controlada a 650°C', accent: true },
      { value: '8mm & 10mm', label: 'Espessuras Estruturais Sob Medida' },
      { value: 'Controle Solar', label: 'Opções que Reduzem o Calor da Tarde', accent: true },
      { value: 'Sob Medida', label: 'Medição e Instalação Conferida In Loco' },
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
    catalogEyebrow: 'ESPECIALIDADE 02 · 5 SISTEMAS',
    catalogTitle: 'Soluções em Vidro Temperado e Especiais',
    catalogSubtitle:
      'Compare painéis fixos, fechamentos móveis, sistemas suspensos, peças sob medida e o guia de vidros de segurança NBR 7199:2025.',
    filters: [
      { id: 'todos', label: 'Todas as Soluções (5)' },
      { id: 'residencial', label: 'Fechamentos' },
      { id: 'corporativo', label: 'Peças Avulsas & Guia Técnico' },
    ],
    models: [
      {
        id: 'vt-02-01',
        code: '02.01',
        simVariant: 'controle-solar',
        categories: ['residencial'],
        kicker: '02.01 · Fechamentos',
        title: 'Painéis Fixos Autoportantes sem Caixilho',
        description:
          'Folhas fixas em vidro temperado 8 mm ou 10 mm montadas com perfil U discreto ou botões inox para áreas internas e vãos iluminados.',
        technicalDescription:
          'Fechamento fixo autoportante em vidro temperado lapidado, valorizando luz natural e continuidade visual em halls, escadas, áreas gourmet e divisões internas.',
        specs: 'Temperado 8/10 mm · Perfil U ou Botões Inox · Silicone Neutro',
        abntRef: 'ABNT NBR 7199:2025 · NBR 14698 (Vidro Temperado)',
        glassSpec: 'Vidro temperado 8 mm ou 10 mm (incolor, fumê, verde, bronze ou acidato)',
        hardwareSpec: 'Perfil U discreto em alumínio sob medida ou botões/prolongadores em aço inox 304',
        restrictions: 'Após têmpera industrial a 650°C o vidro não pode ser cortado ou furado; medidas conferidas in loco.*',
      },
      {
        id: 'vt-02-02',
        code: '02.02',
        simVariant: 'gourmet-4folhas',
        categories: ['residencial'],
        kicker: '02.02 · Fechamentos',
        title: 'Portas e Janelas Autoportantes com Ferragens (Correr, Giro 90°, Pivotante, Vai-e-Vem 180°)',
        description:
          'Conjuntos completos em vidro temperado 8 mm ou 10 mm com ferragens de precisão para áreas gourmet, cozinhas e salas integradas.',
        technicalDescription:
          'Sistemas móveis em vidro temperado com furação técnica prévia para fechaduras, puxadores, molas e roldanas, integrando ambientes internos e externos com vedação limpa.',
        specs: 'Temperado 8/10 mm · Ferragens Inox/Alumínio · NBR 7199:2025',
        abntRef: 'ABNT NBR 7199:2025 · NBR 14698 · NBR 10821 (quando aplicável)',
        glassSpec: 'Vidro temperado 8 mm ou 10 mm de segurança com lapidação reta polida',
        hardwareSpec: 'Kits de ferragens em alumínio anodizado/pintado, latão ou aço inox sob medida',
        restrictions: 'Folgas, prumo e esquadro conferidos in loco antes do envio para têmpera industrial.*',
      },
      {
        id: 'vt-02-03',
        code: '02.03',
        simVariant: 'painel-lavanderia',
        categories: ['residencial'],
        kicker: '02.03 · Fechamentos',
        title: 'Sistemas Deslizantes Suspensos e Retráteis Pré-Furados',
        description:
          'Divisões internas e lavanderias com trilho superior leve e roldanas de deslize suave sem barreira no piso.',
        technicalDescription:
          'Painéis suspensos pré-furados em CNC correndo por trilho superior aparente ou embutido, mantendo o piso totalmente livre de degraus entre cozinha, lavanderia e sala.',
        specs: 'Temperado 8/10 mm · Furação CNC · Piso Livre',
        abntRef: 'ABNT NBR 7199:2025 · NBR 14698',
        glassSpec: 'Vidro temperado 8 mm ou 10 mm (incolor, acidato fosco, canelado ou fumê)',
        hardwareSpec: 'Trilho superior reforçado em alumínio ou tubo inox com roldanas blindadas e guia inferior discreta',
        restrictions: 'Exige viga, verga ou estrutura superior resistente para suportar o peso suspenso das folhas.*',
      },
      {
        id: 'vt-02-04',
        code: '02.04',
        simVariant: 'lousa-vidro',
        categories: ['corporativo'],
        kicker: '02.04 · Peças Avulsas',
        title: 'Portinhas de Giro sob Bancada, Tampos, Prateleiras e Aparadores',
        description:
          'Peças sob medida com lapidação diamantada segura, furação técnica e montagem limpa em móveis, lousas e balcões.',
        technicalDescription:
          'Corte sob medida e lapidação reta ou bisotê para tampos de mesa, aparadores, prateleiras, lousas corporativas e portinhas sob pia com acabamento preciso.',
        specs: 'Temperado 6/8/10 mm · Lapidação Diamantada · Sob Medida',
        abntRef: 'ABNT NBR 7199:2025 · NBR 14698',
        glassSpec: 'Vidro temperado 6 mm, 8 mm ou 10 mm (incolor, extra clear, pintado branco ou fumê)',
        hardwareSpec: 'Dobradiças compactas, suportes fenda, prolongadores inox ou apoios em silicone transparente',
        restrictions: 'Recortes para cubas, tomadas ou cantos arredondados definidos por gabarito na medição presencial.*',
      },
      {
        id: 'vt-02-05',
        code: '02.05',
        simVariant: 'controle-solar',
        categories: ['corporativo'],
        kicker: '02.05 · Guia Técnico',
        title: 'Guia Comparativo de Vidros (Temperado, Laminado, Multilaminado, Duplo, Controle Solar e Fosco)',
        description:
          'Orientação técnica para escolher o vidro ideal conforme impacto mecânico, segurança em altura, acústica ou proteção solar.',
        technicalDescription:
          'Cada aplicação exige a composição correta: temperado para resistência mecânica em portas e boxes, laminado para desníveis e coberturas, controle solar para insolação intensa e fosco para privacidade.',
        specs: 'NBR 7199:2025 · Segurança, Controle Solar & Acústica · Especificação VL',
        abntRef: 'ABNT NBR 7199:2025 (Aplicação de Vidros na Construção Civil)',
        glassSpec: 'Temperado, Laminado (PVB), Temperado-Laminado, Multilaminado, Duplo/Insulado, Controle Solar e Acidato',
        hardwareSpec: 'Compatibilização de espessura e ferragens definida na avaliação técnica de cada vão',
        restrictions: 'Atenção normativa: vidro aramado não é classificado como vidro de segurança pela ABNT NBR 7199:2025.',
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
    actionBannerEyebrow: 'Simulador & Orçamento Direto',
    actionBannerTitle: 'Precisa de vidro temperado sob medida?',
    actionBannerDesc:
      'Vidro temperado e vidros especiais sob medida com medição presencial e instalação pela Vidraçaria Liderança em Umuarama e região.',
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
    botTitle: 'Simulador de Vidro Temperado Sob Medida',
    botSubtitle:
      'Teste a abertura das folhas, escolha a cor do vidro e leve a configuração para o orçamento.',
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
    catalogEyebrow: 'ESPECIALIDADE 03 · 5 SISTEMAS',
    catalogTitle: 'Espelhos para Banheiros, Salas, Closets e Comércio',
    catalogSubtitle:
      'Compare espelhos colados com adesivo neutro, painéis de parede inteira, modelos com LED, revestimento em marcenaria e cortes especiais conforme NBR 15198.',
    filters: [
      { id: 'todos', label: 'Todos os Modelos (5)' },
      { id: 'led', label: 'Parede & Iluminados' },
      { id: 'paineis', label: 'Móveis e Especiais' },
    ],
    models: [
      {
        id: 'esp-03-01',
        code: '03.01',
        simVariant: 'painel-bronze',
        categories: ['led'],
        kicker: '03.01 · Parede',
        title: 'Fixo Colado Oculto na Parede (Prata, Fumê ou Bronze)',
        description:
          'Colagem técnica com adesivo de cura neutra próprio para espelhos em bancadas, lavabos e salas sem ferragens aparentes.',
        technicalDescription:
          'Aplicação limpa em cordões verticais com cola neutra anti-manchas, evitando retenção de umidade atrás da peça e preservando a camada refletiva em banheiros e lavabos.',
        specs: 'Espelho 4/5 mm · Cola Neutra NBR 15198 · Prata, Fumê ou Bronze',
        abntRef: 'ABNT NBR 15198 (Espelhos de Prata — Beneficiamento e Instalação)',
        glassSpec: 'Espelho cristal livre de cobre (copper-free) 4 mm ou 5 mm em Prata, Bronze ou Fumê',
        hardwareSpec: 'Adesivo/silicone exclusivamente de cura neutra + fita dupla-face técnica de apoio',
        restrictions: 'Proibido uso de silicone ácido; requer parede nivelada, seca e isenta de infiltração.',
      },
      {
        id: 'esp-03-02',
        code: '03.02',
        simVariant: 'closet-academia',
        categories: ['led'],
        kicker: '03.02 · Parede',
        title: 'Parede Inteira e Painéis de Academia (Juntas Visíveis)',
        description:
          'Grandes panos modulados com lapidação precisa para academias, estúdios, salões de beleza e salas de jantar.',
        technicalDescription:
          'Modulação sob medida com bordas lapidadas e juntas alinhadas para cobrir paredes amplas sem distorção óptica, com opção de película protetora traseira.',
        specs: 'Espelho 5/6 mm · Reflexo Sem Distorção · Fixação Neutra Segura',
        abntRef: 'ABNT NBR 15198 · NBR 7199:2025',
        glassSpec: 'Espelho cristal 5 mm ou 6 mm lapidado com opção de película de segurança traseira',
        hardwareSpec: 'Adesivo de cura neutra em cordões verticais + perfil de apoio inferior quando aplicável',
        restrictions: 'Dimensionamento dos módulos respeita acesso de transporte e planicidade da parede conferida in loco.',
      },
      {
        id: 'esp-03-03',
        code: '03.03',
        simVariant: 'led-redondo',
        categories: ['led'],
        kicker: '03.03 · Iluminados e Molduras',
        title: 'Fixo com Botões Inox, Moldura ou Iluminação LED Traseira',
        description:
          'Retroiluminação LED 3000K/4000K/6000K com efeito flutuante, botões em aço inox ou moldura slim sob medida.',
        technicalDescription:
          'Chassi traseiro em alumínio com fita LED de alta densidade e fonte blindada, proporcionando luz indireta uniforme sem pontos aparentes em lavabos e suítes.',
        specs: 'Espelho 4/5 mm · LED 3000K/4000K/6000K · Efeito Flutuante',
        abntRef: 'ABNT NBR 15198',
        glassSpec: 'Espelho cristal 4 mm ou 5 mm lapidado ou bisotado (Prata, Bronze ou Fumê)',
        hardwareSpec: 'Chassi traseiro em alumínio, fita LED + fonte bivolt, botões inox ou moldura slim',
        restrictions: 'Requer ponto elétrico previsto na parede pelo eletricista da obra antes da instalação.',
      },
      {
        id: 'esp-03-04',
        code: '03.04',
        simVariant: 'closet-academia',
        categories: ['paineis'],
        kicker: '03.04 · Móveis e Especiais',
        title: 'Revestimento em Portas Móveis de Guarda-Roupa e Marcenaria',
        description:
          'Corte sob medida com adesivação neutra segura e opção de película protetora traseira para portas deslizantes e de giro.',
        technicalDescription:
          'Recorte milimétrico acompanhando puxadores e perfis de marcenaria com adesivo neutro compatível e proteção traseira contra estilhaçamento em portas móveis.',
        specs: 'Espelho 4 mm · Película Traseira Opcional · Marcenaria Sob Medida',
        abntRef: 'ABNT NBR 15198 · NBR 7199:2025',
        glassSpec: 'Espelho 4 mm (Prata, Bronze ou Fumê) com película de segurança no verso recomendada',
        hardwareSpec: 'Adesivo de cura neutra + fita estrutural compatível com MDF/madeira',
        restrictions: 'A estrutura e as roldanas/dobradiças do móvel devem suportar o peso adicional do espelho.',
      },
      {
        id: 'esp-03-05',
        code: '03.05',
        simVariant: 'organico',
        categories: ['paineis'],
        kicker: '03.05 · Móveis e Especiais',
        title: 'Espelho Basculante / Articulado de Parede e Mosaico Geométrico',
        description:
          'Peças inclináveis para acessibilidade/penteadeiras e composições geométricas bisotadas ou orgânicas em corte CNC.',
        technicalDescription:
          'Espelhos articulados com suporte regulável para acessibilidade (NBR 9050) e composições decorativas orgânicas, em arco ou mosaicos bisotados sob medida.',
        specs: 'Suporte Articulado ou CNC · Borda Polida/Bisotê · Sob Medida',
        abntRef: 'ABNT NBR 15198 · NBR 9050 (quando aplicável a acessibilidade)',
        glassSpec: 'Espelho 4 mm ou 5 mm em corte CNC reto, arco, orgânico ou mosaico bisotado',
        hardwareSpec: 'Suportes basculantes em aço inox/alumínio ou colagem neutra em mosaicos',
        restrictions: 'Gabaritos de recortes orgânicos, arandelas e tomadas conferidos na medição presencial.',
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
    actionBannerEyebrow: 'Simulador de Espelhos',
    actionBannerTitle: 'Quer um espelho sob medida com acabamento impecável?',
    actionBannerDesc:
      'Espelhos lapidados, bisotados ou com iluminação LED instalados exclusivamente com fixação neutra NBR 15198 em Umuarama e região.',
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
    botTitle: 'Simulador de Espelhos & LED Sob Medida',
    botSubtitle:
      'Visualize o efeito da luz LED e da cor do espelho em tempo real antes de incluir no orçamento.',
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
    catalogEyebrow: 'ESPECIALIDADE 04 · 6 SISTEMAS',
    catalogTitle: 'Modelos de Fechamento de Sacada e Varanda',
    catalogSubtitle:
      'Abra qualquer sistema para conferir recolhimento em 90°, requisitos ABNT NBR 16259 e solicitar orçamento.',
    filters: [
      { id: 'todos', label: 'Todos os Sistemas (6)' },
      { id: 'retratil', label: 'Cortina Europeia' },
      { id: 'deslizante', label: 'Deslizante Paralelo & Especiais' },
    ],
    models: [
      {
        id: 'sac-04-01',
        code: '04.01',
        simVariant: 'cortina-90',
        categories: ['retratil'],
        kicker: '04.01 · Cortina Europeia',
        title: 'Cortina Europeia Unilateral — Puxa, Vira 90° e Empilha (3 a 15+ painéis)',
        description:
          'Envidraçamento panorâmico onde cada folha desliza e gira 90° em um único canto de estacionamento, liberando quase 100% da varanda.',
        specs: 'Vidro 8/10mm · 3 a 15+ painéis · Giro 90° Unilateral',
      },
      {
        id: 'sac-04-02',
        code: '04.02',
        simVariant: 'sem-roldana',
        categories: ['retratil'],
        kicker: '04.02 · Cortina Europeia',
        title: 'Cortina Europeia Bilateral — Abertura Central em 2 Cantos (4 a 15+ painéis)',
        description:
          'Abertura dividida ao centro recolhendo simultaneamente para os dois cantos laterais em grandes sacadas de apartamentos.',
        specs: '4 a 15+ painéis · Abertura Central · Empilhamento em 2 Cantos',
      },
      {
        id: 'sac-04-03',
        code: '04.03',
        simVariant: 'cortina-90',
        categories: ['retratil'],
        kicker: '04.03 · Cortina Europeia',
        title: 'Cortina de Vidro em L, U ou Curva',
        description:
          'Trilhos usinados para contornar quinas em 90°, varandas em U ou sacadas curvas mantendo o recolhimento contínuo das folhas.',
        specs: 'Traçado L, U ou Curvo · Veda-Frestas · Padrão Condominial',
      },
      {
        id: 'sac-04-04',
        code: '04.04',
        simVariant: 'roll-door',
        categories: ['deslizante'],
        kicker: '04.04 · Deslizante Paralelo',
        title: 'Deslizante Paralelo Multi-Trilhos — Sem Giro 90° (2 a 6+ painéis)',
        description:
          'Folhas correm paralelamente em múltiplos trilhos sem invadir o interior da sacada, ideal quando há móveis próximos ao guarda-corpo.',
        specs: '2 a 6+ painéis · Sem Giro Interno · Multi-Trilhos',
      },
      {
        id: 'sac-04-05',
        code: '04.05',
        simVariant: 'roll-door',
        categories: ['deslizante'],
        kicker: '04.05 · Deslizante Paralelo',
        title: 'Sistemas com Roldanas Aparentes vs. Trilho Embutido',
        description:
          'Escolha entre destaque estético das roldanas aparentes em aço inox ou perfil de trilho embutido no teto e peitoril.',
        specs: 'Inox 304 ou Embutido · Deslize Leve · Vedação Dupla',
      },
      {
        id: 'sac-04-06',
        code: '04.06',
        simVariant: 'solar-sacada',
        categories: ['deslizante'],
        kicker: '04.06 · Projetos Especiais',
        title: 'Sacadas Especiais / Pé-Direito Duplo',
        description:
          'Dimensionamento especial de espessura e pressão de vento (ABNT NBR 6123) com opção de controle solar para grandes alturas.',
        specs: 'Pé-Direito Duplo · Laminado / Controle Solar · NBR 6123',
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
    actionBannerEyebrow: 'Simulador de Sacadas',
    actionBannerTitle: 'Quer fechar sua sacada seguindo o padrão do condomínio?',
    actionBannerDesc:
      'Teste o recolhimento das folhas no simulador e informe as dimensões aproximadas para avaliação técnica e orçamento.',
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
    botTitle: 'Simulador de Sacada Panorâmica Sob Medida',
    botSubtitle:
      'Arraste o controle de abertura para ver as folhas estacionando em 90° ou deslizando no Roll Door e envie para o orçamento.',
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
    catalogEyebrow: 'ESPECIALIDADE 05 · 6 SISTEMAS',
    catalogTitle: 'Soluções para Escadas, Mezaninos, Sacadas e Piscinas',
    catalogSubtitle:
      'Compare a fixação embutida, por botões laterais ou por torres de inox diretamente no diagrama técnico de cada modelo.',
    filters: [
      { id: 'todos', label: 'Todos os Modelos (6)' },
      { id: 'escadas', label: 'Autoportante & Torres' },
      { id: 'externo', label: 'Encaixilhado e Acessórios' },
    ],
    models: [
      {
        id: 'gc-05-01',
        code: '05.01',
        simVariant: 'embutido',
        categories: ['escadas'],
        kicker: '05.01 · Autoportante',
        title: 'Autoportante com Perfil U Embutido no Piso',
        description:
          'Fixação estrutural oculta sob o piso acabado para máxima pureza visual em mezaninos, sacadas e varandas contemporâneas.',
        specs: 'Laminado 12mm · Perfil Oculto no Piso · Sem Colunas',
      },
      {
        id: 'gc-05-02',
        code: '05.02',
        simVariant: 'embutido',
        categories: ['escadas'],
        kicker: '05.02 · Autoportante',
        title: 'Autoportante com Perfil U Aparente Sobreposto',
        description:
          'Calha estrutural contínua fixada diretamente sobre a laje ou mureta pronta, dispensando recortes profundos no piso.',
        specs: 'Laminado 10/12mm · Base Sobreposta · Montagem Rápida',
      },
      {
        id: 'gc-05-03',
        code: '05.03',
        simVariant: 'torres',
        categories: ['escadas'],
        kicker: '05.03 · Botões e Torres',
        title: 'Fixação Pontual por Botões / Spigots na Base',
        description:
          'Pinças ou spigots em aço inox 304 ancorados no piso deixando vão de drenagem abaixo do vidro para decks e piscinas.',
        specs: 'Inox 304 · Drenagem Livre · Ideal p/ Piscinas',
      },
      {
        id: 'gc-05-04',
        code: '05.04',
        simVariant: 'botoes',
        categories: ['escadas'],
        kicker: '05.04 · Botões e Torres',
        title: 'Fixação Lateral ou Frontal por Torres / Pinças (Standoff)',
        description:
          'Prolongadores maciços fixados na lateral da viga da escada ou face frontal da laje sem roubar largura de circulação.',
        specs: 'Laminado 10/12mm · Botões Inox 304 · Escadas',
      },
      {
        id: 'gc-05-05',
        code: '05.05',
        simVariant: 'colunas-corrimao',
        categories: ['externo'],
        kicker: '05.05 · Encaixilhado e Acessórios',
        title: 'Encaixilhado (Gradil / Montantes + Corrimão), Inox ou Alumínio sem Vidro',
        description:
          'Estrutura com montantes e corrimão superior em aço inox 304 ou alumínio pintado (com vidro laminado ou gradil tubular).',
        specs: 'Laminado 8/10mm ou Gradil · Corrimão Integrado · Alta Rigidez',
      },
      {
        id: 'gc-05-06',
        code: '05.06',
        simVariant: 'colunas-corrimao',
        categories: ['externo'],
        kicker: '05.06 · Encaixilhado e Acessórios',
        title: 'Portinhola Móvel Integrada (Giro 90° com Mola e Trava)',
        description:
          'Portão de acesso em vidro laminado ou temperado com mola de fechamento e trava de segurança para piscinas, escadas e sacadas.',
        specs: 'Giro 90° · Trava de Segurança · Proteção Infantil/Pet',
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
    actionBannerEyebrow: 'Simulador de Guarda-Corpo',
    actionBannerTitle: 'Proteja sua escada, sacada ou piscina com segurança real',
    actionBannerDesc:
      'Compare os sistemas de fixação no simulador, informe o comprimento linear e leve para avaliação técnica e orçamento.',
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
    botTitle: 'Simulador de Guarda-Corpo ABNT NBR 14718',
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
      '16 sistemas de abertura sob medida em vidro temperado e esquadrias de alumínio para integrar ambientes residenciais e comerciais.',
    heroCtaLabel: 'Simular projeto',
    heroTrustTitle: 'Vidro Temperado NBR 14698 & ABNT NBR 7199',
    heroTrustSubtitle: 'Medição técnica in loco e ferragens de precisão',
    kpis: [
      { value: '16 Sistemas', label: 'Aberturas Sob Medida (06.01 a 06.16)', accent: true },
      { value: 'NBR 14698', label: 'Vidro Temperado de Segurança Certificado' },
      { value: 'NBR 7199', label: 'Conformidade Técnica em Portas e Vãos', accent: true },
      { value: 'In loco', label: 'Medição Presencial e Ferragens de Precisão' },
    ],
    safetyBadge: 'Conformidade ABNT NBR 7199 & NBR 14698',
    safetyRightLabel: '16 Modelos Sob Medida',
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
        code: '03 · PIVOTANTE, GIRO 90° & VAI-E-VEM',
        title: 'Molas Hidráulicas, Dobradiças e Ferragens',
        badge: 'Entradas & Alto Fluxo',
        subtitle:
          'Portas de giro 90° (com ou sem visor lateral), pivotantes de eixo deslocado, vai-e-vem 180°, portinhas sob bancada e porta em ACM com visor.',
        highlights: [
          'Molas hidráulicas de piso calibradas ao peso da folha',
          'Sistemas osciloparalelo com vedação multiponto',
          'Portas articuladas/camarão e ACM com visor de vidro',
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
    catalogEyebrow: 'ESPECIALIDADE 06 · 16 SISTEMAS',
    catalogTitle: 'Sistemas de Abertura e Modelos de Portas',
    catalogSubtitle:
      'Soluções de engenharia sob medida em vidro temperado e esquadrias de alumínio.',
    filters: [
      { id: 'todos', label: 'Todos os Modelos (16)' },
      { id: 'correr', label: 'Correr & Telescópica' },
      { id: 'suspenso', label: 'Roll Door & HSW' },
      { id: 'giro', label: 'Giro, Pivotante & Bancada' },
      { id: 'especiais', label: 'Camarão, Osciloparalela & ACM' },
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
        simVariant: 'giro-visor',
        categories: ['giro'],
        kicker: '06.10 · Abrir / Giro 90° com Visor Fixo Lateral (1F + 1M)',
        title: 'Abrir / Giro 90° com Visor Fixo Lateral (1F + 1M)',
        technicalDescription:
          'Folha de giro articulada por dobradiças laterais acoplada a painel fixo lateral (1F + 1M), permitindo entrada de luz e ajuste perfeito ao vão total.',
        description:
          'Combina boa vedação da porta de giro com iluminação extra e alinhamento para vãos intermediários de casas e escritórios.',
        specs: '1F + 1M · Dobradiças laterais · Visor fixo integrado',
        imageAlt:
          'Porta de abrir giro 90° com visor fixo lateral (1F + 1M) em vidro temperado sob medida.',
        abntRef: 'ABNT NBR 7199 & NBR 14698',
        glassSpec: 'Vidro temperado 8 mm ou 10 mm com perfil U estrutural no painel fixo lateral',
        hardwareSpec: 'Dobradiças laterais reforçadas, puxador inox ou fechadura com chave e perfil batedor',
        restrictions:
          'Exige arco livre equivalente à largura da folha móvel para abertura em 90° sem interferir com móveis internos.',
      },
      {
        id: 'por-06-11',
        code: '06.11',
        simVariant: 'pivotante',
        categories: ['giro'],
        kicker: '06.11 · Porta Pivotante (1 ou 2 folhas)',
        title: 'Pivotante (1 ou 2 folhas em eixo vertical deslocado ou central)',
        technicalDescription:
          'Gira em torno de pinos superior e inferior recuados da borda; suporta portas amplas e monumentais, considerando o avanço da borda traseira ao abrir.',
        description:
          'Presença arquitetônica para entradas principais e grandes dimensões, com giro suave e puxador vertical em aço inox.',
        specs: 'Eixo vertical deslocado ou central · 1 ou 2 folhas · Puxador inox',
        imageAlt:
          'Porta pivotante em vidro temperado com eixo vertical deslocado e puxador vertical em aço inox.',
        abntRef: 'ABNT NBR 7199 & NBR 14698',
        glassSpec: 'Vidro temperado 10 mm ou 12 mm ou folha estruturada em esquadrias de alumínio sob medida',
        hardwareSpec: 'Pivôs superior/inferior ou mola hidráulica de piso calibrada e puxador tubular vertical em aço inox',
        restrictions:
          'O recuo do eixo reduz levemente o vão útil livre de passagem e projeta a borda traseira da folha para o lado oposto ao giro.',
      },
      {
        id: 'por-06-12',
        code: '06.12',
        simVariant: 'vai-e-vem',
        categories: ['giro'],
        kicker: '06.12 · Vai-e-Vem / Giro Bidirecional 180°',
        title: 'Vai-e-Vem / Giro Bidirecional 180° (1 ou 2 folhas)',
        technicalDescription:
          'Pivô ou mola hidráulica de piso permite empurrar a folha nos dois sentidos com retorno controlado à posição fechada.',
        description:
          'Agilidade para passagens de fluxo constante em clínicas, comércios e cozinhas onde se circula com as mãos ocupadas.',
        specs: 'Giro 180° bidirecional · Mola hidráulica de piso · Retorno suave',
        imageAlt:
          'Porta vai-e-vem com giro bidirecional 180° e mola hidráulica de piso para circulação comercial.',
        abntRef: 'ABNT NBR 7199 & NBR 14698',
        glassSpec: 'Vidro temperado 10 mm com cantos e furações CNC de alta precisão',
        hardwareSpec: 'Mola hidráulica embutida no piso com regulagem de velocidade/fechamento e parada opcional a 90°',
        restrictions:
          'Exige recorte técnico no piso para caixa da mola hidráulica (verificar tubulações sob o contrapiso) e folgas técnicas de giro bidirecional.',
      },
      {
        id: 'por-06-13',
        code: '06.13',
        simVariant: 'portinha-bancada',
        categories: ['giro'],
        kicker: '06.13 · Portinhas de Giro sob Bancada / Balcão',
        title: 'Portinhas de Giro sob Bancada / Balcão (0F+1M ou 0F+2M)',
        technicalDescription:
          'Folhas compactas em vidro temperado 8 mm com dobradiças pequenas de pressão ou eixo pivô para fechar vãos sob pias, áreas gourmet e balcões.',
        description:
          'Acabamento limpo e resistente à umidade sob bancadas de cozinha, banheiros e churrasqueiras em alvenaria ou pedra.',
        specs: '0F+1M ou 0F+2M · Dobradiças compactas · Resistente à umidade',
        imageAlt:
          'Portinhas de giro sob bancada e balcão em vidro temperado sob medida com dobradiças compactas.',
        abntRef: 'ABNT NBR 7199 & NBR 14698',
        glassSpec: 'Vidro temperado 8 mm incolor, fumê ou jateado com bordas lapidadas',
        hardwareSpec: 'Dobradiças compactas inox/latão cromado, puxador ponto ou cava e fecho magnético ou trinco',
        restrictions:
          'Conferir prumo interno do vão sob a pedra da bancada e pontos hidráulicos ou sifão antes da furação das dobradiças.',
      },
      {
        id: 'por-06-14',
        code: '06.14',
        simVariant: 'articulada-camarao',
        categories: ['especiais'],
        kicker: '06.14 · Articulada / Camarão / Sanfonada (2 a 8+ folhas)',
        title: 'Articulada / Camarão / Sanfonada (de 2 até 6 ou 8+ folhas)',
        technicalDescription:
          'Folhas ligadas em zigue-zague que dobram para um lado (unilateral) ou para ambos os lados (bilateral), exigindo recuo lateral compatível ao pacote dobrado.',
        description:
          'Abertura dobrável em sanfona que libera quase toda a largura da área gourmet ou passagem, ajustando a quantidade de folhas ao tamanho do vão.',
        specs: '2 a 6 ou 8+ folhas · Unilateral ou bilateral · Dobra em zigue-zague',
        imageAlt:
          'Porta articulada camarão sanfonada em vidro e alumínio dobrando em zigue-zague para área gourmet.',
        abntRef: 'ABNT NBR 7199, NBR 14698 & NBR 10821',
        glassSpec: 'Vidro temperado ou encaixilhado em esquadrias de alumínio sob medida conforme projeto',
        hardwareSpec: 'Dobradiças articuladas de alta resistência, carros guia superiores e fechos multiponto',
        restrictions:
          'As folhas dobradas ocupam espessura lateral de estacionamento (não atinge 100% literal do vão) e requerem espaço livre perpendicular ao trilho.',
      },
      {
        id: 'por-06-15',
        code: '06.15',
        simVariant: 'osciloparalela',
        categories: ['especiais'],
        kicker: '06.15 · Osciloparalela (1F+1M)',
        title: 'Osciloparalela (1F + 1M)',
        technicalDescription:
          'Um comando na maçaneta inclina o topo da folha para ventilação segura; outro afasta a folha para correr paralelamente sobre o painel fixo com vedação multiponto.',
        description:
          'Une alta vedação térmica e acústica de porta de giro com a praticidade de correr paralela sem invadir totalmente a sala.',
        specs: '1F + 1M · Ventilação tombante + correr paralelo · Vedação multiponto',
        imageAlt:
          'Porta osciloparalela (1F + 1M) com inclinação superior para ventilação e deslizamento paralelo vedado.',
        abntRef: 'ABNT NBR 10821 & NBR 7199',
        glassSpec: 'Vidro laminado, temperado ou duplo insulado em esquadrias de alumínio sob medida conforme projeto',
        hardwareSpec: 'Kit osciloparalelo multiponto com guarnições EPDM perimetrais e maçaneta de comando duplo',
        restrictions:
          'Melhora expressivamente a atenuação térmica e sonora conforme vidro e vedação, sem prometer isolamento acústico absoluto (100%); exige espaço frontal mínimo para projeção paralela.',
      },
      {
        id: 'por-06-16',
        code: '06.16',
        simVariant: 'acm-persiana',
        categories: ['especiais'],
        kicker: '06.16 · Porta em ACM com Visor / Persiana Integrada',
        title: 'Porta em ACM com Visor de Vidro e Porta com Persiana Integrada',
        technicalDescription:
          'Folha pivotante ou de giro revestida em ACM resistente à abrasão do toque diário (com ou sem visor de vidro), ou porta em esquadria de alumínio com persiana integrada no caixilho.',
        description:
          'Privacidade e visual contemporâneo na entrada social: escolha entre porta imponente em ACM com visor ou controle de luminosidade com persiana integrada.',
        specs: 'ACM com visor de vidro · Esquadria com persiana integrada',
        imageAlt:
          'Porta em ACM com visor de vidro e porta em esquadria de alumínio com persiana integrada.',
        abntRef: 'ABNT NBR 10821 & NBR 7199',
        glassSpec: 'Visor em vidro temperado/laminado ou esquadrias de alumínio sob medida com persiana integrada',
        hardwareSpec: 'Estrutura interna reforçada, fechadura multiponto ou eletrônica preparada, puxador inox e recolhedor manual na persiana',
        restrictions:
          'Avaliar abertura útil, sentido do giro e posicionamento do recolhedor manual da persiana durante a medição técnica in loco.',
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
        title: '06.11 · Porta Pivotante com Puxador Inox',
        description:
          'Presença arquitetônica para entradas principais com giro equilibrado e ferragens de precisão.',
        footerMeta: 'Alto Padrão',
      },
    ],
    actionBannerEyebrow: 'Simulador de Portas Sob Medida',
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
    botTitle: 'Simulador de Portas de Vidro Sob Medida',
    botSubtitle:
      'Selecione um dos 16 sistemas de abertura, simule o vão e envie sua seleção para avaliação e medição in loco.',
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
      { value: '2 e 4 Folhas', label: 'Janelas Temperadas 8mm & Esquadrias', accent: true },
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
          'Trava batedor segura ao fechar',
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
    catalogEyebrow: 'ESPECIALIDADE 07 · 18 SISTEMAS',
    catalogTitle: 'Escolha o Tipo de Abertura para Cada Ambiente',
    catalogSubtitle:
      'Compare os 18 sistemas de janelas (fixas, de correr, maxim-ar, basculante, oscilobatente, venezianas e acústicas) conforme NBR 10821 e NBR 7199:2025.',
    filters: [
      { id: 'todos', label: 'Todos os Modelos (18)' },
      { id: 'novas', label: 'Fixas & De Correr' },
      { id: 'troca', label: 'Ventilação, Especiais & Acústica' },
    ],
    models: [
      {
        id: 'jan-07-01',
        code: '07.01',
        simVariant: 'troca-acustica',
        categories: ['novas'],
        kicker: '07.01 · Fixas',
        title: 'Fixa Retangular (1F) e Bandeira Fixa Superior',
        description:
          'Vão iluminado fixo em vidro temperado ou laminado com perfil perimetral slim para salas, escadas e fachadas.',
        specs: 'Temperado/Laminado · Vedação EPDM · Sob Medida',
        abntRef: 'ABNT NBR 10821 · NBR 7199:2025 · NBR 6123',
        glassSpec: 'Vidro temperado 8 mm ou laminado de segurança (incolor, fumê, verde ou controle solar)',
        hardwareSpec: 'Esquadria de alumínio sob medida com guarnições EPDM e vedação neutra UV',
        restrictions: 'Vãos elevados ou de grande área têm espessura dimensionada conforme pressão de vento (NBR 6123).*',
      },
      {
        id: 'jan-07-02',
        code: '07.02',
        simVariant: 'troca-acustica',
        categories: ['novas'],
        kicker: '07.02 · Fixas',
        title: 'Fixa Especial / Geométrica (Arco, Triangular, Trapezoidal, Óculo)',
        description:
          'Envidraçamento sob medida acompanhando inclinações de telhado, empenas triangulares, arcos ou vãos circulares.',
        specs: 'Recorte Geométrico · Medição Presencial · Esquadria Sob Medida',
        abntRef: 'ABNT NBR 10821 · NBR 7199:2025 · NBR 6123',
        glassSpec: 'Vidro temperado ou laminado cortado por gabarito/CNC no formato do vão',
        hardwareSpec: 'Perfis de alumínio sob medida com calandramento ou corte em ângulo',
        restrictions: 'Exige conferência de gabarito físico no vão pronto antes da fabricação do vidro.*',
      },
      {
        id: 'jan-07-03',
        code: '07.03',
        simVariant: 'correr-4f',
        categories: ['novas'],
        kicker: '07.03 · De Correr',
        title: 'Correr 2 Folhas (1F + 1M ou 2M paralelas)',
        description:
          'Sistema versátil em vidro temperado 8 mm ou esquadria de alumínio sob medida para quartos, escritórios e cozinhas.',
        specs: '1F+1M ou 2M Paralelas · Trilho Drenado · Fecho Seguro',
        abntRef: 'ABNT NBR 10821 · NBR 7199:2025 · NBR 6123',
        glassSpec: 'Vidro temperado 8 mm ou laminado conforme especificação do projeto',
        hardwareSpec: 'Trilho duplo drenado em alumínio sob medida, roldanas duplas e fecho bate-fecha',
        restrictions: 'Vão livre de ventilação de ~50% da largura total; drenagem inferior protegida contra infiltrações.*',
      },
      {
        id: 'jan-07-04',
        code: '07.04',
        simVariant: 'correr-4f',
        categories: ['novas'],
        kicker: '07.04 · De Correr',
        title: 'Correr 3 Folhas (2F + 1M ou 1F + 2M telescópica)',
        description:
          'Proporciona abertura ampla sem invadir o ambiente com opção telescópica em pistas paralelas para maior ventilação.',
        specs: '2F+1M ou 1F+2M Telescópica · Deslize Suave · Ventilação Ampla',
        abntRef: 'ABNT NBR 10821 · NBR 7199:2025 · NBR 6123',
        glassSpec: 'Vidro temperado 8 mm ou laminado sob medida',
        hardwareSpec: 'Trilho triplo ou duplo em alumínio sob medida com roldanas blindadas e escovas',
        restrictions: 'Na versão 1F+2M telescópica amplia a área ventilada para ~66% do vão sem invadir cortinas.*',
      },
      {
        id: 'jan-07-05',
        code: '07.05',
        simVariant: 'correr-4f',
        categories: ['novas'],
        kicker: '07.05 · De Correr',
        title: 'Correr 4 Folhas (2F + 2M ou 4M)',
        description:
          'Abertura central simétrica clássica para salas e dormitórios com trilhos de alumínio de alta estanqueidade.',
        specs: 'Temperado 8 mm · 2F+2M ou 4M · Drenagem Integrada',
        abntRef: 'ABNT NBR 10821 · NBR 7199:2025 · NBR 6123',
        glassSpec: 'Vidro temperado 8 mm ou laminado (incolor, verde, fumê ou controle solar)',
        hardwareSpec: 'Trilhos drenados com fecho central e escovas perimetrais de vedação',
        restrictions: 'Dimensões máximas por folha respeitam limites de carga das roldanas e ação do vento.*',
      },
      {
        id: 'jan-07-06',
        code: '07.06',
        simVariant: 'correr-4f',
        categories: ['novas'],
        kicker: '07.06 · De Correr',
        title: 'Correr 6 Folhas (4F + 2M, 3F + 3M ou 2F + 4M telescópica)',
        description:
          'Solução para grandes vãos panorâmicos em salas e áreas gourmet mantendo roldanas equilibradas e trilho multi-pistas.',
        specs: 'Grandes Vãos · Multi-Trilhos · Esquadria Reforçada',
        abntRef: 'ABNT NBR 10821 · NBR 7199:2025 · NBR 6123',
        glassSpec: 'Vidro temperado 8/10 mm ou laminado de controle solar',
        hardwareSpec: 'Esquadria de alumínio sob medida com trilho reforçado e roldanas de alta carga',
        restrictions: 'Requer peitoril nivelado e largura suficiente de verga para acomodar pistas paralelas.*',
      },
      {
        id: 'jan-07-07',
        code: '07.07',
        simVariant: 'maxim-ar',
        categories: ['troca'],
        kicker: '07.07 · Ventilação e Oscilantes',
        title: 'Abrir / Giro Vertical (1 ou 2 folhas, para dentro ou para fora)',
        description:
          'Permite abertura completa de até 100% da área útil do vão com vedação perimetral por compressão.',
        specs: '1 ou 2 Folhas · Vedação EPDM · Ventilação Máxima',
        abntRef: 'ABNT NBR 10821 · NBR 7199:2025',
        glassSpec: 'Vidro temperado ou laminado conforme especificação do ambiente',
        hardwareSpec: 'Dobradiças reforçadas em alumínio/inox e cremone de fechamento por pressão',
        restrictions: 'Considerar espaço livre de giro interno ou externo sem colisão com móveis ou cortinas.*',
      },
      {
        id: 'jan-07-08',
        code: '07.08',
        simVariant: 'maxim-ar',
        categories: ['troca'],
        kicker: '07.08 · Ventilação e Oscilantes',
        title: 'Maxim-ar (Projetante Deslizante)',
        description:
          'Projeção externa sobre braços articulados em aço inox, liberando o espaço interno para cortinas e bancadas.',
        specs: 'Braços Inox · Vedação por Compressão · Limitador 250 mm em Altura',
        abntRef: 'ABNT NBR 10821 · NBR 7199:2025',
        glassSpec: 'Vidro temperado 6/8 mm ou laminado (incolor, mini-boreal, acidato ou fumê)',
        hardwareSpec: 'Braços articulados em aço inox 304, alavanca de comando e gaxetas EPDM',
        restrictions: 'Em pavimentos elevados, aplicar limitador de abertura de até 250 mm conforme critérios de segurança da NBR 10821.',
      },
      {
        id: 'jan-07-09',
        code: '07.09',
        simVariant: 'maxim-ar',
        categories: ['troca'],
        kicker: '07.09 · Ventilação e Oscilantes',
        title: 'Projetante de Topo',
        description:
          'Articulação fixa na parte superior abrindo a base para fora, indicada para banheiros, escadas e claraboias laterais.',
        specs: 'Articulação Superior · Aço Inox · Limitador 250 mm em Altura',
        abntRef: 'ABNT NBR 10821 · NBR 7199:2025',
        glassSpec: 'Vidro temperado ou laminado sob medida',
        hardwareSpec: 'Dobradiças superiores e braços limitadores em aço inox com fecho de pressão',
        restrictions: 'Em pavimentos superiores ou áreas sobre circulação, deve respeitar limitador de abertura de até 250 mm (NBR 10821).',
      },
      {
        id: 'jan-07-10',
        code: '07.10',
        simVariant: 'basculante',
        categories: ['troca'],
        kicker: '07.10 · Ventilação e Oscilantes',
        title: 'De Tombar (Tombamento Interno)',
        description:
          'A folha inclina o topo suavemente para o interior garantindo ventilação constante sem projeção na fachada externa.',
        specs: 'Tombamento Interno · Limite de Segurança · Fachada Limpa',
        abntRef: 'ABNT NBR 10821 · NBR 7199:2025',
        glassSpec: 'Vidro temperado ou laminado sob medida',
        hardwareSpec: 'Dobradiças inferiores, limitador de abertura interno e fecho superior',
        restrictions: 'Sem projeção externa na calçada ou divisa; verificar recuo de cortinas internas.*',
      },
      {
        id: 'jan-07-11',
        code: '07.11',
        simVariant: 'basculante',
        categories: ['troca'],
        kicker: '07.11 · Ventilação e Oscilantes',
        title: 'Basculante (1 folha ou múltiplos módulos acoplados)',
        description:
          'Acionamento leve por alavanca lateral ou haste para vãos altos em áreas de serviço, banheiros e depósitos.',
        specs: '1 ou Múltiplos Módulos · Temperado 8 mm · Limitador 250 mm em Altura',
        abntRef: 'ABNT NBR 10821 · NBR 7199:2025',
        glassSpec: 'Vidro temperado 6/8 mm (incolor, mini-boreal, acidato ou fumê)',
        hardwareSpec: 'Pivôs laterais, haste de comando em alumínio/inox e vedação perimetral',
        restrictions: 'Em pavimentos elevados, observar limitador de abertura de até 250 mm conforme critérios da NBR 10821.',
      },
      {
        id: 'jan-07-12',
        code: '07.12',
        simVariant: 'basculante',
        categories: ['troca'],
        kicker: '07.12 · Ventilação e Oscilantes',
        title: 'Pivotante Vertical e Reversível',
        description:
          'Gira em torno de eixo vertical central facilitando a limpeza das duas faces do vidro pelo interior do ambiente.',
        specs: 'Eixo Vertical · Fácil Limpeza Externa · Vãos Verticais',
        abntRef: 'ABNT NBR 10821 · NBR 7199:2025',
        glassSpec: 'Vidro temperado ou laminado sob medida',
        hardwareSpec: 'Pivôs verticais de fricção/trava em aço inox e guarnições perimetrais',
        restrictions: 'Indicado para vãos verticais com trava de limitação de giro em pavimentos elevados.*',
      },
      {
        id: 'jan-07-13',
        code: '07.13',
        simVariant: 'maxim-ar',
        categories: ['troca'],
        kicker: '07.13 · Ventilação e Oscilantes',
        title: 'Oscilobatente (1 ou 2 folhas)',
        description:
          'Duplo comando na maçaneta: tomba o topo para ventilar com segurança ou abre totalmente em giro 90° com vedação multiponto.',
        specs: 'Duplo Comando · Vedação Multiponto · Conforto Acústico',
        abntRef: 'ABNT NBR 10821 · NBR 7199:2025',
        glassSpec: 'Vidro laminado acústico, insulado/duplo ou temperado conforme projeto',
        hardwareSpec: 'Kit oscilobatente multiponto com vedação EPDM contínua em esquadria sob medida',
        restrictions: 'Giro interno total requer área livre de móveis e persianas junto ao vão.*',
      },
      {
        id: 'jan-07-14',
        code: '07.14',
        simVariant: 'correr-4f',
        categories: ['troca'],
        kicker: '07.14 · Ventilação e Oscilantes',
        title: 'Osciloparalela (1F + 1M)',
        description:
          'Inclina a folha para ventilação controlada e desloca paralelamente sobre o vidro fixo oferecendo estanqueidade superior.',
        specs: '1F+1M · Vedação por Compressão · Deslize Paralelo',
        abntRef: 'ABNT NBR 10821 · NBR 7199:2025',
        glassSpec: 'Vidro laminado acústico ou duplo/insulado conforme especificação técnica',
        hardwareSpec: 'Ferragem osciloparalela com travamento perimetral e gaxetas EPDM',
        restrictions: 'Proporção entre folha fixa e folha móvel validada na medição presencial.*',
      },
      {
        id: 'jan-07-15',
        code: '07.15',
        simVariant: 'correr-4f',
        categories: ['troca'],
        kicker: '07.15 · Especiais e Acústicas',
        title: 'Articulada / Camarão / Sanfonada (2M, 3M ou 4M)',
        description:
          'Folhas dobráveis em zigue-zague para liberar bancadas passa-pratos e vãos entre cozinha e varanda gourmet.',
        specs: '2M, 3M ou 4M · Passa-Pratos & Gourmet · Abertura Ampla',
        abntRef: 'ABNT NBR 10821 · NBR 7199:2025',
        glassSpec: 'Vidro temperado 8 mm ou esquadria de alumínio sob medida com vidro laminado',
        hardwareSpec: 'Dobradiças articuladas, carrinho guia superior e fechos de travamento',
        restrictions: 'Reservar recuo lateral proporcional à espessura do pacote de folhas dobradas.*',
      },
      {
        id: 'jan-07-16',
        code: '07.16',
        simVariant: 'basculante',
        categories: ['troca'],
        kicker: '07.16 · Especiais e Acústicas',
        title: 'Guilhotina Vertical (2M ou 3M telescópica)',
        description:
          'Deslizamento vertical contrabalançado sem projetar folhas para dentro ou fora da calçada ou varanda.',
        specs: 'Vertical 2M/3M · Zero Projeção · Contrapeso Calibrado',
        abntRef: 'ABNT NBR 10821 · NBR 7199:2025',
        glassSpec: 'Vidro temperado ou laminado dimensionado ao peso do contrapeso',
        hardwareSpec: 'Guias verticais em alumínio sob medida, travas laterais e sistema contrabalançado',
        restrictions: 'Altura útil de abertura limitada a ~50% (2M) ou ~66% (3M) do vão vertical.*',
      },
      {
        id: 'jan-07-17',
        code: '07.17',
        simVariant: 'correr-4f',
        categories: ['troca'],
        kicker: '07.17 · Especiais e Acústicas',
        title: 'Com Veneziana de Correr (3 ou 6 folhas) e com Persiana Integrada',
        description:
          'Escurecimento completo e controle de ventilação em dormitórios com palhetas em alumínio ou caixa integrada de acionamento manual.',
        specs: '3 ou 6 Folhas / Persiana · Blackout · Acionamento Manual',
        abntRef: 'ABNT NBR 10821 · NBR 7199:2025',
        glassSpec: 'Vidro temperado ou laminado acoplado a folhas de veneziana ou persiana manual',
        hardwareSpec: 'Esquadria de alumínio sob medida com recolhedor manual por fita e vedação escova',
        restrictions: 'Fornecida em acionamento manual; verificar altura da verga para caixa superior da persiana.*',
      },
      {
        id: 'jan-07-18',
        code: '07.18',
        simVariant: 'troca-acustica',
        categories: ['troca'],
        kicker: '07.18 · Especiais e Acústicas',
        title: 'Panorâmica, Piso-Teto e Janela Acústica',
        description:
          'Atenuação sonora com vidro laminado ou insulado e substituição ágil de vidros trincados mantendo a estética original.',
        specs: 'Laminado Acústico / Duplo · Troca de Vidros · Medição Local',
        abntRef: 'ABNT NBR 10821 · NBR 7199:2025 · NBR 6123',
        glassSpec: 'Vidro laminado acústico (PVB acústico), duplo/insulado ou reposição sob medida',
        hardwareSpec: 'Esquadria reforçada com vedação multiponto EPDM ou reposição na estrutura existente',
        restrictions: 'A atenuação sonora varia conforme espessura do vidro, vedação e condições da alvenaria do vão.*',
      },
    ],
    mostWantedSubtitle: 'Os modelos de janelas e serviços de reposição mais solicitados em Umuarama.',
    mostWanted: [
      {
        id: 'mw-jan-1',
        simVariant: 'correr-4f',
        tag: 'Mais Pedida',
        title: 'Janela Temperada 4 Folhas 8mm Preto',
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
    actionBannerEyebrow: 'Simulador de Janelas Sob Medida',
    actionBannerTitle: 'Precisa de janelas novas ou trocar um vidro quebrado?',
    actionBannerDesc:
      'Janelas sob medida e reposição de vidros com medição presencial e instalação pela Vidraçaria Liderança em Umuarama e região.',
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
    botTitle: 'Simulador de Janelas & Troca de Vidro',
    botSubtitle:
      'Teste a abertura maxim-ar, de correr ou basculante no diagrama abaixo e envie as medidas para orçamento.',
  },

  'esquadrias-de-aluminio': {
    slug: 'esquadrias-de-aluminio',
    indexNumber: '08',
    shortName: 'Esquadrias de Alumínio',
    eyebrow: 'Obra Completa · Vidraçaria Liderança',
    heroTitle: 'Esquadrias de Alumínio Sob Medida Conforme Projeto',
    heroLead:
      'Corte e montagem própria sob medida em Umuarama: trabalhamos com perfis industriais de até 12 metros, cortados e montados exclusivamente para o vão específico de cada projeto (pequenos e grandes vãos 25 mm e 32–42 mm, persianas integradas e painéis ripados). Atendemos residências, obras comerciais e casas de veraneio em Umuarama, Porto Camargo (distrito de Icaraíma — PR, Rio Paraná) e região.',
    heroCtaLabel: 'Simular Esquadrias da Obra',
    heroTrustTitle: 'Corte e Montagem Própria · Perfis Industriais até 12 m',
    heroTrustSubtitle: 'Corte preciso em 45°, vedação superior e pintura eletrostática durável',
    kpis: [
      { value: 'Barras até 12 m', label: 'Corte e Montagem Própria Sob Medida', accent: true },
      { value: 'Persiana Blackout', label: 'Escurecimento 100% em Dormitórios' },
      { value: 'Ripado Alumínio', label: 'Efeito Madeira Sem Empenar nem Verniz', accent: true },
      { value: 'NBR 7199:2025', label: 'ABNT NBR 10821 · NBR 6123 · NBR 7199:2025' },
    ],
    safetyBadge: 'ABNT NBR 10821 · NBR 6123 · NBR 7199:2025',
    safetyRightLabel: 'Corte e Montagem Própria (12 m)',
    safetyTitle: 'O Perfil Certo para Cada Vão da Sua Construção',
    safetyIntro:
      'Corte e montagem própria sob medida em Umuarama: trabalhamos com perfis industriais de até 12 metros, combinando perfis de grandes vãos (32–42 mm) na sala/área gourmet e perfis 25 mm nos dormitórios, inclusive com vidros de controle solar (ABNT NBR 16023 / NBR 7199:2025) para Umuarama, Porto Camargo e região:',
    hardwareCarouselTitle: 'Comparativo dos Perfis de Alumínio',
    hardwareSlides: [
      {
        id: 'esq-gold',
        code: '01 · PERFIS GRANDES VÃOS 32–42MM',
        title: 'Esquadrias Sob Medida para Grandes Vãos',
        badge: 'Alto Padrão',
        subtitle:
          'Perfis de 32mm a 42mm com roldanas de alta carga que suportam folhas altas de sala, varanda gourmet e casas de veraneio com ótima vedação acústica.',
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
          'Acionamento manual por fita ou recolhedor com isolação térmica na persiana',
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
          'Corte e montagem própria sob medida em Umuarama: trabalhamos com perfis industriais de até 12 metros, cortados e montados exclusivamente para o vão específico de cada projeto (pequenos e grandes vãos 25 mm e 32–42 mm, persianas integradas e painéis ripados).',
        metric: 'Perfis até 12 m · VL',
        cutawayType: 'anchor',
      },
    ],
    catalogEyebrow: 'ESPECIALIDADE 08 · 5 SISTEMAS',
    catalogTitle: 'Sistemas em Alumínio para Toda a Residência ou Obra',
    catalogSubtitle:
      'Corte e montagem própria sob medida em Umuarama com perfis industriais de até 12 metros (linhas 25 mm e grandes vãos 32–42 mm), persiana integrada manual e ripados conforme ABNT NBR 10821, NBR 6123 e NBR 7199:2025.',
    filters: [
      { id: 'todos', label: 'Todas as Opções (5)' },
      { id: 'perfis', label: 'Aberturas' },
      { id: 'especiais', label: 'Complementos' },
    ],
    models: [
      {
        id: 'esq-08-01',
        code: '08.01',
        simVariant: 'linha-gold',
        categories: ['perfis'],
        kicker: '08.01 · Aberturas',
        title: 'Correr Multi-Trilhos Reforçada (2 a 6+ folhas)',
        description:
          'Esquadrias de alumínio sob medida com corte e montagem própria em perfis para grandes vãos de 32 a 42 mm (barras industriais até 12 m) e roldanas de alta carga.',
        specs: 'Grandes Vãos 32–42 mm · 2 a 6+ Folhas · Perfis até 12 m',
        abntRef: 'ABNT NBR 10821 · NBR 6123 · NBR 7199:2025',
        glassSpec: 'Vidro temperado 8/10 mm, laminado ou controle solar (ABNT NBR 16023) dimensionado ao vão',
        hardwareSpec: 'Esquadrias de alumínio sob medida conforme projeto com roldanas blindadas, drenagem inferior e fechos concha',
        restrictions: 'Perfis, travessas e reforços dimensionados conforme altura do vão e exposição ao vento (NBR 6123 / NBR 10821 / NBR 7199:2025).',
      },
      {
        id: 'esq-08-02',
        code: '08.02',
        simVariant: 'linha-suprema',
        categories: ['perfis'],
        kicker: '08.02 · Aberturas',
        title: 'Giro, Oscilobatente e Osciloparalela Multiponto',
        description:
          'Esquadrias de alumínio sob medida conforme projeto em perfis 25 mm ou 32 mm com travamento multiponto e guarnições EPDM contra vento e chuva.',
        specs: 'Vedação Multiponto · Perfil 25/32 mm · Alta Estanqueidade',
        abntRef: 'ABNT NBR 10821 · NBR 6123 · NBR 7199:2025',
        glassSpec: 'Vidro laminado acústico, duplo/insulado ou temperado conforme ambiente',
        hardwareSpec: 'Fechos multiponto, dobradiças reforçadas e borrachas EPDM perimetrais',
        restrictions: 'Drenagem e vedação ajustadas à face de incidência de chuva na medição presencial.',
      },
      {
        id: 'esq-08-03',
        code: '08.03',
        simVariant: 'linha-gold',
        categories: ['perfis'],
        kicker: '08.03 · Aberturas',
        title: 'Articulada / Camarão Guiada de Grande Porte (2 a 8+ folhas)',
        description:
          'Esquadrias de alumínio sob medida dobráveis com trilho guia superior reforçado para integrar sala, varanda gourmet e áreas de lazer em Umuarama e Porto Camargo.',
        specs: '2 a 8+ Folhas · Guiada de Grande Porte · Pintura Eletrostática',
        abntRef: 'ABNT NBR 10821 · NBR 6123 · NBR 7199:2025',
        glassSpec: 'Vidro temperado ou laminado de segurança compatível com o peso das folhas',
        hardwareSpec: 'Trilho superior reforçado, carrinhos guiados, dobradiças pesadas e vedação EPDM',
        restrictions: 'Exige verga dimensionada pelo responsável técnico da obra para sustentar o conjunto guiado e espaço lateral de estacionamento.',
      },
      {
        id: 'esq-08-04',
        code: '08.04',
        simVariant: 'persiana-integrada',
        categories: ['especiais'],
        kicker: '08.04 · Complementos',
        title: 'Sistemas com Persiana Integrada, Veneziana e Tela Mosquiteira',
        description:
          'Escurecimento blackout com acionamento manual em dormitórios, palhetas ventiladas ou tela mosquiteira acoplada ao mesmo marco — muito procurada em casas de veraneio em Porto Camargo (Rio Paraná).',
        specs: 'Persiana Manual Blackout · Veneziana · Tela Mosquiteira',
        abntRef: 'ABNT NBR 10821 · NBR 6123 · NBR 7199:2025',
        glassSpec: 'Vidro temperado ou laminado combinado a palhetas de alumínio com preenchimento térmico',
        hardwareSpec: 'Caixa superior integrada, recolhedor manual e folha independente de tela mosquiteira',
        restrictions: 'Verificar espaço de verga para a caixa superior da persiana antes do reboco/acabamento.',
      },
      {
        id: 'esq-08-05',
        code: '08.05',
        simVariant: 'ripado-aluminio',
        categories: ['especiais'],
        kicker: '08.05 · Complementos',
        title: 'Contramarcos, Painéis Fixos Minimalistas, Bandeiras e Ripados',
        description:
          'Preparação precisa de vãos em obra, painéis fixos de perfil fino e ripados em alumínio amadeirado ou preto sem manutenção.',
        specs: 'Contramarcos · Minimalista · Ripado Amadeirado/Preto',
        abntRef: 'ABNT NBR 10821 · NBR 6123 · NBR 7199:2025',
        glassSpec: 'Vidro temperado/laminado nos panos fixos e perfis tubulares sublimados nos ripados',
        hardwareSpec: 'Contramarcos em alumínio chumbados na alvenaria e perfis ripados com pintura eletrostática/sublimada',
        restrictions: 'Instalação de contramarcos acompanha o cronograma de alvenaria e reboco da obra.',
      },
    ],
    mostWantedSubtitle:
      'Os pacotes de esquadrias mais executados em construções novas de Umuarama, casas de veraneio em Porto Camargo (Icaraíma) e região.',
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
    actionBannerTitle: 'Construindo ou reformando em Umuarama, Porto Camargo ou região?',
    actionBannerDesc:
      'Corte e montagem própria de esquadrias de alumínio sob medida (perfis industriais de até 12 m), vidros de segurança e medição técnica presencial pela Vidraçaria Liderança.',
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
      { id: 'gold', label: 'Grandes Vãos 32–42mm' },
      { id: 'suprema', label: 'Residencial 25mm' },
      { id: 'combo', label: 'Combo Obra Completa' },
    ],
    secondaryOptionLabel: 'Linha de Perfis',
    botTitle: 'Simulador de Esquadrias Sob Medida',
    botSubtitle:
      'Visualize o perfil, cor do alumínio e persiana integrada (ABNT NBR 10821 · NBR 6123 · NBR 7199:2025) antes de incluir no pré-orçamento.',
  },

  'cobertura-de-vidro': {
    slug: 'cobertura-de-vidro',
    indexNumber: '09',
    shortName: 'Cobertura de Vidro',
    eyebrow: 'ABNT NBR 7199:2025 · Coberturas & Pergolados',
    heroTitle: 'Cobertura em Vidro Laminado de Segurança Classe 1 para Pergolados',
    heroLead:
      'Proteja pergolados, áreas gourmet e casas de veraneio em Umuarama, Porto Camargo (distrito de Icaraíma — PR, Rio Paraná) e região contra a chuva sem perder luz natural — sempre com vidro laminado de segurança Classe 1 (ABNT NBR 7199:2025) e controle solar (ABNT NBR 16023).',
    heroCtaLabel: 'Simular Cobertura de Vidro',
    heroTrustTitle: 'Vidro Laminado de Segurança Classe 1 (ABNT NBR 7199:2025)',
    heroTrustSubtitle: 'Instalação sob medida · Estrutura portante com ART/RRT própria da obra',
    kpis: [
      { value: 'Laminado Classe 1', label: 'Obrigatório pela ABNT NBR 7199:2025', accent: true },
      { value: 'Até 99% UV', label: 'Filtro Solar que Reduz o Calor Embaixo' },
      { value: 'Fixa ou Retrátil', label: 'Opção de Abertura Manual para Ventilação', accent: true },
      { value: 'Caimento ≥ 5%', label: 'Vedação Técnica + Rufos Sob Medida' },
    ],
    safetyBadge: 'ABNT NBR 7199:2025 · Coberturas de Vidro',
    safetyRightLabel: 'Laminado Classe 1 Obrigatório',
    safetyTitle: 'Luz Natural com Segurança Conforme ABNT NBR 7199:2025',
    safetyIntro:
      'Conforme a ABNT NBR 7199:2025, coberturas de vidro exigem vidro laminado de segurança Classe 1 na face inferior. Atuamos na venda e instalação sob medida do envidraçamento sobre estruturas devidamente dimensionadas (ART/RRT própria da obra):',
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
    catalogEyebrow: 'ESPECIALIDADE 09 · 5 SISTEMAS ATIVOS',
    catalogTitle: 'Soluções para Pergolados, Corredores e Áreas Gourmet',
    catalogSubtitle:
      'Abra qualquer modelo para consultar ficha técnica ABNT, simulações visuais e enviar diretamente ao orçamento.',
    filters: [
      { id: 'todos', label: 'Todos os Modelos (5)' },
      { id: 'fixa', label: 'Fixas & Claraboias' },
      { id: 'retratil', label: 'Móveis & Vidros Especiais' },
    ],
    models: [
      {
        id: 'cob-09-01',
        code: '09.01',
        simVariant: 'pergolado-fixo',
        categories: ['fixa'],
        kicker: '09.01 · Fixas',
        title: 'Cobertura Fixa Plana Inclinada / Sobre Pergolado',
        description:
          'Instalação de vidros laminados sobre estrutura de madeira, aço ou alumínio com caimento pluvial e rufos de vedação.',
        specs: 'Laminado 8/10mm · Gaxeta EPDM · Caimento >= 5%',
        abntRef: 'ABNT NBR 7199:2025 · NBR 6123',
        glassSpec: 'Vidro laminado de segurança obrigatório (8mm ou 10mm, ou laminado de temperados conforme vão e carga de vento)',
        hardwareSpec: 'Perfis de alumínio sob medida, gaxetas EPDM, fitas estruturais, rufos e silicone cura neutra UV',
        restrictions: 'Caimento mínimo >= 5% direcionado para calha/escoamento. Pergolado ou estrutura portante deve estar dimensionada com responsável técnico (ART/RRT).',
        technicalDescription: 'Aplicação obrigatória de vidro laminado em planos horizontais ou inclinados para retenção dos fragmentos no PVB em caso de quebra acidental, mantendo vedação elástica contra dilatação térmica e chuvas intensas.',
      },
      {
        id: 'cob-09-02',
        code: '09.02',
        simVariant: 'retratil-aberto',
        categories: ['retratil'],
        kicker: '09.02 · Móveis',
        title: 'Cobertura Retrátil Manual de Correr (2 a 4+ módulos)',
        description:
          'Módulos deslizantes com acionamento manual leve para dissipar calor da churrasqueira e fechar ao sinal de chuva.',
        specs: 'Acionamento Manual · 2 a 4+ Módulos · Calha Integrada',
        abntRef: 'ABNT NBR 7199:2025 · NBR 6123',
        glassSpec: 'Vidro laminado de segurança obrigatório (face inferior laminada conforme vão dos módulos)',
        hardwareSpec: 'Trilhos de alumínio com escoamento integrado, roldanas blindadas, batentes e acionamento exclusivamente manual',
        restrictions: 'Sistema de acionamento manual (não motorizado). Exige caimento mínimo >= 5% e estrutura portante nivelada com apoio técnico (ART/RRT) conforme projeto.',
        technicalDescription: 'Conjunto modular deslizante (M) sobre trilhos paralelos que permite abertura parcial do teto para exaustão térmica em áreas gourmet, com vedação perimetral por escovas e calha frontal.',
      },
      {
        id: 'cob-09-04',
        code: '09.04',
        simVariant: 'retratil-aberto',
        categories: ['retratil'],
        kicker: '09.04 · Móveis',
        title: 'Cobertura Telescópica de Múltiplos Planos (3 a 6+ módulos)',
        description:
          'Múltiplas folhas em níveis sobrepostos manualmente que liberam abertura ampla sobre áreas gourmet e jardins internos.',
        specs: '3 a 6+ Planos · Abertura Ampla · Laminado Segurança',
        abntRef: 'ABNT NBR 7199:2025 · NBR 6123',
        glassSpec: 'Vidro laminado de segurança obrigatório em todos os planos móveis e fixos',
        hardwareSpec: 'Perfis multi-trilho em alumínio sob medida, roldanas de carga e vedação entre níveis com acionamento manual',
        restrictions: 'Acionamento manual sujeito à viabilidade de peso, vão e altura de operação. Requer caimento >= 5% e estrutura de apoio validada por responsável técnico (ART/RRT).',
        technicalDescription: 'Distribuição escalonada em 3 a 6+ planos móveis que se recolhem uns sobre os outros, ampliando a taxa de abertura livre do vão sem comprometer o escoamento das águas pluviais.',
      },
      {
        id: 'cob-09-05',
        code: '09.05',
        simVariant: 'corredor-entrada',
        categories: ['fixa'],
        kicker: '09.05 · Fixas',
        title: 'Claraboia / Zenital Fixa ou Basculante / Maxim-ar',
        description:
          'Iluminação e ventilação pelo teto em lavabos, corredores e escadas com estrutura estanque de alumínio.',
        specs: 'Zenital Estanque · Opção Ventilada · Rufo Sob Medida',
        abntRef: 'ABNT NBR 7199:2025 · NBR 6123',
        glassSpec: 'Vidro laminado de segurança obrigatório (8mm ou 10mm) ou laminado de controle solar',
        hardwareSpec: 'Quadro em alumínio estrutural sob medida, rufos metálicos, vedação EPDM/silicone neutro UV e braços inox (na opção ventilada)',
        restrictions: 'Obrigatório caimento mínimo >= 5% e mureta/platibanda impermeabilizada no entorno do vão zenital. Estrutura de laje e impermeabilização civil são de responsabilidade da obra (ART/RRT).',
        technicalDescription: 'Fechamento zenital estanque que aproveita a luz natural superior em ambientes internos, com opção de folha basculante/maxim-ar manual para renovação de ar.',
      },
      {
        id: 'cob-09-06',
        code: '09.06',
        simVariant: 'controle-solar',
        categories: ['retratil'],
        kicker: '09.06 · Vidros Especiais',
        title: 'Configurações Especiais (Controle Solar, Acústico, Autolimpante e Insulado)',
        description:
          'Vidros laminados de alta performance térmica, redução de ruído de chuva e menor aderência de sujeira.',
        specs: 'Controle Solar UV 99% · Acústico / Insulado · Sob Medida',
        abntRef: 'ABNT NBR 7199:2025 · NBR 6123',
        glassSpec: 'Laminado de controle solar, laminado acústico (PVB acústico), autolimpante laminado ou vidro insulado com face inferior obrigatoriamente laminada',
        hardwareSpec: 'Perfis de alumínio compatíveis com a espessura total do vidro composto, gaxetas EPDM e silicone estrutural neutro',
        restrictions: 'Em vidros insulados (duplos) aplicados em cobertura, a chapa inferior deve ser obrigatoriamente laminada. Desempenho térmico e acústico varia conforme orientação solar, ventilação do ambiente e especificação final.',
        technicalDescription: 'Composição vidreira voltada a maior conforto térmico e atenuação do ruído de chuva sobre decks e áreas gourmet, preservando a exigência normativa de segurança contra queda de fragmentos.',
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
    actionBannerEyebrow: 'Simulador de Coberturas Sob Medida',
    actionBannerTitle: 'Quer cobrir seu pergolado ou área externa sem passar calor?',
    actionBannerDesc:
      'Compare a abertura retrátil manual e o vidro de controle solar no simulador e envie sua metragem aproximada para avaliação técnica.',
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
    botTitle: 'Simulador de Cobertura de Vidro Sob Medida',
    botSubtitle:
      'Observe o caimento pluvial, o filtro solar e o deslizamento retrátil antes de incluir no orçamento.',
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
    catalogEyebrow: 'ESPECIALIDADE 10 · 7 SISTEMAS',
    catalogTitle: 'Soluções para Escritórios, Clínicas e Residências',
    catalogSubtitle:
      'Clique em qualquer modelo para consultar ficha técnica ABNT, mecânica de abertura e enviar para orçamento.',
    filters: [
      { id: 'todos', label: 'Todos os Modelos (7)' },
      { id: 'corporativo', label: 'Fixas, Móveis & HSW' },
      { id: 'residencial', label: 'Industrial & Técnicas' },
    ],
    models: [
      {
        id: 'div-10-01',
        code: '10.01',
        simVariant: 'piso-teto',
        categories: ['corporativo'],
        kicker: '10.01 · Fixas e com Porta',
        title: 'Fixa Piso-Teto Contínua',
        description:
          'Painéis contínuos do piso ao teto em junta seca ou perfil slim para integrar salas mantendo luz natural e amplitude.',
        specs: 'Temperado 10mm · Perfis Discretos · Montagem Limpa',
        abntRef: 'ABNT NBR 7199:2025',
        glassSpec: 'Vidro de segurança temperado 8mm/10mm ou laminado conforme pé-direito e tráfego do ambiente',
        hardwareSpec: 'Perfis U slim de alumínio em piso, teto e parede, gaxetas EPDM e vedação em silicone neutro transparente em junta seca',
        restrictions: 'Fixação superior em forro de gesso exige reforço estrutural prévio na laje ou perfil auxiliar; recomendada faixa de sinalização visual em painéis transparentes.',
        technicalDescription: 'Modulação fixa contínua (F) de piso a teto que preserva a continuidade luminosa entre ambientes corporativos ou residenciais com montagem limpa sobre piso acabado.',
      },
      {
        id: 'div-10-02',
        code: '10.02',
        simVariant: 'piso-teto',
        categories: ['corporativo'],
        kicker: '10.02 · Fixas e com Porta',
        title: 'Piso-Teto com Porta de Abrir (Giro 90°, com Visor Fixo Lateral ou Pivotante)',
        description:
          'Divisória corporativa com porta de giro ou pivotante embutida no mesmo plano para consultórios, advocacia e diretoria.',
        specs: 'Porta Integrada · Vedação Perimetral · Ferragens Inox',
        abntRef: 'ABNT NBR 7199:2025',
        glassSpec: 'Vidro temperado 8mm/10mm ou laminado de segurança (obrigatório em portas e painéis até 600mm do piso)',
        hardwareSpec: 'Dobradiças ou pivôs de precisão, batentes de alumínio com borracha de vedação, puxador tubular e fechadura',
        restrictions: 'Requer verificação de nível do piso e espaço livre para o raio de giro da folha móvel (M). Em forro de gesso, verificar estrutura de ancoragem superior.',
        technicalDescription: 'Combinação de painéis fixos (F) e porta de giro ou pivotante (M) alinhados no mesmo plano arquitetônico, indicada para salas individuais que exigem fechamento definido.',
      },
      {
        id: 'div-10-03',
        code: '10.03',
        simVariant: 'piso-teto',
        categories: ['corporativo'],
        kicker: '10.03 · Fixas e com Porta',
        title: 'Piso-Teto com Vai-e-Vem 180° ou Portinhola de Recepção',
        description:
          'Acesso bidirecional prático ou abertura de atendimento integrada em clínicas, portarias e escritórios.',
        specs: 'Giro 180° ou Guichê · Mola de Piso · Sob Medida',
        abntRef: 'ABNT NBR 7199:2025',
        glassSpec: 'Vidro temperado 10mm ou laminado de segurança compatível com ferragens de mola de piso',
        hardwareSpec: 'Mola hidráulica de piso com controle de velocidade (no vai-e-vem 180°) ou dobradiças/trincos para portinhola de atendimento',
        restrictions: 'A instalação de mola de piso exige recorte no contrapiso/porcelanato com profundidade técnica livre de tubulações elétricas ou hidráulicas.',
        technicalDescription: 'Divisória funcional com folha bidirecional (M) para corredores de alto fluxo ou módulo de guichê/portinhola sob medida para recepções e portarias.',
      },
      {
        id: 'div-10-04',
        code: '10.04',
        simVariant: 'industrial',
        categories: ['corporativo'],
        kicker: '10.04 · Móveis e Recolhíveis',
        title: 'Piso-Teto com Correr Convencional, Telescópica ou Roldana Aparente (Roll Door)',
        description:
          'Portas de correr suspensas ou em trilho otimizando o giro interno em salas compactas e home offices.',
        specs: 'Correr ou Roll Door · Piso Livre · Deslize Leve',
        abntRef: 'ABNT NBR 7199:2025',
        glassSpec: 'Vidro temperado 8mm ou 10mm conforme largura e altura da folha móvel',
        hardwareSpec: 'Trilho superior estrutural ou tubo em aço inox (Roll Door), roldanas blindadas, guia inferior pontual e batedores',
        restrictions: 'O vão superior deve suportar o peso suspenso das folhas móveis (M); portas deslizantes possuem folgas funcionais que não promovem vedação acústica hermética.',
        technicalDescription: 'Sistema deslizante (F+M ou 0F+M) que dispensa área de giro da porta, mantendo o piso livre de trilho contínuo e otimizando o layout mobiliário interno.',
      },
      {
        id: 'div-10-05',
        code: '10.05',
        simVariant: 'piso-teto',
        categories: ['corporativo'],
        kicker: '10.05 · Móveis e Recolhíveis',
        title: 'Móvel Recolhível em 90° sem Trilho no Piso (HSW — 3 a 15+ painéis)',
        description:
          'Parede móvel suspensa apenas no teto que libera 100% do piso entre salas de treinamento, auditórios e livings.',
        specs: '3 a 15+ Painéis HSW · Giro 90° · Sem Trilho no Piso',
        abntRef: 'ABNT NBR 7199:2025',
        glassSpec: 'Vidro temperado 10mm ou laminado temperado especificado conforme altura do pé-direito',
        hardwareSpec: 'Trilho superior estrutural HSW, carros de roldanas articuladas de carga, estacionamento lateral 90° e travas de piso pontuais',
        restrictions: 'Exige obrigatoriamente viga ou laje superior estrutural dimensionada para sustentar a carga concentrada dos painéis recolhidos (responsabilidade técnica ART/RRT da obra).',
        technicalDescription: 'Sistema de painéis móveis independentes suspensos no trilho superior que deslizam e estacionam em 90° no canto, integrando totalmente dois ambientes sem degraus ou trilhos no piso.',
      },
      {
        id: 'div-10-06',
        code: '10.06',
        simVariant: 'industrial',
        categories: ['residencial'],
        kicker: '10.06 · Técnicas e Industriais',
        title: 'Estilo Industrial / Quadriculada (Fixa, Correr ou Camarão)',
        description:
          'Perfis finos em alumínio preto fosco formando quadros simétricos para cozinhas, lofts, clínicas e estúdios.',
        specs: 'Perfis Pretos Slim · Vidro Incolor ou Canelado · Sob Medida',
        abntRef: 'ABNT NBR 7199:2025',
        glassSpec: 'Vidro temperado ou laminado (incolor, fumê, jateado ou canelado conforme disponibilidade e segurança do vão)',
        hardwareSpec: 'Esquadrias de alumínio sob medida conforme projeto com travessas slim, pintura eletrostática e ferragens combinadas',
        restrictions: 'A modulação dos quadros (divisões) e a espessura do vidro são definidas após medição técnica para respeitar rigidez estrutural e peso das folhas móveis.',
        technicalDescription: 'Divisória arquitetônica em alumínio slim com ritmo geométrico personalizável, aplicável em versões fixa (F), correr (M) ou articulada/camarão.',
      },
      {
        id: 'div-10-07',
        code: '10.07',
        simVariant: 'acustica-persiana',
        categories: ['residencial'],
        kicker: '10.07 · Técnicas e Industriais',
        title: 'Acústica, Controle de Privacidade e Cabines Sanitárias Coletivas',
        description:
          'Vidro laminado acústico, película jateada, persiana interna manual ou cabines sanitárias para ambientes corporativos.',
        specs: 'Atenuação Sonora · Jateado / Persiana · Cabines Coletivas',
        abntRef: 'ABNT NBR 7199:2025',
        glassSpec: 'Vidro laminado acústico (PVB acústico), vidro duplo com persiana interna manual, jateado/película ou polarizado (sob consulta)',
        hardwareSpec: 'Perfis perimetrais com gaxetas de vedação, veda-porta inferior retrátil ou ferragens específicas de cabines sanitárias em inox/alumínio',
        restrictions: 'Sistemas acústicos proporcionam atenuação sonora — não há garantia de isolamento acústico de 100%, pois o resultado final depende também de forro, piso, paredes e frestas. Vidro polarizado exige ponto elétrico preparado pelo cliente.',
        technicalDescription: 'Linha técnica dedicada a maior conforto sonoro e controle de privacidade visual em consultórios, salas de reunião e sanitários coletivos corporativos.',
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
          'Auxilia na atenuação sonora e traz sofisticação para salas de atendimento e reuniões.',
        footerMeta: 'Atenuação Sonora',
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
    actionBannerEyebrow: 'Simulador de Divisórias Sob Medida',
    actionBannerTitle: 'Quer dividir seu espaço com leveza e acabamento limpo?',
    actionBannerDesc:
      'Explore os sistemas industrial, acústico ou piso-teto no simulador e envie sua seleção para avaliação técnica.',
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
    botTitle: 'Simulador de Divisórias Sob Medida',
    botSubtitle:
      'Teste o estilo industrial, a persiana embutida ou o botão do vidro polarizado e envie para o orçamento.',
  },

  'fachadas-de-vidro': {
    slug: 'fachadas-de-vidro',
    indexNumber: '11',
    shortName: 'Fachadas de Vidro',
    eyebrow: 'ABNT NBR 7199:2025 · Fachadas Sob Medida (ART/RRT da Obra)',
    heroTitle: 'Fachadas em Pele de Vidro (Glazing), Spider Glass e Pé-Direito Duplo',
    heroLead:
      'Venda, montagem e instalação sob medida de fachadas com vidros de controle solar (ABNT NBR 16023 / NBR 7199:2025), brises e ACM para obras comerciais, residenciais e casas de veraneio em Umuarama, Porto Camargo (distrito de Icaraíma — PR, Rio Paraná) e região. Soluções com colagem estrutural e fachadas especiais exigem projeto executivo e ART/RRT próprios contratados pela obra.',
    heroCtaLabel: 'Simular Fachada de Vidro',
    heroTrustTitle: 'Instalação Sob Medida Conforme Projeto da Obra',
    heroTrustSubtitle: 'Colagem estrutural / fachadas especiais exigem ART/RRT própria da obra',
    kpis: [
      { value: 'Pele de Vidro', label: 'Instalação Sob Medida (ART/RRT da Obra)', accent: true },
      { value: 'Controle Solar', label: 'Redução de Calor e Privacidade Diurna' },
      { value: 'Spider Glass', label: 'Fixação Pontual em Aço Inox 304', accent: true },
      { value: 'Vidro + ACM', label: 'Execução de Instalação pela Equipe VL' },
    ],
    safetyBadge: 'ABNT NBR 7199:2025 · Instalação de Fachadas',
    safetyRightLabel: 'Exige Projeto e ART/RRT da Obra',
    safetyTitle: 'Instalação Sob Medida com Desempenho Térmico e Conformidade',
    safetyIntro:
      'A Vidraçaria Liderança atua exclusivamente na venda e instalação sob medida. Soluções com colagem estrutural, pele de vidro ou fachadas especiais exigem projeto arquitetônico, cálculo de vento (ABNT NBR 6123) e responsável técnico próprio (ART/RRT) contratado pela obra:',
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
          'Integramos Pele de Vidro com Revestimento em ACM e Brises de Alumínio com alinhamento milimétrico.',
        metric: 'Solução Unificada',
        cutawayType: 'acm-core',
      },
    ],
    catalogEyebrow: 'ESPECIALIDADE 11 · 5 SISTEMAS',
    catalogTitle: 'Modelos de Fachadas de Vidro Comerciais e Residenciais',
    catalogSubtitle:
      'Abra qualquer sistema para consultar requisitos ABNT de carga de vento, composição de vidro e encaminhar ao orçamento.',
    filters: [
      { id: 'todos', label: 'Todos os Sistemas (5)' },
      { id: 'comercial', label: 'Sistemas Estruturais' },
      { id: 'residencial', label: 'Configurações Especiais' },
    ],
    models: [
      {
        id: 'fac-11-01',
        code: '11.01',
        simVariant: 'pele-vidro',
        categories: ['comercial'],
        kicker: '11.01 · Sistemas Estruturais',
        title: 'Pele de Vidro Sistema Stick e Sistema Unitizado',
        description:
          'Montagem em coluna e travessa no local (Stick) ou módulos pré-montados para fechamento contínuo de clínicas e sobrados.',
        specs: 'Sistema Stick / Unitizado · Laminado Solar · NBR 10821',
        abntRef: 'ABNT NBR 7199:2025 · NBR 6123 · NBR 10821',
        glassSpec: 'Vidro laminado de controle solar (refletivo ou neutro seletivo) dimensionado conforme altura, vão e carga de vento',
        hardwareSpec: 'Colunas e travessas de alumínio estrutural sob medida, ancoragens metálicas, gaxetas EPDM e vedações climáticas',
        restrictions: 'Exige projeto arquitetônico e estrutural executivo com cálculo de carga de vento (NBR 6123) e responsável técnico da obra (ART/RRT).',
        technicalDescription: 'Sistema cortina estruturado em colunas e travessas (Stick) ou módulos industrializados para envoltória contínua com alta estanqueidade à água e ao vento.',
      },
      {
        id: 'fac-11-02',
        code: '11.02',
        simVariant: 'pe-direito-duplo',
        categories: ['comercial'],
        kicker: '11.02 · Sistemas Estruturais',
        title: 'Structural Glazing (SSG) e Fachada Grid',
        description:
          'Colagem estrutural em silicone neutro sem perfil externo visível (SSG) ou grelha aparente com tampas arquitetônicas.',
        specs: 'Structural Glazing SSG · Fachada Grid · Estanqueidade',
        abntRef: 'ABNT NBR 7199:2025 · NBR 6123 · NBR 10821',
        glassSpec: 'Vidro laminado de segurança ou insulado de controle solar compatível com colagem estrutural',
        hardwareSpec: 'Quadros de alumínio sob medida, fita estrutural dupla-face, silicone estrutural neutro homologado ou tampas externas (Grid)',
        restrictions: 'Colagem estrutural exige controle rigoroso de cura, compatibilidade química dos selantes e projeto estrutural com ART/RRT do contratante.',
        technicalDescription: 'Envoltória limpa onde o vidro fica colado estruturalmente aos quadros ocultos (SSG) ou emoldurado por tampas lineares (Grid), com excelente desempenho térmico e visual contínuo.',
      },
      {
        id: 'fac-11-03',
        code: '11.03',
        simVariant: 'spider-glass',
        categories: ['comercial'],
        kicker: '11.03 · Sistemas Estruturais',
        title: 'Spider Glass e Vidro Estrutural Portante',
        description:
          'Fixação pontual por conectores em aço inox 304 em átrios, recepções térreas e lojas de até dois pavimentos.',
        specs: 'Conectores Inox 304 · Laminado Temperado · Transparência',
        abntRef: 'ABNT NBR 7199:2025 · NBR 6123',
        glassSpec: 'Vidro laminado de temperados com furações usinadas de precisão para fixação pontual',
        hardwareSpec: 'Aranhas (spiders) e rotulas articuladas em aço inox 304/316 ancoradas em subestrutura metálica ou aletas de vidro',
        restrictions: 'Obrigatório cálculo estrutural específico para cargas de vento e peso próprio, com projeto executivo e ART/RRT sob responsabilidade da engenharia da obra.',
        technicalDescription: 'Fixação pontual com ferragens em aço inox que elimina caixilhos perimetrais convencionais, entregando máxima transparência em halls e acessos monumentais.',
      },
      {
        id: 'fac-11-04',
        code: '11.04',
        simVariant: 'pe-direito-duplo',
        categories: ['residencial'],
        kicker: '11.04 · Configurações Especiais',
        title: 'Fachada Inclinada (acima de 15°) e Fachada Ventilada',
        description:
          'Planos inclinados envidraçados ou pele dupla com câmara de circulação de ar para conforto térmico no sol do Paraná.',
        specs: 'Inclinação > 15° · Fachada Ventilada · Laminado Segurança',
        abntRef: 'ABNT NBR 7199:2025 · NBR 6123',
        glassSpec: 'Vidro laminado obrigatório em planos inclinados acima de 15° em relação à vertical (ou insulado com chapa interna laminada)',
        hardwareSpec: 'Subestrutura de alumínio dimensionada para inclinação e drenagem, perfis tampa, gaxetas EPDM e silicone estrutural neutro',
        restrictions: 'Fachadas inclinadas acima de 15° seguem critérios rigorosos de segurança contra queda de fragmentos (vidro laminado obrigatório) e exigem projeto estrutural com ART/RRT.',
        technicalDescription: 'Configuração especial para geometrias inclinadas ou fachadas com câmara de ventilação térmica, reduzindo ganho de calor direto nos pavimentos.',
      },
      {
        id: 'fac-11-05',
        code: '11.05',
        simVariant: 'vidro-brise',
        categories: ['residencial'],
        kicker: '11.05 · Configurações Especiais',
        title: 'Aberturas Integradas (Maxim-ar Oculta) e Brises Fixos ou Móveis',
        description:
          'Folhas maxim-ar camufladas na modulação da fachada associadas a brises em alumínio amadeirado ou preto.',
        specs: 'Maxim-Ar Oculta · Brises Solares · Alinhamento VL',
        abntRef: 'ABNT NBR 7199:2025 · NBR 10821 · NBR 6123',
        glassSpec: 'Vidro laminado de controle solar na mesma tonalidade dos painéis fixos da fachada',
        hardwareSpec: 'Braços projetantes inox com limitador de abertura, fechos ocultos e lâminas de brise em alumínio eletrostático ou amadeirado',
        restrictions: 'Em pavimentos elevados, folhas maxim-ar devem observar limitadores de segurança e carga de vento conforme NBR 10821/6123 e projeto da edificação (ART/RRT).',
        technicalDescription: 'Integra ventilação discreta (folha maxim-ar oculta no plano do glazing) e sombreamento arquitetônico por brises fixos ou móveis alinhados à modulação da fachada.',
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
    actionBannerEyebrow: 'Simulador de Fachadas Sob Medida',
    actionBannerTitle: 'Quer projetar a fachada de vidro do seu imóvel ou empresa?',
    actionBannerDesc:
      'Compare os sistemas e tonalidades de vidro de controle solar no simulador e envie sua seleção para avaliação técnica.',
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
    botTitle: 'Simulador de Fachada de Vidro Sob Medida',
    botSubtitle:
      'Teste a modulação Pele de Vidro, Spider Glass ou Pé-Direito Duplo e envie sua configuração para o orçamento.',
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
    catalogEyebrow: 'ESPECIALIDADE 12 · 6 SISTEMAS',
    catalogTitle: 'Vitrines Sob Medida para Lojas de Rua, Galerias e Showrooms',
    catalogSubtitle:
      'Abra qualquer modelo para consultar especificação ABNT de vidro de segurança, opções de acesso e solicitar orçamento.',
    filters: [
      { id: 'todos', label: 'Todos os Modelos (6)' },
      { id: 'rua', label: 'Fixas & com Porta' },
      { id: 'conceito', label: 'Abertura Ampla & Atendimento' },
    ],
    models: [
      {
        id: 'vit-12-01',
        code: '12.01',
        simVariant: 'junta-seca',
        categories: ['rua'],
        kicker: '12.01 · Fixas e com Porta',
        title: 'Vitrine Fixa Panorâmica Térrea ou de Galeria',
        description:
          'Grandes painéis contínuos sem montantes metálicos verticais em junta seca para máxima visibilidade da loja.',
        specs: 'Vidro 10/12mm · Junta Seca · Extra Clear ou Laminado',
        abntRef: 'ABNT NBR 7199:2025',
        glassSpec: 'Vidro de segurança obrigatório (temperado 10/12mm ou laminado 10/12mm; opção Extra Clear) em painéis situados até 600mm do piso',
        hardwareSpec: 'Perfis U reforçados em alumínio no piso e teto, calços de apoio e selante estrutural transparente em junta seca',
        restrictions: 'Painéis de grande altura exigem verificação de carga de vento (lojas de rua) e espessura compatível; recomendada sinalização visual em vidros transparentes contínuos.',
        technicalDescription: 'Modulação panorâmica fixa (F) sem colunas metálicas intermediárias, maximizando a exposição interna da loja com proteção normativa ao nível do pedestre.',
      },
      {
        id: 'vit-12-02',
        code: '12.02',
        simVariant: 'extra-clear',
        categories: ['rua'],
        kicker: '12.02 · Fixas e com Porta',
        title: 'Vitrine com Porta Integrada (Giro 90°, com Fixo Lateral, Pivotante ou Vai-e-Vem 180°)',
        description:
          'Acesso comercial em vidro temperado ou laminado alinhado no mesmo plano da vitrine com ferragens de precisão.',
        specs: 'Giro 90°, Pivotante ou Vai-e-Vem · Mola de Piso · Puxador Inox',
        abntRef: 'ABNT NBR 7199:2025',
        glassSpec: 'Vidro de segurança obrigatório (temperado 10mm ou laminado temperado) na porta e em todos os painéis até 600mm do piso',
        hardwareSpec: 'Ferragens de acesso manual em latão/inox, mola hidráulica de piso regulável (pivotante/vai-e-vem), fechadura comercial e puxador tubular',
        restrictions: 'Acesso exclusivamente manual com mola hidráulica ou dobradiças (sem sistema automatizado). Instalação de mola de piso exige caixa embutida livre de tubulações.',
        technicalDescription: 'Conjunto comercial com painéis fixos (F) e porta manual integrada (M) no mesmo plano visual, calibrado para fluxo constante de clientes.',
      },
      {
        id: 'vit-12-03',
        code: '12.03',
        simVariant: 'laminada-seguranca',
        categories: ['conceito'],
        kicker: '12.03 · Abertura Ampla',
        title: 'Vitrine com Correr Convencional, Telescópica ou Roldana Aparente (Roll Door)',
        description:
          'Abertura deslizante para ampliar o acesso da fachada sem ocupar área de circulação interna com folhas de giro.',
        specs: 'Correr / Telescópica / Roll Door · Laminado UV 99% · Segurança',
        abntRef: 'ABNT NBR 7199:2025',
        glassSpec: 'Vidro de segurança temperado 10mm ou laminado de segurança (opcional com filtro UV 99% para proteção de mercadorias)',
        hardwareSpec: 'Trilhos estruturais de alumínio ou tubo inox (Roll Door), roldanas blindadas de alta carga, fechadura de bico de papagaio e batedores',
        restrictions: 'Requer verga ou viga superior rígida para suportar o peso das folhas móveis deslizantes (M) e prumo adequado nas paredes laterais.',
        technicalDescription: 'Sistema deslizante (F+M) ideal para lojas e galerias com circulação próxima à entrada, preservando a área útil de exposição.',
      },
      {
        id: 'vit-12-04',
        code: '12.04',
        simVariant: 'vitrine-canto',
        categories: ['conceito'],
        kicker: '12.04 · Abertura Ampla',
        title: 'Vitrine Totalmente Recolhível em 90° (HSW — 4 a 15+ painéis)',
        description:
          'Sistema suspenso sem trilho no chão que recolhe toda a frente da loja para o canto em galerias e cafés.',
        specs: '4 a 15+ Painéis HSW · Sem Trilho no Piso · Vão Aberto',
        abntRef: 'ABNT NBR 7199:2025',
        glassSpec: 'Vidro de segurança temperado 10mm ou laminado temperado conforme altura do pé-direito comercial',
        hardwareSpec: 'Trilho superior estrutural HSW, carros de roldanas articuladas de carga, estacionamento lateral 90° e fechaduras de piso',
        restrictions: 'Exige viga estrutural superior dimensionada para suportar o peso total concentrado no estacionamento dos painéis (ART/RRT sob responsabilidade da obra).',
        technicalDescription: 'Frente de loja modular sem trilho inferior, permitindo abertura total do vão durante o expediente e fechamento seguro alinhado ao fim do dia.',
      },
      {
        id: 'vit-12-05',
        code: '12.05',
        simVariant: 'vitrine-canto',
        categories: ['conceito'],
        kicker: '12.05 · Abertura Ampla',
        title: 'Vitrine Articulada / Camarão para Frentes de Lojas e Cafés',
        description:
          'Folhas dobráveis em zigue-zague que integram o salão comercial diretamente à calçada ou área coberta.',
        specs: 'Dobradiças Reforçadas · Abertura Ampla · Lojas & Cafés',
        abntRef: 'ABNT NBR 7199:2025',
        glassSpec: 'Vidro de segurança temperado 8/10mm ou laminado conforme dimensões das folhas articuladas',
        hardwareSpec: 'Trilho guia, dobradiças articuladas reforçadas, pivôs, trincos de travamento e puxadores comerciais',
        restrictions: 'Necessário prever área de recuo lateral livre para o pacote de folhas dobradas quando a frente da loja estiver aberta.',
        technicalDescription: 'Sistema articulado em folhas interligadas que dobram em zigue-zague para as laterais, maximizando a integração do comércio com galerias e varandas.',
      },
      {
        id: 'vit-12-06',
        code: '12.06',
        simVariant: 'junta-seca',
        categories: ['conceito'],
        kicker: '12.06 · Atendimento',
        title: 'Guichês, Passa-Volumes, Balcões Envidraçados e Portinholas',
        description:
          'Módulos de atendimento para portarias, farmácias, lotéricas e balcões com abertura segura e comunicação clara.',
        specs: 'Vidro Segurança · Furos / Passa-Documentos · Sob Medida',
        abntRef: 'ABNT NBR 7199:2025',
        glassSpec: 'Vidro temperado 8/10mm ou laminado de segurança com recortes e furos acústicos usinados antes da têmpera',
        hardwareSpec: 'Perfis de alumínio sob medida, ferragens de portinhola/correr, bandeja passa-volumes ou furos de comunicação',
        restrictions: 'Todo recorte, furo de voz ou abertura passa-documentos deve ser definido na medição antes do envio à têmpera industrial.',
        technicalDescription: 'Fechamento de balcões e guichês sob medida com ergonomia de atendimento, bordas lapidadas e proteção física para portarias e comércios.',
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
          'Projeto completo integrando a vitrine de esquina ao Revestimento em ACM.',
        footerMeta: 'Combo Loja Nova',
      },
    ],
    actionBannerEyebrow: 'Simulador Comercial Sob Medida',
    actionBannerTitle: 'Montando ou reformando sua loja em Umuarama?',
    actionBannerDesc:
      'Compare os layouts de vitrine no simulador, informe a frente da loja e envie os dados para agilizar a avaliação técnica.',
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
    botTitle: 'Simulador de Vitrine Comercial Sob Medida',
    botSubtitle:
      'Compare Extra Clear, junta seca e vitrine de esquina no diagrama interativo antes de enviar para o orçamento.',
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
    catalogEyebrow: 'ESPECIALIDADE 13 · 4 SERVIÇOS',
    catalogTitle: 'Selecione o Problema que Precisa Resolver',
    catalogSubtitle:
      'Abra qualquer serviço para conferir os pontos de revisão preventiva, critérios ABNT e solicitar avaliação técnica.',
    filters: [
      { id: 'todos', label: 'Todos os Reparos (4)' },
      { id: 'box-portas', label: 'Box, Portas & Molas' },
      { id: 'sacada-vedacao', label: 'Sacadas, Janelas & Vidros' },
    ],
    models: [
      {
        id: 'man-13-01',
        code: '13.01',
        simVariant: 'revisao-box',
        categories: ['box-portas'],
        kicker: '13.01 · Manutenção Preventiva',
        title: 'Manutenção de Sistemas de Correr, Telescópicos e Roldana Aparente',
        description:
          'Troca do kit de roldanas blindadas, batedores, guia inferior e regulagem de prumo em boxes e portas de correr.',
        specs: 'Roldanas Blindadas · Regulagem de Prumo · Silicone Neutro',
        abntRef: 'ABNT PR 1010 · NBR 14207 · NBR 7199:2025',
        glassSpec: 'Inspeção visual de bordas, folgas e integridade de vidros temperados/laminados existentes',
        hardwareSpec: 'Substituição de roldanas blindadas, batedores, guia inferior, limpeza de trilhos, alinhamento de prumo e renovação de silicone neutro',
        restrictions: 'Diagnóstico definitivo, compatibilidade de ferragens de terceiros e viabilidade de reaproveitamento do vidro dependem de vistoria presencial in loco.',
        technicalDescription: 'Revisão preventiva recomendada anualmente para eliminar atrito do vidro contra perfis ou piso, prevenindo travamentos e quebras súbitas por desalinhamento.',
      },
      {
        id: 'man-13-02',
        code: '13.02',
        simVariant: 'revisao-sacada',
        categories: ['sacada-vedacao'],
        kicker: '13.02 · Apartamentos',
        title: 'Manutenção de Cortinas de Sacada (Europeia e Roldanas)',
        description:
          'Alinhamento das folhas, substituição de roldanas desgastadas, troca de veda-frestas amarelados e lubrificação técnica.',
        specs: 'Alinhamento de Folhas · Veda-Frestas Novos · Deslize Leve',
        abntRef: 'ABNT NBR 16259 · ABNT PR 1010',
        glassSpec: 'Conferência de colagem estrutural dos perfis, esquadro das lâminas e integridade dos vidros temperados/laminados da sacada',
        hardwareSpec: 'Troca de roldanas compatíveis, escovas de vedação, veda-frestas transparentes, ajuste de travas de estacionamento e lubrificação técnica',
        restrictions: 'Sistemas antigos ou fora de padrão podem exigir avaliação de compatibilidade de peças in loco antes da confirmação do reparo.',
        technicalDescription: 'Revisão completa de envidraçamento de sacada para restaurar o deslizamento suave, a vedação contra chuva/vento e a segurança na abertura em 90°.',
      },
      {
        id: 'man-13-03',
        code: '13.03',
        simVariant: 'mola-piso',
        categories: ['box-portas'],
        kicker: '13.03 · Lojas, Clínicas e Prédios',
        title: 'Manutenção de Portas de Giro, Pivotantes e Vai-e-Vem',
        description:
          'Troca e regulagem de molas hidráulicas de piso, dobradiças, pivôs e alinhamento de fechaduras para evitar batidas secas.',
        specs: 'Mola Hidráulica Nova · Ajuste de Velocidade · Alinhamento',
        abntRef: 'ABNT PR 1010 · NBR 7199:2025',
        glassSpec: 'Verificação de folgas perimetrais e aperto controlado nas ferragens fixadas em vidro temperado/laminado',
        hardwareSpec: 'Substituição ou calibração de mola hidráulica de piso, pivôs, dobradiças, fechaduras e batentes amortecedores',
        restrictions: 'Molas com vazamento de óleo interno exigem substituição do corpo hidráulico; disponibilidade de encaixe na caixa existente é confirmada na vistoria técnica.',
        technicalDescription: 'Ajuste fino das duas velocidades de fechamento e realinhamento do eixo pivotante/giro para proteger clientes e evitar impacto seco nas bordas do vidro.',
      },
      {
        id: 'man-13-04',
        code: '13.04',
        simVariant: 'vedacao-cobertura',
        categories: ['sacada-vedacao'],
        kicker: '13.04 · Coberturas, Janelas e Troca',
        title: 'Manutenção de Janelas Projetantes, Basculantes, Coberturas e Troca de Vidro',
        description:
          'Troca de braços maxim-ar, renovação de vedação UV contra goteiras em coberturas e reposição sob medida de vidros trincados.',
        specs: 'Braços Inox · Silicone UV Neutro · Troca de Vidros',
        abntRef: 'ABNT PR 1010 · NBR 7199:2025 · NBR 10821',
        glassSpec: 'Reposição de vidros trincados ou quebrados sempre conforme norma de segurança da aplicação (laminado obrigatório em coberturas)',
        hardwareSpec: 'Braços projetantes/articulados em inox, fechos manuais, gaxetas EPDM e renovação de silicone estrutural cura neutra UV',
        restrictions: 'Atendimento focado em mecanismos manuais, vedação e substituição de vidros (não inclui revisão ou reparo de motores elétricos/automatizadores). Diagnóstico e orçamento definidos após vistoria técnica in loco.',
        technicalDescription: 'Correção de infiltrações por remoção integral do selante ressecado, substituição de ferragens manuais desgastadas e troca segura de vidros danificados.',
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
    actionBannerEyebrow: 'Manutenção Preventiva & Corretiva',
    actionBannerTitle: 'Box enroscando, porta batendo ou cobertura vazando?',
    actionBannerDesc:
      'Escolha o serviço correspondente no catálogo e envie sua solicitação para agendar vistoria e regulagem com nossa equipe técnica.',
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
    botTitle: 'Diagnóstico Interativo de Manutenção',
    botSubtitle:
      'Indique o componente com desgaste para visualizar o ponto de ajuste e enviar para atendimento técnico.',
  },
};
