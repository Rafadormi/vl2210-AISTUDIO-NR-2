/**
 * Registro centralizado de mídia arquitetônica 4:3 por código oficial de modelo.
 *
 * Permite conectar capas 4:3 (100% dos modelos ativos) e trios fotográficos (modelos
 * principais) às 11 especialidades servidas pelo SpecialtyPageEngine (02, 03 e 07 a 15),
 * mantendo manutenção centralizada e fallback vetorial/cinemático automático.
 */

// Fase 3 — 02 · Vidro Temperado (02.01 a 02.05)
import vt0201Capa from '../assets/images/vt_0201_capa_1797622483005.jpg';
import vt0202Capa from '../assets/images/vt_0202_capa_1797622484450.jpg';
import vt0203Capa from '../assets/images/vt_0203_capa_1797622484762.jpg';
import vt0204Capa from '../assets/images/vt_0204_capa_1797622484712.jpg';
import vt0205Ref from '../assets/images/vidro_temperado_umuarama_1795653032962.jpg';

export interface ModelExtraPhotoSlide {
  shortLabel: string;
  title: string;
  caption: string;
  imageUrl: string;
  imageAlt: string;
}

export interface ModelMediaBundle {
  coverUrl: string;
  coverAlt: string;
  /** Variações adicionais (slides 2 e 3) para modelos principais com carrossel 100% fotográfico */
  extraSlides?: [ModelExtraPhotoSlide, ModelExtraPhotoSlide];
}

export const MODEL_MEDIA_REGISTRY: Record<string, ModelMediaBundle> = {
  // 02 · Vidro Temperado
  '02.01': {
    coverUrl: vt0201Capa,
    coverAlt:
      'Painéis fixos autoportantes sem caixilho em vidro temperado incolor 10 mm com perfil U preto fosco e pinças em aço inox dividindo sala e circulação.',
  },
  '02.02': {
    coverUrl: vt0202Capa,
    coverAlt:
      'Conjunto de portas de correr em vidro temperado 10 mm autoportante com 4 folhas, ferragens pretas e fechadura central integrando área gourmet e jardim.',
  },
  '02.03': {
    coverUrl: vt0203Capa,
    coverAlt:
      'Sistema deslizante suspenso pré-furado em vidro temperado acidato 8 mm sobre trilho superior em aço inox escovado mantendo o piso totalmente livre entre cozinha e lavanderia.',
  },
  '02.04': {
    coverUrl: vt0204Capa,
    coverAlt:
      'Portinhas de giro sob bancada em vidro temperado fosco e prateleiras flutuantes em vidro temperado 10 mm com lapidação diamantada e suportes em aço inox.',
  },
  '02.05': {
    coverUrl: vt0205Ref,
    coverAlt:
      'Aplicações comparativas de vidros temperados, laminados e especiais com bordas lapidadas e ferragens em aço inox conforme ABNT NBR 7199:2025.',
  },
};

export function getModelMediaBundle(modelCode?: string): ModelMediaBundle | undefined {
  if (!modelCode) return undefined;
  return MODEL_MEDIA_REGISTRY[modelCode];
}
