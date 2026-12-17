import { ServiceSlug } from './types';

export type MediaProvenance = 'ai-provisional' | 'real-photo';

export interface SpecialtyMediaRecord {
  slug: ServiceSlug;
  indexNumber: string;
  imageUrl: string;
  provenance: MediaProvenance;
  provenanceLabel: string;
  alt: string;
  regionalCaption: string;
  isFlagship?: boolean;
}

/**
 * Registro centralizado de mídia das 15 especialidades da Vidraçaria Liderança.
 *
 * IMPORTANTE (Substituição futura por fotos reais):
 * Cada entrada vincula explicitamente a especialidade ao arquivo local e à sua procedência.
 * Quando as fotografias reais de obras executadas pela VL forem recebidas, basta substituir
 * `imageUrl`, alterar `provenance` para `'real-photo'`, atualizar `provenanceLabel` e `alt`.
 */
export const SPECIALTY_MEDIA_REGISTRY: Record<ServiceSlug, SpecialtyMediaRecord> = {
  'box-para-banheiro': {
    slug: 'box-para-banheiro',
    indexNumber: '01',
    imageUrl: '/src/assets/images/box_banheiro_umuarama_1795653031234.jpg',
    provenance: 'ai-provisional',
    provenanceLabel: 'Imagem ilustrativa gerada por IA',
    alt: 'Imagem ilustrativa de banheiro residencial contemporâneo inspirado na arquitetura do Noroeste do Paraná com box de vidro temperado 8mm e roldanas pretas aparentes.',
    regionalCaption: 'Referência residencial inspirada no Noroeste do Paraná',
  },
  'vidro-temperado': {
    slug: 'vidro-temperado',
    indexNumber: '02',
    imageUrl: '/src/assets/images/vidro_temperado_umuarama_1795653032962.jpg',
    provenance: 'ai-provisional',
    provenanceLabel: 'Imagem ilustrativa gerada por IA',
    alt: 'Imagem ilustrativa de área gourmet residencial com fechamento em painéis de vidro temperado 10mm integrados a jardim com palmeiras e ipê-amarelo.',
    regionalCaption: 'Área gourmet integrada · referência Umuarama / NW-PR',
  },
  'espelhos-sob-medida': {
    slug: 'espelhos-sob-medida',
    indexNumber: '03',
    imageUrl: '/src/assets/images/espelho_led_umuarama_1795653033556.jpg',
    provenance: 'ai-provisional',
    provenanceLabel: 'Imagem ilustrativa gerada por IA',
    alt: 'Imagem ilustrativa de sala de jantar e lavabo contemporâneos com painel em espelho bronze bisotado e espelho redondo com retroiluminação LED quente.',
    regionalCaption: 'Interiores contemporâneos · luz natural do Sul do Brasil',
  },
  'fechamento-de-sacada': {
    slug: 'fechamento-de-sacada',
    indexNumber: '04',
    imageUrl: '/src/assets/images/fechamento_sacada_umuarama_1795653034821.jpg',
    provenance: 'ai-provisional',
    provenanceLabel: 'Imagem ilustrativa gerada por IA',
    alt: 'Imagem ilustrativa de varanda gourmet de apartamento com cortina de vidro panorâmica retrátil e vista para área urbana arborizada inspirada em Umuarama.',
    regionalCaption: 'Varanda gourmet panorâmica · referência urbana Umuarama',
  },
  'guarda-corpo-de-vidro': {
    slug: 'guarda-corpo-de-vidro',
    indexNumber: '05',
    imageUrl: '/src/assets/images/guarda_corpo_umuarama_1795653035585.jpg',
    provenance: 'ai-provisional',
    provenanceLabel: 'Imagem ilustrativa gerada por IA',
    alt: 'Imagem ilustrativa de sobrado contemporâneo com guarda-corpo em vidro laminado, torres em aço inox 304 e jardim tropical com piscina e palmeiras.',
    regionalCaption: 'Escada externa e piscina · arquitetura Noroeste PR',
  },
  'portas-de-vidro': {
    slug: 'portas-de-vidro',
    indexNumber: '06',
    imageUrl: '/src/assets/images/portas_vidro_umuarama_1795653037657.jpg',
    provenance: 'ai-provisional',
    provenanceLabel: 'Imagem ilustrativa gerada por IA',
    alt: 'Imagem ilustrativa de sala de estar integrada à varanda gourmet com portas amplas de correr em vidro temperado 10mm e perfis pretos manuais.',
    regionalCaption: 'Integração sala e varanda gourmet · abertura manual leve',
  },
  'janelas-e-troca-de-vidro': {
    slug: 'janelas-e-troca-de-vidro',
    indexNumber: '07',
    imageUrl: '/src/assets/images/janelas_vidro_umuarama_1795653038212.jpg',
    provenance: 'ai-provisional',
    provenanceLabel: 'Imagem ilustrativa gerada por IA',
    alt: 'Imagem ilustrativa de residência moderna com janelas maxim-ar e janelas panorâmicas de correr em alumínio preto e vidro de controle solar.',
    regionalCaption: 'Janelas maxim-ar e correr · residência contemporânea PR',
  },
  'esquadrias-de-aluminio': {
    slug: 'esquadrias-de-aluminio',
    indexNumber: '08',
    imageUrl: '/src/assets/images/esquadrias_aluminio_umuarama_1795653039739.jpg',
    provenance: 'ai-provisional',
    provenanceLabel: 'Imagem ilustrativa gerada por IA',
    alt: 'Imagem ilustrativa de residência de alto padrão com esquadrias Linha Gold em alumínio preto, ripado amadeirado e paisagismo do Noroeste do Paraná.',
    regionalCaption: 'Linha Gold & ripados · condomínio residencial NW-PR',
  },
  'cobertura-de-vidro': {
    slug: 'cobertura-de-vidro',
    indexNumber: '09',
    imageUrl: '/src/assets/images/cobertura_vidro_umuarama_1795653039448.jpg',
    provenance: 'ai-provisional',
    provenanceLabel: 'Imagem ilustrativa gerada por IA',
    alt: 'Imagem ilustrativa de pergolado em madeira e alumínio preto coberto com vidro laminado de controle solar sobre área gourmet cercada por vegetação subtropical.',
    regionalCaption: 'Pergolado com controle solar · clima subtropical PR',
  },
  'divisorias-de-vidro': {
    slug: 'divisorias-de-vidro',
    indexNumber: '10',
    imageUrl: '/src/assets/images/divisorias_vidro_umuarama_1795653041281.jpg',
    provenance: 'ai-provisional',
    provenanceLabel: 'Imagem ilustrativa gerada por IA',
    alt: 'Imagem ilustrativa de clínica e escritório contemporâneo com divisória de vidro piso-teto estilo industrial com perfis pretos e isolamento acústico.',
    regionalCaption: 'Ambientes corporativos e clínicas · Umuarama / NW-PR',
  },
  'fachadas-de-vidro': {
    slug: 'fachadas-de-vidro',
    indexNumber: '11',
    imageUrl: '/src/assets/images/fachada_vidro_umuarama_1795653043701.jpg',
    provenance: 'ai-provisional',
    provenanceLabel: 'Imagem ilustrativa gerada por IA',
    alt: 'Imagem ilustrativa de edifício comercial em avenida arborizada inspirada em Umuarama com fachada em Pele de Vidro refletiva, brises e controle solar.',
    regionalCaption: 'Pele de Vidro comercial · avenida arborizada NW-PR',
  },
  'vitrines-comerciais': {
    slug: 'vitrines-comerciais',
    indexNumber: '12',
    imageUrl: '/src/assets/images/vitrine_comercial_umuarama_1795653044558.jpg',
    provenance: 'ai-provisional',
    provenanceLabel: 'Imagem ilustrativa gerada por IA',
    alt: 'Imagem ilustrativa de vitrine comercial de rua em vidro Extra Clear piso-teto com junta seca e iluminação interior acolhedora em avenida arborizada.',
    regionalCaption: 'Vitrine Extra Clear junta seca · comércio de rua PR',
  },
  'manutencao-de-vidros': {
    slug: 'manutencao-de-vidros',
    indexNumber: '13',
    imageUrl: '/src/assets/images/manutencao_vidros_umuarama_1795653044582.jpg',
    provenance: 'ai-provisional',
    provenanceLabel: 'Imagem ilustrativa gerada por IA',
    alt: 'Imagem ilustrativa de técnico realizando alinhamento de trilho e regulagem de roldanas em porta de vidro temperado com nível de precisão.',
    regionalCaption: 'Regulagem técnica de roldanas, molas e vedação',
  },
  'revestimento-acm': {
    slug: 'revestimento-acm',
    indexNumber: '14',
    imageUrl: '/src/assets/images/revestimento_acm_umuarama_1795653079530.jpg',
    provenance: 'ai-provisional',
    provenanceLabel: 'Imagem ilustrativa gerada por IA',
    alt: 'Imagem ilustrativa de fachada comercial contemporânea com revestimento em ACM grafite e champanhe em primeiro plano, juntas moduladas, vidro complementar e calçada arborizada.',
    regionalCaption: 'Carro-chefe comercial · fachada em ACM modulado',
    isFlagship: true,
  },
  'muro-de-vidro': {
    slug: 'muro-de-vidro',
    indexNumber: '15',
    imageUrl: '/src/assets/images/muro_vidro_umuarama_1795653080332.jpg',
    provenance: 'ai-provisional',
    provenanceLabel: 'Imagem ilustrativa gerada por IA',
    alt: 'Imagem ilustrativa de fachada frontal de residência contemporânea com muro de vidro laminado em colunas pretas revelando jardim com palmeiras-imperiais.',
    regionalCaption: 'Fechamento perimetral frontal · residência NW-PR',
  },
};

/**
 * Ordem editorial recomendada para vitrines e home blackout:
 * coloca Revestimento em ACM (14 — carro-chefe) em posição de destaque logo no início,
 * preservando os identificadores numéricos originais (01 a 15) de cada especialidade.
 */
export const EDITORIAL_FEATURED_ORDER: ServiceSlug[] = [
  'revestimento-acm',
  'box-para-banheiro',
  'muro-de-vidro',
  'fachadas-de-vidro',
  'esquadrias-de-aluminio',
  'fechamento-de-sacada',
  'guarda-corpo-de-vidro',
  'portas-de-vidro',
  'vidro-temperado',
  'cobertura-de-vidro',
  'espelhos-sob-medida',
  'janelas-e-troca-de-vidro',
  'divisorias-de-vidro',
  'vitrines-comerciais',
  'manutencao-de-vidros',
];
