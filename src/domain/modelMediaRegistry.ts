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

// Fase 4 — 03 · Espelhos Sob Medida (03.01 a 03.05)
import espelho0301Capa from '../assets/images/espelho_0301_capa_1797642067039.jpg';
import espelho0302Capa from '../assets/images/espelho_0302_capa_1797642068101.jpg';
import espelho0303LedRef from '../assets/images/espelho_led_umuarama_1795653033556.jpg';
import espelho0304Capa from '../assets/images/espelho_0304_capa_1797642070704.jpg';
import espelho0305Capa from '../assets/images/espelho_0305_capa_1797642071310.jpg';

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

  // 03 · Espelhos Sob Medida
  '03.01': {
    coverUrl: espelho0301Capa,
    coverAlt:
      'Espelho prata cristal 4/5 mm lapidado fixado de forma oculta com adesivo de cura neutra sobre parede em porcelanato claro acima da bancada do banheiro conforme ABNT NBR 15198.',
  },
  '03.02': {
    coverUrl: espelho0302Capa,
    coverAlt:
      'Painel de espelho cristal de parede inteira modulado do piso ao teto com juntas verticais alinhadas e reflexo fiel sem distorção em sala ampla.',
  },
  '03.03': {
    coverUrl: espelho0303LedRef,
    coverAlt:
      'Espelho sob medida com retroiluminação LED indireta uniforme e efeito flutuante instalado em banheiro contemporâneo com fixação neutra.',
  },
  '03.04': {
    coverUrl: espelho0304Capa,
    coverAlt:
      'Portas deslizantes de guarda-roupa planejado revestidas sob medida com espelho cristal bronze lapidado e perfis puxadores slim em alumínio.',
  },
  '03.05': {
    coverUrl: espelho0305Capa,
    coverAlt:
      'Espelho orgânico em corte CNC com bordas polidas aplicado sobre painel ripado em hall de entrada contemporâneo com composição geométrica lateral.',
  },
};

export function getModelMediaBundle(modelCode?: string): ModelMediaBundle | undefined {
  if (!modelCode) return undefined;
  return MODEL_MEDIA_REGISTRY[modelCode];
}
