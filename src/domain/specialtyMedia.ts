import { ServiceSlug } from './types';
// Etapa 1 — 6 especialidades prioritárias
import heroVidroTemperadoImg from '../assets/images/hero_vidro_temperado_1797549243312.jpg';
import heroGuardaCorpoImg from '../assets/images/hero_guarda_corpo_1797549243927.jpg';
import heroJanelasImg from '../assets/images/hero_janelas_1797549244035.jpg';
import heroEsquadriasImg from '../assets/images/hero_esquadrias_1797549246675.jpg';
import heroCoberturaImg from '../assets/images/hero_cobertura_1797549245031.jpg';
// Etapa 2 — Home + 5 especialidades prioritárias
import heroHomeImg from '../assets/images/hero_home_1797554004831.jpg';
import heroAcmImg from '../assets/images/hero_acm_1797554004292.jpg';
import heroBoxBanheiroImg from '../assets/images/hero_box_banheiro_1797554003788.jpg';
import heroSacadaImg from '../assets/images/hero_sacada_1797554005798.jpg';
import heroFachadasImg from '../assets/images/hero_fachadas_1797554007459.jpg';
import heroMurosImg from '../assets/images/hero_muros_1797554007103.jpg';
// Etapa 3 (Final) — 4 especialidades finais (16/16 concluídas)
import heroEspelhosImg from '../assets/images/hero_espelhos_1797555243534.jpg';
import heroDivisoriasImg from '../assets/images/hero_divisorias_1797555239311.jpg';
import heroVitrinesImg from '../assets/images/hero_vitrines_1797555240886.jpg';
import heroManutencaoImg from '../assets/images/hero_manutencao_1797555242608.jpg';
import heroPortasVidroImg from '../assets/images/hero_portas_vidro.jpg';
// Imagens de card/serviço ativas unificadas em src/assets/images/
import vidroTemperadoImg from '../assets/images/vidro_temperado_umuarama_1795653032962.jpg';
import guardaCorpoImg from '../assets/images/guarda_corpo_umuarama_1795653035585.jpg';
import janelasVidroImg from '../assets/images/janelas_vidro_umuarama_1795653038212.jpg';
import esquadriasAluminioImg from '../assets/images/esquadrias_aluminio_umuarama_1795653039739.jpg';
import coberturaVidroImg from '../assets/images/cobertura_vidro_umuarama_1795653039448.jpg';

export type MediaProvenance = 'ai-provisional' | 'real-photo';

export interface HomeHeroMediaRecord {
  imageUrl: string;
  provenance: MediaProvenance;
  provenanceLabel: string;
  illustrativeCaption: string;
  alt: string;
  regionalCaption: string;
  fallbackToSvgSimulator: boolean;
}

export interface SpecialtyMediaRecord {
  slug: ServiceSlug;
  indexNumber: string;
  imageUrl: string;
  heroImageUrl: string;
  provenance: MediaProvenance;
  provenanceLabel: string;
  illustrativeCaption: string;
  alt: string;
  regionalCaption: string;
  fallbackToSvgSimulator: boolean;
}

export const HOME_HERO_MEDIA: HomeHeroMediaRecord = {
  imageUrl: heroHomeImg,
  provenance: 'ai-provisional',
  provenanceLabel: 'Imagem ilustrativa',
  illustrativeCaption: 'Imagem ilustrativa** · Referência residencial · Umuarama e região',
  alt: 'Residência térrea contemporânea com varanda gourmet integrada em Umuarama, Paraná, equipada com amplas portas de correr em esquadrias de alumínio sob medida conforme projeto em tom grafite, vidro temperado transparente, porcelanato cinza claro, gramado e piscina discreta.',
  regionalCaption: 'Referência residencial · Umuarama e região',
  fallbackToSvgSimulator: true,
};

/**
 * Registro centralizado de mídia das 15 especialidades da Vidraçaria Liderança.
 *
 * Etapa 1 concluída: Portas de Vidro, Janelas, Esquadrias de Alumínio,
 * Cobertura de Vidro, Guarda-Corpo de Vidro e Vidro Temperado.
 *
 * Etapa 2 concluída: Home, Revestimento em ACM, Box para Banheiro,
 * Fechamento de Sacada, Fachadas de Vidro e Muros de Vidro.
 *
 * Etapa 3 (Final) concluída: Espelhos Sob Medida, Divisórias de Vidro,
 * Vitrines Comerciais e Manutenção de Vidros (16/16 páginas padronizadas).
 */
export const SPECIALTY_MEDIA_REGISTRY: Record<ServiceSlug, SpecialtyMediaRecord> = {
  'box-para-banheiro': {
    slug: 'box-para-banheiro',
    indexNumber: '01',
    imageUrl: heroBoxBanheiroImg,
    heroImageUrl: heroBoxBanheiroImg,
    provenance: 'ai-provisional',
    provenanceLabel: 'Imagem ilustrativa',
    illustrativeCaption:
      'Imagem ilustrativa** · Box de vidro temperado com roldanas inox · Umuarama e região',
    alt: 'Banheiro residencial moderno no Paraná com box de vidro temperado transparente, ferragens deslizantes minimalistas em aço inox escovado, roldanas superiores aparentes e porcelanato neutro claro.',
    regionalCaption: 'Box de vidro temperado com roldanas inox · Umuarama e região',
    fallbackToSvgSimulator: true,
  },
  'vidro-temperado': {
    slug: 'vidro-temperado',
    indexNumber: '02',
    imageUrl: vidroTemperadoImg,
    heroImageUrl: heroVidroTemperadoImg,
    provenance: 'ai-provisional',
    provenanceLabel: 'Imagem ilustrativa',
    illustrativeCaption:
      'Imagem ilustrativa** · Vidro temperado autoportante · ferragens em aço inox',
    alt: 'Painéis autoportantes em vidro temperado transparente com bordas lapidadas, conectores pontuais e pinças em aço inox em transição arquitetônica de showroom e escritório.',
    regionalCaption: 'Vidro temperado autoportante · ferragens em aço inox',
    fallbackToSvgSimulator: true,
  },
  'espelhos-sob-medida': {
    slug: 'espelhos-sob-medida',
    indexNumber: '03',
    imageUrl: heroEspelhosImg,
    heroImageUrl: heroEspelhosImg,
    provenance: 'ai-provisional',
    provenanceLabel: 'Imagem ilustrativa',
    illustrativeCaption:
      'Imagem ilustrativa** · Espelho lapidado com LED indireto neutro · Umuarama e região',
    alt: 'Lavabo residencial contemporâneo em Umuarama, Paraná, equipado com amplo espelho prata retangular sem moldura, bordas lapidadas e iluminação LED traseira indireta branco-neutra sobre bancada em porcelanato claro e cinza mineral.',
    regionalCaption: 'Espelho lapidado com LED indireto neutro · Umuarama e região',
    fallbackToSvgSimulator: true,
  },
  'fechamento-de-sacada': {
    slug: 'fechamento-de-sacada',
    indexNumber: '04',
    imageUrl: heroSacadaImg,
    heroImageUrl: heroSacadaImg,
    provenance: 'ai-provisional',
    provenanceLabel: 'Imagem ilustrativa',
    illustrativeCaption:
      'Imagem ilustrativa** · Cortina de vidro panorâmica retrátil · Umuarama e região',
    alt: 'Sacada de apartamento moderno em Umuarama, Paraná, equipada com cortina de vidro retrátil sem perfis verticais (sistema europeu) parcialmente recolhida no canto com vista aberta da cidade.',
    regionalCaption: 'Cortina de vidro panorâmica retrátil · Umuarama e região',
    fallbackToSvgSimulator: true,
  },
  'guarda-corpo-de-vidro': {
    slug: 'guarda-corpo-de-vidro',
    indexNumber: '05',
    imageUrl: guardaCorpoImg,
    heroImageUrl: heroGuardaCorpoImg,
    provenance: 'ai-provisional',
    provenanceLabel: 'Imagem ilustrativa',
    illustrativeCaption:
      'Imagem ilustrativa** · Guarda-corpo laminado embutido · corrimão em aço inox',
    alt: 'Guarda-corpo estrutural em vidro laminado de segurança embutido em perfil U de baixa altura com corrimão em aço inox escovado em escada externa e varanda no Paraná.',
    regionalCaption: 'Guarda-corpo laminado embutido · corrimão em aço inox',
    fallbackToSvgSimulator: true,
  },
  'portas-de-vidro': {
    slug: 'portas-de-vidro',
    indexNumber: '06',
    imageUrl: heroPortasVidroImg,
    heroImageUrl: heroPortasVidroImg,
    provenance: 'ai-provisional',
    provenanceLabel: 'Referência arquitetônica',
    illustrativeCaption:
      'Integração sala e área gourmet · 16 sistemas de abertura sob medida',
    alt: 'Integração entre sala de estar e área gourmet externa por meio de portas de vidro temperado e esquadrias de alumínio sob medida conforme projeto em tom grafite.',
    regionalCaption: 'Integração sala e área gourmet · portas sob medida',
    fallbackToSvgSimulator: true,
  },
  'janelas-e-troca-de-vidro': {
    slug: 'janelas-e-troca-de-vidro',
    indexNumber: '07',
    imageUrl: janelasVidroImg,
    heroImageUrl: heroJanelasImg,
    provenance: 'ai-provisional',
    provenanceLabel: 'Imagem ilustrativa',
    illustrativeCaption:
      'Imagem ilustrativa** · Janelas amplas 4 folhas · ventilação e luminosidade natural',
    alt: 'Sala contemporânea com amplas janelas de correr de 4 folhas em esquadrias de alumínio sob medida conforme projeto em tom grafite e vidro transparente voltadas para jardim brasileiro.',
    regionalCaption: 'Janelas amplas 4 folhas · ventilação e luminosidade natural',
    fallbackToSvgSimulator: true,
  },
  'esquadrias-de-aluminio': {
    slug: 'esquadrias-de-aluminio',
    indexNumber: '08',
    imageUrl: esquadriasAluminioImg,
    heroImageUrl: heroEsquadriasImg,
    provenance: 'ai-provisional',
    provenanceLabel: 'Imagem ilustrativa',
    illustrativeCaption:
      'Imagem ilustrativa** · Esquadrias de alumínio sob medida conforme projeto',
    alt: 'Fachada residencial contemporânea equipada com esquadrias de alumínio sob medida conforme projeto em grafite escuro, portas multi-folhas deslizantes e geometria limpa.',
    regionalCaption: 'Esquadrias de alumínio sob medida conforme projeto',
    fallbackToSvgSimulator: true,
  },
  'cobertura-de-vidro': {
    slug: 'cobertura-de-vidro',
    indexNumber: '09',
    imageUrl: coberturaVidroImg,
    heroImageUrl: heroCoberturaImg,
    provenance: 'ai-provisional',
    provenanceLabel: 'Imagem ilustrativa',
    illustrativeCaption:
      'Imagem ilustrativa** · Cobertura em vidro laminado · pergolado e áreas externas',
    alt: 'Pergolado residencial com cobertura em vidro laminado de segurança sobre estrutura escura em alumínio sob medida, drenagem inclinada e iluminação natural sobre piso em porcelanato.',
    regionalCaption: 'Cobertura em vidro laminado · pergolado e áreas externas',
    fallbackToSvgSimulator: true,
  },
  'divisorias-de-vidro': {
    slug: 'divisorias-de-vidro',
    indexNumber: '10',
    imageUrl: heroDivisoriasImg,
    heroImageUrl: heroDivisoriasImg,
    provenance: 'ai-provisional',
    provenanceLabel: 'Imagem ilustrativa',
    illustrativeCaption:
      'Imagem ilustrativa** · Divisórias piso-teto em vidro temperado · ambientes corporativos',
    alt: 'Sala de reuniões corporativa e clínica contemporânea em Umuarama, Paraná, com divisórias de vidro temperado incolor piso-teto, perfis finos de alumínio grafite fosco e porta de giro em vidro integrada.',
    regionalCaption: 'Divisórias piso-teto em vidro temperado · ambientes corporativos',
    fallbackToSvgSimulator: true,
  },
  'fachadas-de-vidro': {
    slug: 'fachadas-de-vidro',
    indexNumber: '11',
    imageUrl: heroFachadasImg,
    heroImageUrl: heroFachadasImg,
    provenance: 'ai-provisional',
    provenanceLabel: 'Imagem ilustrativa',
    illustrativeCaption: 'Imagem ilustrativa** · Pele de Vidro corporativa · Umuarama e região',
    alt: 'Edifício comercial corporativo de dois pavimentos em Umuarama, Paraná, com fachada contínua em pele de vidro azul-acinzentado com colagem estrutural e perfis em alumínio grafite escuro.',
    regionalCaption: 'Pele de Vidro corporativa · Umuarama e região',
    fallbackToSvgSimulator: true,
  },
  'vitrines-comerciais': {
    slug: 'vitrines-comerciais',
    indexNumber: '12',
    imageUrl: heroVitrinesImg,
    heroImageUrl: heroVitrinesImg,
    provenance: 'ai-provisional',
    provenanceLabel: 'Imagem ilustrativa',
    illustrativeCaption:
      'Imagem ilustrativa** · Vitrine panorâmica Extra Clear e porta dupla inox · comércio de rua',
    alt: 'Vitrine comercial térrea contemporânea em Umuarama, Paraná, com amplos painéis panorâmicos em vidro Extra Clear e porta dupla de giro integrada com puxadores em aço inox escovado.',
    regionalCaption: 'Vitrine panorâmica Extra Clear e porta dupla inox · comércio de rua',
    fallbackToSvgSimulator: true,
  },
  'manutencao-de-vidros': {
    slug: 'manutencao-de-vidros',
    indexNumber: '13',
    imageUrl: heroManutencaoImg,
    heroImageUrl: heroManutencaoImg,
    provenance: 'ai-provisional',
    provenanceLabel: 'Imagem ilustrativa',
    illustrativeCaption:
      'Imagem ilustrativa** · Regulagem de roldanas em inox e alinhamento de trilhos',
    alt: 'Detalhe arquitetônico de porta de correr em vidro e perfil de alumínio grafite fosco em residência moderna em Umuarama, Paraná, destacando roldanas em aço inox escovado precisamente alinhadas sobre trilho superior limpo.',
    regionalCaption: 'Regulagem de roldanas em inox e alinhamento de trilhos',
    fallbackToSvgSimulator: true,
  },
  'muro-de-vidro': {
    slug: 'muro-de-vidro',
    indexNumber: '14',
    imageUrl: heroMurosImg,
    heroImageUrl: heroMurosImg,
    provenance: 'ai-provisional',
    provenanceLabel: 'Imagem ilustrativa',
    illustrativeCaption:
      'Imagem ilustrativa** · Muro de vidro temperado com portão integrado · Umuarama e região',
    alt: 'Perímetro frontal de residência térrea contemporânea em Umuarama, Paraná, com muro de vidro temperado transparente montado sobre mureta branca com prolongadores em aço inox escovado e portão social de vidro integrado.',
    regionalCaption: 'Muro de vidro temperado com portão integrado · Umuarama e região',
    fallbackToSvgSimulator: true,
  },
  'revestimento-acm': {
    slug: 'revestimento-acm',
    indexNumber: '15',
    imageUrl: heroAcmImg,
    heroImageUrl: heroAcmImg,
    provenance: 'ai-provisional',
    provenanceLabel: 'Imagem ilustrativa',
    illustrativeCaption:
      'Imagem ilustrativa** · Fachada modular em ACM · Umuarama e região',
    alt: 'Fachada comercial moderna em Umuarama, Paraná, revestida em painéis arquitetônicos de ACM grafite escuro e metálico com juntas precisas, geometria limpa e portas de entrada em vidro transparente integradas.',
    regionalCaption: 'Fachada modular em ACM · Umuarama e região',
    fallbackToSvgSimulator: true,
  },
};

export function getSpecialtyMedia(slug: ServiceSlug): SpecialtyMediaRecord {
  return SPECIALTY_MEDIA_REGISTRY[slug];
}

// Mídia dos modelos de 06 · Portas de Vidro centralizada via imports estáticos em PORTA_MEDIA_BUNDLES (PortasDeVidroPage)

/**
 * Ordem editorial recomendada para vitrines e home (01 a 15):
 * prioriza as especialidades principais de vidro mantendo a numeração oficial (01 a 15).
 */
export const EDITORIAL_FEATURED_ORDER: ServiceSlug[] = [
  'box-para-banheiro',
  'portas-de-vidro',
  'fechamento-de-sacada',
  'janelas-e-troca-de-vidro',
  'espelhos-sob-medida',
  'guarda-corpo-de-vidro',
  'vidro-temperado',
  'esquadrias-de-aluminio',
  'cobertura-de-vidro',
  'divisorias-de-vidro',
  'fachadas-de-vidro',
  'vitrines-comerciais',
  'manutencao-de-vidros',
  'muro-de-vidro',
  'revestimento-acm',
];
