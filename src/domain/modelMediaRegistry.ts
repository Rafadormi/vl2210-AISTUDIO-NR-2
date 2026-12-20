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

// Fase 5 — 07 · Janelas e Troca de Vidro (18/18 capas concluídas + variações principais)
import jan0701Capa from '../assets/images/jan_0701_capa.jpg';
import jan0702Capa from '../assets/images/jan_0702_capa.jpg';
import jan0703Capa from '../assets/images/jan_0703_capa.jpg';
import jan0703Var2 from '../assets/images/jan_0703_var2.jpg';
import jan0703Var3 from '../assets/images/jan_0703_var3.jpg';
import jan0704Capa from '../assets/images/jan_0704_capa.jpg';
import jan0704Var2 from '../assets/images/jan_0704_var2.jpg';
import jan0704Var3 from '../assets/images/jan_0704_var3.jpg';
import jan0705Capa from '../assets/images/jan_0705_capa.jpg';
import jan0706Capa from '../assets/images/jan_0706_capa.jpg';
import jan0707Capa from '../assets/images/jan_0707_capa.jpg';
import jan0707Var2 from '../assets/images/jan_0707_var2.jpg';
import jan0707Var3 from '../assets/images/jan_0707_var3.jpg';
import jan0708Capa from '../assets/images/jan_0708_capa.jpg';
import jan0709Capa from '../assets/images/jan_0709_capa.jpg';
import jan0710Capa from '../assets/images/jan_0710_capa.jpg';
import jan0711Capa from '../assets/images/jan_0711_capa.jpg';
import jan0712Capa from '../assets/images/jan_0712_capa.jpg';
import jan0713Capa from '../assets/images/jan_0713_capa_1797721042482.jpg';
import jan0714Capa from '../assets/images/jan_0714_capa.jpg';
import jan0715Capa from '../assets/images/jan_0715_capa_1797721042823.jpg';
import jan0716Capa from '../assets/images/jan_0716_capa_1797721045054.jpg';
import jan0717Capa from '../assets/images/jan_0717_capa_1797721045889.jpg';
import jan0718Capa from '../assets/images/jan_0718_capa_1797721047659.jpg';

// Fase 6 — 08 · Esquadrias de Alumínio (5/5 capas concluídas + 4 variações principais)
import esq0801Capa from '../assets/images/esq_0801_capa.jpg';
import esq0801Var2 from '../assets/images/esq_0801_var2_1797726795769.jpg';
import esq0801Var3 from '../assets/images/esq_0801_var3_1797726796789.jpg';
import esq0802Capa from '../assets/images/esq_0802_capa_1797721047395.jpg';
import esq0803Capa from '../assets/images/esq_0803_capa_1797726797641.jpg';
import esq0803Var2 from '../assets/images/esq_0803_var2_1797726799403.jpg';
import esq0803Var3 from '../assets/images/esq_0803_var3_1797726799766.jpg';
import esq0804Capa from '../assets/images/esq_0804_capa_1797726802206.jpg';
import esq0805Ref from '../assets/images/esquadrias_aluminio_umuarama_1795653039739.jpg';

// Fase 7 — 09 · Cobertura de Vidro (5/5 capas ativas concluídas + variações 09.01; 09.03 oculto)
import cob0901Ref from '../assets/images/cobertura_vidro_umuarama_1795653039448.jpg';
import cob0901Var2 from '../assets/images/cob_0901_var2_1797729978983.jpg';
import cob0901Var3 from '../assets/images/cob_0901_var3_1797729979968.jpg';
import cob0902Capa from '../assets/images/cob_0902_capa_1797729980510.jpg';
import cob0904Capa from '../assets/images/cob_0904_capa_1797729983230.jpg';
import cob0905Capa from '../assets/images/cob_0905_capa_1797729985320.jpg';
import cob0906Capa from '../assets/images/cob_0906_capa_1797729986555.jpg';

// Fase 8 — 10 · Divisórias de Vidro (7/7 capas concluídas + 4 variações principais)
import div1001Capa from '../assets/images/div_1001_capa_1797731000677.jpg';
import div1002Capa from '../assets/images/div_1002_capa_1797731001250.jpg';
import div1002Var2 from '../assets/images/div_1002_var2_1797731271355.jpg';
import div1002Var3 from '../assets/images/div_1002_var3_1797731273039.jpg';
import div1003Capa from '../assets/images/div_1003_capa_1797731002499.jpg';
import div1004Capa from '../assets/images/div_1004_capa_1797731005158.jpg';
import div1005Capa from '../assets/images/div_1005_capa_1797731005770.jpg';
import div1005Var2 from '../assets/images/div_1005_var2_1797731273275.jpg';
import div1005Var3 from '../assets/images/div_1005_var3_1797731275122.jpg';
import div1006Capa from '../assets/images/div_1006_capa_1797731006795.jpg';
import div1007Capa from '../assets/images/div_1007_capa_1797731271363.jpg';

// Fase 9 — 11 · Fachadas de Vidro (5/5 capas concluídas + 4 variações principais)
import fac1101Capa from '../assets/images/fac_1101_capa_1797731788131.jpg';
import fac1101Var2 from '../assets/images/fac_1101_var2_1797732018411.jpg';
import fac1101Var3 from '../assets/images/fac_1101_var3_1797732020632.jpg';
import fac1102Capa from '../assets/images/fac_1102_capa_1797731789922.jpg';
import fac1102Var2 from '../assets/images/fac_1102_var2_1797732020967.jpg';
import fac1102Var3 from '../assets/images/fac_1102_var3_1797732021238.jpg';
import fac1103Capa from '../assets/images/fac_1103_capa_1797731790149.jpg';
import fac1104Capa from '../assets/images/fac_1104_capa_1797731789383.jpg';
import fac1105Capa from '../assets/images/fac_1105_capa_1797731790450.jpg';

// Fase 10 — 12 · Vitrines Comerciais (6/6 capas concluídas + 4 variações principais)
import vit1201Capa from '../assets/images/vit_1201_capa_1797733348139.jpg';
import vit1201Var2 from '../assets/images/vit_1201_var2_1797733700363.jpg';
import vit1201Var3 from '../assets/images/vit_1201_var3_1797733701962.jpg';
import vit1202Capa from '../assets/images/vit_1202_capa_1797733350204.jpg';
import vit1202Var2 from '../assets/images/vit_1202_var2_1797733702743.jpg';
import vit1202Var3 from '../assets/images/vit_1202_var3_1797733703851.jpg';
import vit1203Capa from '../assets/images/vit_1203_capa_1797733350497.jpg';
import vit1204Capa from '../assets/images/vit_1204_capa_1797733352677.jpg';
import vit1205Capa from '../assets/images/vit_1205_capa_1797733352976.jpg';
import vit1206Capa from '../assets/images/vit_1206_capa_1797733354243.jpg';

// Fase 11 — 13 · Manutenção de Vidros (4/4 capas concluídas + 4 variações principais)
import man1301Capa from '../assets/images/man_1301_capa_1797735025975.jpg';
import man1301Var2 from '../assets/images/man_1301_var2_1797735025852.jpg';
import man1301Var3 from '../assets/images/man_1301_var3_1797735026795.jpg';
import man1302Capa from '../assets/images/man_1302_capa_1797735029139.jpg';
import man1302Var2 from '../assets/images/man_1302_var2_1797735341964.jpg';
import man1302Var3 from '../assets/images/man_1302_var3_1797735342542.jpg';
import man1303Capa from '../assets/images/man_1303_capa_1797735028269.jpg';
import man1304Capa from '../assets/images/man_1304_capa_1797735028622.jpg';

// Fase 12 — 14 · Muro de Vidro (5/5 capas concluídas + 4 variações principais)
import muro1401Capa from '../assets/images/muro_1401_capa_1797735687124.jpg';
import muro1401Var2 from '../assets/images/muro_1401_var2_1797735687533.jpg';
import muro1401Var3 from '../assets/images/muro_1401_var3_1797735688365.jpg';
import muro1402Capa from '../assets/images/muro_1402_capa_1797735689880.jpg';
import muro1403Ref from '../assets/images/muro_vidro_umuarama_1795653080332.jpg';
import muro1404Capa from '../assets/images/muro_1404_capa_1797735690458.jpg';
import muro1404Var2 from '../assets/images/muro_1404_var2_1797736347007.jpg';
import muro1404Var3 from '../assets/images/muro_1404_var3_1797736346059.jpg';
import muro1405Capa from '../assets/images/muro_1405_capa_1797735692188.jpg';

// Fase 13 — 15 · Revestimento em ACM (7/7 capas concluídas + 4 variações principais)
import acm1501Ref from '../assets/images/revestimento_acm_umuarama_1795653079530.jpg';
import acm1501Var2 from '../assets/images/acm_1501_var2_1797736962366.jpg';
import acm1501Var3 from '../assets/images/acm_1501_var3_1797736964554.jpg';
import acm1502Capa from '../assets/images/acm_1502_capa_1797736574312.jpg';
import acm1503Capa from '../assets/images/acm_1503_capa_1797736575227.jpg';
import acm1504Capa from '../assets/images/acm_1504_capa_1797736576685.jpg';
import acm1505Capa from '../assets/images/acm_1505_capa_1797736578389.jpg';
import acm1505Var2 from '../assets/images/acm_1505_var2_1797736965011.jpg';
import acm1505Var3 from '../assets/images/acm_1505_var3_1797736965039.jpg';
import acm1506Capa from '../assets/images/acm_1506_capa_1797736578837.jpg';
import acm1507Capa from '../assets/images/acm_1507_capa_1797736579771.jpg';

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

  // 07 · Janelas e Troca de Vidro
  '07.01': {
    coverUrl: jan0701Capa,
    coverAlt:
      'Janela fixa retangular em vidro temperado incolor 8 mm com bandeira fixa superior em perfis slim de alumínio preto fosco com guarnições EPDM voltada para jardim residencial.',
  },
  '07.02': {
    coverUrl: jan0702Capa,
    coverAlt:
      'Janela fixa geométrica sob medida acompanhando a inclinação da cobertura em madeira freijó com perfis de alumínio grafite fosco e vidro temperado incolor em sala ampla.',
  },
  '07.03': {
    coverUrl: jan0703Capa,
    coverAlt:
      'Janela de correr 2 folhas (1F + 1M) em esquadria de alumínio preto fosco com trilho duplo drenado e vidro temperado incolor 8 mm parcialmente aberta para jardim residencial.',
    extraSlides: [
      {
        shortLabel: 'Acabamento Branco',
        title: 'Correr 2 Folhas em Alumínio Branco Eletrostático',
        caption:
          'Aplicação sobre bancada com duas folhas deslizantes paralelas, vedação perimetral e deslize leve sem invadir o ambiente interno.',
        imageUrl: jan0703Var2,
        imageAlt:
          'Janela de correr 2 folhas em alumínio branco eletrostático com vidro temperado incolor instalada sobre bancada clara voltada para jardim lateral.',
      },
      {
        shortLabel: 'Trilho & Fecho',
        title: 'Detalhe Técnico do Trilho Drenado e Fecho Bate-Fecha',
        caption:
          'Trilho inferior em alumínio grafite fosco com furos de drenagem pluvial, escovas de vedação e fecho vertical de alta firmeza.',
        imageUrl: jan0703Var3,
        imageAlt:
          'Detalhe aproximado de janela de correr em alumínio grafite fosco destacando trilho duplo drenado, escovas de vedação, vidro temperado 8 mm e fecho vertical.',
      },
    ],
  },
  '07.04': {
    coverUrl: jan0704Capa,
    coverAlt:
      'Janela de correr 3 folhas telescópica (1F + 2M) em alumínio grafite fosco com duas folhas móveis recolhidas sobre a folha fixa liberando cerca de dois terços do vão para ventilação.',
    extraSlides: [
      {
        shortLabel: 'Acabamento Preto',
        title: 'Correr 3 Folhas em Alumínio Preto Fosco (Home Office)',
        caption:
          'Configuração versátil com folha móvel recolhida atrás da folha fixa mantendo iluminação natural e circulação de ar acima da bancada.',
        imageUrl: jan0704Var2,
        imageAlt:
          'Janela de correr 3 folhas em alumínio preto fosco instalada acima de bancada de madeira clara em escritório residencial voltado para jardim.',
      },
      {
        shortLabel: 'Trilho Triplo',
        title: 'Detalhe Técnico das 3 Pistas Paralelas Telescópicas',
        caption:
          'Trilho triplo em alumínio grafite fosco com guias paralelas independentes e escovas de vedação para empilhamento suave das folhas.',
        imageUrl: jan0704Var3,
        imageAlt:
          'Detalhe aproximado do trilho inferior triplo em alumínio grafite fosco mostrando três pistas paralelas, escovas de vedação e folhas de vidro alinhadas.',
      },
    ],
  },
  '07.05': {
    coverUrl: jan0705Capa,
    coverAlt:
      'Janela de correr 4 folhas (2F + 2M) em alumínio preto fosco com abertura central simétrica sobre peitoril em sala residencial voltada para jardim.',
  },
  '07.06': {
    coverUrl: jan0706Capa,
    coverAlt:
      'Janela panorâmica de correr 6 folhas em alumínio grafite fosco multi-trilhos com recolhimento telescópico lateral instalada sobre peitoril em sala ampla.',
  },
  '07.07': {
    coverUrl: jan0707Capa,
    coverAlt:
      'Janela de abrir / giro vertical 2 folhas em alumínio preto fosco com abertura interna de 100% do vão, dobradiças laterais e cremone central voltada para jardim.',
    extraSlides: [
      {
        shortLabel: '1 Folha Prata',
        title: 'Giro Vertical 1 Folha em Alumínio Anodizado Prata',
        caption:
          'Folha única com abertura externa, vedação perimetral por compressão em EPDM e maçaneta ergonômica em alumínio.',
        imageUrl: jan0707Var2,
        imageAlt:
          'Janela de giro vertical 1 folha em alumínio anodizado prata fosco aberta para fora em corredor residencial com jardim.',
      },
      {
        shortLabel: 'Dobradiça & EPDM',
        title: 'Detalhe Técnico da Dobradiça Inox e Vedação EPDM',
        caption:
          'Dobradiça reforçada em aço inox escovado, borracha perimetral contínua de vedação e fecho cremone em alumínio preto fosco.',
        imageUrl: jan0707Var3,
        imageAlt:
          'Detalhe aproximado de janela de abrir em alumínio preto fosco mostrando dobradiça em aço inox, guarnição EPDM e fecho cremone.',
      },
    ],
  },
  '07.08': {
    coverUrl: jan0708Capa,
    coverAlt:
      'Janela maxim-ar projetante deslizante em alumínio preto fosco com vidro acidato fosco, braços articulados em aço inox e alavanca central sobre bancada.',
  },
  '07.09': {
    coverUrl: jan0709Capa,
    coverAlt:
      'Janela projetante de topo em alumínio grafite fosco articulada na borda superior com braços limitadores em aço inox instalada acima de patamar de escada.',
  },
  '07.10': {
    coverUrl: jan0710Capa,
    coverAlt:
      'Janela de tombar com tombamento interno em alumínio branco eletrostático com limitadores em aço inox mantendo a fachada externa nivelada.',
  },
  '07.11': {
    coverUrl: jan0711Capa,
    coverAlt:
      'Janela basculante de 4 módulos acoplados em alumínio anodizado prata fosco com acionamento por alavanca lateral e vidro texturizado em lavanderia.',
  },
  '07.12': {
    coverUrl: jan0712Capa,
    coverAlt:
      'Janela pivotante vertical em alumínio preto fosco girando sobre eixo vertical central para ventilação e limpeza prática das faces do vidro.',
  },
  '07.13': {
    coverUrl: jan0713Capa,
    coverAlt:
      'Janela oscilobatente 2 folhas em alumínio grafite fosco com folha esquerda tombada no topo para ventilação segura, maçaneta multiponto e guarnições EPDM em dormitório residencial.',
  },
  '07.14': {
    coverUrl: jan0714Capa,
    coverAlt:
      'Janela osciloparalela (1F + 1M) em alumínio grafite fosco com tombamento superior para ventilação segura e ferragem multiponto de alta estanqueidade.',
  },
  '07.15': {
    coverUrl: jan0715Capa,
    coverAlt:
      'Janela articulada camarão sanfonada de 4 folhas em alumínio preto fosco e vidro temperado 8 mm recolhida em zigue-zague sobre bancada passa-pratos entre cozinha e varanda gourmet.',
  },
  '07.16': {
    coverUrl: jan0716Capa,
    coverAlt:
      'Janela guilhotina vertical de 2 folhas contrabalançadas em alumínio preto fosco com abertura deslizante vertical sem projeção externa sobre peitoril em escritório residencial.',
  },
  '07.17': {
    coverUrl: jan0717Capa,
    coverAlt:
      'Janela em alumínio branco eletrostático com folhas de veneziana de correr, vidro incolor e caixa superior integrada de persiana com recolhedor manual por fita em dormitório.',
  },
  '07.18': {
    coverUrl: jan0718Capa,
    coverAlt:
      'Janela panorâmica piso-teto acústica em vidro laminado espesso e perfis estruturais de alumínio grafite fosco com vedação perimetral EPDM em sala residencial voltada para jardim.',
  },

  // 08 · Esquadrias de Alumínio
  '08.01': {
    coverUrl: esq0801Capa,
    coverAlt:
      'Esquadria de correr multi-trilhos reforçada de 6 folhas em alumínio grafite fosco piso-teto integrando sala de estar e área gourmet ao jardim residencial sob medida.',
    extraSlides: [
      {
        shortLabel: 'Acabamento Preto',
        title: 'Multi-Trilhos 4 Folhas Preto Fosco para Área Gourmet',
        caption:
          'Folhas piso-teto empilhadas lateralmente sobre trilho embutido nivelado, conectando sala e varanda com vão amplo.',
        imageUrl: esq0801Var2,
        imageAlt:
          'Esquadria de correr multi-trilhos reforçada em alumínio preto fosco com 4 folhas piso-teto recolhidas integrando sala de estar e varanda gourmet.',
      },
      {
        shortLabel: 'Trilho & Roldana',
        title: 'Detalhe Técnico do Trilho Multi-Pistas Drenado e Roldana Blindada',
        caption:
          'Perfil estrutural de 32 a 42 mm com roldanas de alta carga, escovas perimetrais densas, drenagem pluvial e fecho concha embutido.',
        imageUrl: esq0801Var3,
        imageAlt:
          'Detalhe aproximado do trilho inferior multi-pistas em alumínio grafite fosco destacando drenagem pluvial, escovas de vedação, roldana blindada e fecho concha.',
      },
    ],
  },
  '08.02': {
    coverUrl: esq0802Capa,
    coverAlt:
      'Esquadria de alumínio sob medida em perfil 32 mm preto fosco de giro e oscilobatente com travamento multiponto, dobradiças em aço inox e guarnições EPDM perimetrais.',
  },
  '08.03': {
    coverUrl: esq0803Capa,
    coverAlt:
      'Esquadria articulada camarão guiada de grande porte com 6 folhas piso-teto em alumínio preto fosco recolhidas em zigue-zague integrando sala e varanda gourmet.',
    extraSlides: [
      {
        shortLabel: 'Vista Externa',
        title: 'Articulada Guiada 4 Folhas em Alumínio Grafite Fosco',
        caption:
          'Abertura panorâmica em ângulo camarão conectando área gourmet e sala de estar com vidros laminados e perfis sob medida.',
        imageUrl: esq0803Var2,
        imageAlt:
          'Esquadria articulada camarão de 4 folhas piso-teto em alumínio grafite fosco semiaberta vista a partir da varanda gourmet residencial.',
      },
      {
        shortLabel: 'Guia Superior',
        title: 'Detalhe Técnico do Carrinho Guia Superior e Dobradiças Inox',
        caption:
          'Trilho superior estrutural com carrinho guiado rolamentado em aço inox, dobradiças pesadas articuladas e vedação EPDM contínua.',
        imageUrl: esq0803Var3,
        imageAlt:
          'Detalhe técnico do trilho guia superior reforçado em alumínio preto fosco com carrinho rolamentado em aço inox, dobradiça articulada e guarnições EPDM.',
      },
    ],
  },
  '08.04': {
    coverUrl: esq0804Capa,
    coverAlt:
      'Esquadria em alumínio preto fosco para dormitório com caixa superior de persiana integrada de acionamento manual por fita, folhas de vidro e folha independente de tela mosquiteira.',
  },
  '08.05': {
    coverUrl: esq0805Ref,
    coverAlt:
      'Conjunto arquitetônico residencial com painéis fixos minimalistas de vidro, bandeiras, contramarcos precisos e painéis ripados em alumínio amadeirado e preto sob medida.',
  },

  // 09 · Cobertura de Vidro (09.03 mantido oculto)
  '09.01': {
    coverUrl: cob0901Ref,
    coverAlt:
      'Cobertura fixa inclinada em vidro laminado de segurança instalada sobre pergolado estrutural de madeira e aço com caimento pluvial em área gourmet residencial.',
    extraSlides: [
      {
        shortLabel: 'Corredor & Calha',
        title: 'Cobertura Fixa Inclinada em Alumínio Preto com Calha Frontal',
        caption:
          'Estrutura em alumínio preto fosco com inclinação superior a 5%, rufo metálico junto à alvenaria e calha pluvial integrada protegendo circulação lateral.',
        imageUrl: cob0901Var2,
        imageAlt:
          'Cobertura fixa inclinada de vidro laminado sobre vigas em alumínio preto fosco com calha frontal integrada e rufo de vedação ao longo de corredor residencial.',
      },
      {
        shortLabel: 'Rufo & Vedação',
        title: 'Detalhe Técnico do Vidro Laminado, Gaxetas EPDM e Rufo Metálico',
        caption:
          'Apoio sobre gaxetas EPDM, dupla chapa laminada de segurança conforme ABNT NBR 7199:2025, silicone cura neutra UV e rufo estanque na parede.',
        imageUrl: cob0901Var3,
        imageAlt:
          'Detalhe aproximado da borda superior de cobertura em vidro laminado mostrando dupla lâmina de segurança, gaxetas EPDM, silicone neutro e rufo metálico preto.',
      },
    ],
  },
  '09.02': {
    coverUrl: cob0902Capa,
    coverAlt:
      'Cobertura retrátil manual de correr com 3 módulos em vidro laminado sobre trilhos paralelos de alumínio preto fosco e inclinação pluvial sobre área gourmet residencial.',
  },
  '09.04': {
    coverUrl: cob0904Capa,
    coverAlt:
      'Cobertura telescópica manual de múltiplos planos com 4 módulos escalonados em vidro laminado recolhidos lateralmente sobre trilhos em alumínio grafite fosco em pátio gourmet.',
  },
  '09.05': {
    coverUrl: cob0905Capa,
    coverAlt:
      'Claraboia zenital inclinada em vidro laminado com estrutura em alumínio preto fosco, rufo perimetral estanque e folha maxim-ar manual com braços em aço inox sobre escada.',
  },
  '09.06': {
    coverUrl: cob0906Capa,
    coverAlt:
      'Cobertura fixa inclinada em vidro laminado refletivo de controle solar com perfis em alumínio grafite fosco e calha frontal reduzindo calor solar sobre deck gourmet.',
  },

  // 10 · Divisórias de Vidro
  '10.01': {
    coverUrl: div1001Capa,
    coverAlt:
      'Divisória fixa piso-teto contínua em vidro temperado 10 mm com junta seca transparente, perfis U slim em alumínio preto fosco e faixa discreta de sinalização em escritório.',
  },
  '10.02': {
    coverUrl: div1002Capa,
    coverAlt:
      'Divisória piso-teto corporativa em vidro temperado 10 mm com porta de abrir em giro 90 graus integrada no mesmo plano, marco slim preto fosco e puxador tubular em aço inox.',
    extraSlides: [
      {
        shortLabel: 'Pivotante Prata',
        title: 'Divisória Piso-Teto com Porta Pivotante em Alumínio Prata',
        caption:
          'Integração limpa em escritórios e consultórios com perfis anodizados prata, pivô discreto e puxador tubular em aço inox escovado.',
        imageUrl: div1002Var2,
        imageAlt:
          'Divisória piso-teto em vidro temperado 10 mm com perfis anodizados prata fosco e porta pivotante integrada com puxador tubular em aço inox em escritório.',
      },
      {
        shortLabel: 'Dobradiça & EPDM',
        title: 'Detalhe Técnico da Dobradiça Inox, Batente Slim e Vedação EPDM',
        caption:
          'Fechamento perimetral com borracha EPDM de compressão no batente preto fosco, dobradiça em aço inox e vidro temperado 10 mm.',
        imageUrl: div1002Var3,
        imageAlt:
          'Detalhe aproximado da borda de porta em vidro temperado 10 mm mostrando dobradiça em aço inox, batente slim preto com borracha EPDM e puxador tubular.',
      },
    ],
  },
  '10.03': {
    coverUrl: div1003Capa,
    coverAlt:
      'Divisória piso-teto em vidro temperado 10 mm com porta vai-e-vem 180 graus montada sobre mola hidráulica de piso em aço inox ao lado de recepção com balcão envidraçado.',
  },
  '10.04': {
    coverUrl: div1004Capa,
    coverAlt:
      'Divisória piso-teto em vidro temperado 10 mm com porta de correr suspensa em sistema Roll Door com trilho tubular e roldanas aparentes em aço inox mantendo o piso livre.',
  },
  '10.05': {
    coverUrl: div1005Capa,
    coverAlt:
      'Divisória móvel recolhível em 90 graus sistema HSW em vidro temperado 10 mm com painéis suspensos no trilho superior e estacionados lateralmente sem trilho no piso.',
    extraSlides: [
      {
        shortLabel: 'Piso 100% Livre',
        title: 'Parede Móvel HSW Alinhada com Continuidade Total do Piso',
        caption:
          'Painéis independentes suspensos exclusivamente no teto com travas pontuais discretas, preservando o piso porcelanato sem canais nem degraus.',
        imageUrl: div1005Var2,
        imageAlt:
          'Parede móvel HSW em vidro temperado 10 mm fechada dividindo salas de reunião com piso contínuo sem trilhos inferiores e travas pontuais discretas.',
      },
      {
        shortLabel: 'Trilho HSW 90°',
        title: 'Detalhe Técnico do Trilho Superior HSW e Carro Articulado',
        caption:
          'Canal estrutural em alumínio anodizado com curva de estacionamento em 90 graus e carros de roldanas articuladas de alta carga.',
        imageUrl: div1005Var3,
        imageAlt:
          'Detalhe técnico do trilho superior estrutural HSW em alumínio anodizado com curva de estacionamento 90 graus e carro de roldanas articuladas em aço inox.',
      },
    ],
  },
  '10.06': {
    coverUrl: div1006Capa,
    coverAlt:
      'Divisória estilo industrial quadriculada em perfis slim de alumínio preto fosco com vidro temperado incolor e porta de correr integrando sala de jantar e cozinha.',
  },
  '10.07': {
    coverUrl: div1007Capa,
    coverAlt:
      'Divisória acústica em vidro duplo laminado com persiana interna manual de controle de privacidade, perfis grafite fosco com vedação EPDM e porta integrada em sala corporativa.',
  },

  // 11 · Fachadas de Vidro
  '11.01': {
    coverUrl: fac1101Capa,
    coverAlt:
      'Fachada comercial de dois pavimentos em pele de vidro sistema Stick com colunas e travessas em alumínio grafite fosco e vidro laminado refletivo de controle solar.',
    extraSlides: [
      {
        shortLabel: 'Refletivo Champanhe',
        title: 'Pele de Vidro Sistema Stick em Refletivo Champanhe (Entardecer)',
        caption:
          'Envoltória contínua de dois pavimentos em vidro laminado de controle solar com colunas esbeltas, marquise de acesso e conforto visual.',
        imageUrl: fac1101Var2,
        imageAlt:
          'Fachada comercial de dois pavimentos em pele de vidro sistema Stick com vidro laminado refletivo champanhe e iluminação interna suave ao entardecer.',
      },
      {
        shortLabel: 'Coluna & Travessa',
        title: 'Detalhe Técnico da Coluna, Travessa e Vedação EPDM (Sistema Stick)',
        caption:
          'Corte estrutural em alumínio anodizado grafite com câmara de drenagem, guarnições EPDM perimetrais e encaixe preciso do vidro laminado.',
        imageUrl: fac1101Var3,
        imageAlt:
          'Detalhe técnico da interseção de coluna e travessa do sistema Stick em alumínio grafite fosco com guarnições EPDM e vidro laminado refletivo.',
      },
    ],
  },
  '11.02': {
    coverUrl: fac1102Capa,
    coverAlt:
      'Fachada corporativa de dois pavimentos em Structural Glazing SSG com vidros laminados de controle solar colados estruturalmente sem perfis externos aparentes.',
    extraSlides: [
      {
        shortLabel: 'Fachada Grid',
        title: 'Fachada Grid com Tampas Lineares em Alumínio Preto Fosco',
        caption:
          'Modulação simétrica com tampas arquitetônicas externas aparentes combinada a moldura em pedra clara para clínicas e escritórios.',
        imageUrl: fac1102Var2,
        imageAlt:
          'Fachada comercial de dois pavimentos no sistema Grid com tampas lineares em alumínio preto fosco e vidro laminado de controle solar.',
      },
      {
        shortLabel: 'Junta SSG',
        title: 'Detalhe Técnico da Junta Estrutural SSG em Silicone Neutro',
        caption:
          'Colagem estrutural homologada sem perfil externo aparente, com junta nivelada em silicone neutro UV e quadro oculto de alumínio.',
        imageUrl: fac1102Var3,
        imageAlt:
          'Detalhe aproximado do encontro de quatro painéis de vidro laminado em fachada Structural Glazing SSG com junta nivelada de silicone estrutural preto.',
      },
    ],
  },
  '11.03': {
    coverUrl: fac1103Capa,
    coverAlt:
      'Átrio comercial de pé-direito duplo em fachada Spider Glass com vidros laminados temperados fixados pontualmente por conectores aranha em aço inox 304 e aletas estruturais.',
  },
  '11.04': {
    coverUrl: fac1104Capa,
    coverAlt:
      'Fachada inclinada acima de 15 graus em edificação comercial de dois pavimentos com vidro laminado de segurança de controle solar e colunas estruturais em alumínio grafite.',
  },
  '11.05': {
    coverUrl: fac1105Capa,
    coverAlt:
      'Fachada comercial de dois pavimentos combinando vidro laminado de controle solar, folhas maxim-ar ocultas integradas à modulação e brises solares em alumínio amadeirado.',
  },

  // 12 · Vitrines Comerciais
  '12.01': {
    coverUrl: vit1201Capa,
    coverAlt:
      'Vitrine fixa panorâmica térrea em vidro laminado Extra Clear 12 mm montada em junta seca sem montantes metálicos verticais com perfis U slim em alumínio preto fosco.',
    extraSlides: [
      {
        shortLabel: 'Galeria Extra Clear',
        title: 'Vitrine de Galeria em Esquina com Vidro Extra Clear',
        caption:
          'Fechamento piso-teto contínuo sem colunas verticais, perfis U em alumínio champanhe e visibilidade limpa em corredores comerciais.',
        imageUrl: vit1201Var2,
        imageAlt:
          'Vitrine fixa panorâmica de galeria comercial em esquina com vidro laminado Extra Clear 12 mm em junta seca e perfis U em alumínio champanhe escovado.',
      },
      {
        shortLabel: 'Junta Seca & Perfil U',
        title: 'Detalhe Técnico da Junta Seca Transparente e Perfil U de Base',
        caption:
          'Encontro limpo em silicone neutro translúcido entre painéis de vidro laminado 12 mm apoiados em perfil U preto fosco com guarnição EPDM.',
        imageUrl: vit1201Var3,
        imageAlt:
          'Detalhe aproximado da junta seca vertical em silicone translúcido entre dois painéis de vidro laminado 12 mm assentados em perfil U preto fosco com borracha EPDM.',
      },
    ],
  },
  '12.02': {
    coverUrl: vit1202Capa,
    coverAlt:
      'Vitrine comercial térrea em vidro temperado 10 mm alinhada no mesmo plano de porta pivotante manual com mola hidráulica de piso em aço inox, ferragens pretas e puxador tubular.',
    extraSlides: [
      {
        shortLabel: 'Giro Manual Prata',
        title: 'Vitrine com Porta de Giro 90° Manual em Alumínio Anodizado Prata',
        caption:
          'Acesso comercial manual com dobradiças reforçadas em aço inox, fechadura dedicada e puxador tubular alinhado aos painéis fixos.',
        imageUrl: vit1202Var2,
        imageAlt:
          'Vitrine comercial térrea com painéis fixos de vidro e porta de giro 90 graus manual em perfil anodizado prata fosco, dobradiças inox e puxador tubular.',
      },
      {
        shortLabel: 'Mola de Piso Inox',
        title: 'Detalhe Técnico da Mola Hidráulica de Piso e Pivô Inferior',
        caption:
          'Mola hidráulica embutida no piso com espelho em aço inox escovado e ferragem pivotante preta fosca calibrada para fechamento suave.',
        imageUrl: vit1202Var3,
        imageAlt:
          'Detalhe aproximado da mola hidráulica de piso em aço inox escovado embutida no porcelanato com ferragem pivotante preta fosca em porta de vidro temperado 10 mm.',
      },
    ],
  },
  '12.03': {
    coverUrl: vit1203Capa,
    coverAlt:
      'Vitrine comercial em vidro temperado 10 mm com porta deslizante suspensa em sistema Roll Door de trilho tubular e roldanas aparentes em aço inox escovado mantendo o piso livre.',
  },
  '12.04': {
    coverUrl: vit1204Capa,
    coverAlt:
      'Vitrine comercial totalmente recolhível em 90 graus sistema HSW com seis painéis em vidro temperado 10 mm suspensos no trilho superior e estacionados lateralmente sem trilho no piso.',
  },
  '12.05': {
    coverUrl: vit1205Capa,
    coverAlt:
      'Vitrine articulada camarão para café e loja térrea em perfis slim de alumínio preto fosco e vidro temperado 10 mm dobrada em zigue-zague para integração com a calçada coberta.',
  },
  '12.06': {
    coverUrl: vit1206Capa,
    coverAlt:
      'Guichê de atendimento em vidro temperado 10 mm emoldurado em alumínio grafite fosco sobre balcão de quartzo e madeira com passa-volumes inferior, furos acústicos e portinhola lateral.',
  },

  // 13 · Manutenção de Vidros
  '13.01': {
    coverUrl: man1301Capa,
    coverAlt:
      'Roldana blindada nova em aço inox escovado com rolamento selado instalada sobre trilho tubular de box em vidro temperado 8 mm perfeitamente alinhado.',
    extraSlides: [
      {
        shortLabel: 'Guia & Vedação',
        title: 'Troca de Guia Inferior, Batedores e Renovação de Silicone Neutro',
        caption:
          'Substituição do guia antidesencaixe, batedor amortecedor e vedação perimetral em silicone cura neutra sobre trilho limpo.',
        imageUrl: man1301Var2,
        imageAlt:
          'Detalhe aproximado do trilho inferior em alumínio prata de box revisado com guia antidesencaixe novo, batedor de silicone e vedação neutra renovada.',
      },
      {
        shortLabel: 'Portas de Correr',
        title: 'Alinhamento de Prumo e Revisão de Trilho em Portas de Correr',
        caption:
          'Calibração de prumo das folhas, limpeza do trilho multi-pistas e renovação de escovas para deslize leve sem atrito.',
        imageUrl: man1301Var3,
        imageAlt:
          'Porta de correr piso-teto em vidro temperado 10 mm e alumínio preto fosco revisada e alinhada sobre trilho multi-pistas limpo voltada para jardim.',
      },
    ],
  },
  '13.02': {
    coverUrl: man1302Capa,
    coverAlt:
      'Cortina de vidro de sacada revisada com painéis alinhados, roldanas lubrificadas, veda-frestas transparentes novos sem amarelamento e recolhimento suave em 90 graus.',
    extraSlides: [
      {
        shortLabel: 'Veda-Frestas Novos',
        title: 'Substituição de Veda-Frestas Transparentes entre Lâminas',
        caption:
          'Troca completa das vedações verticais ressecadas por perfis flexíveis cristalinos, eliminando assobios de vento e entrada de água.',
        imageUrl: man1302Var2,
        imageAlt:
          'Detalhe aproximado das bordas de duas folhas de cortina de sacada com veda-frestas transparentes novos sem amarelamento alinhados sobre trilho limpo.',
      },
      {
        shortLabel: 'Roldana & Trilho',
        title: 'Revisão de Roldanas Articuladas, Escovas e Curva 90°',
        caption:
          'Troca de roldanas desgastadas, renovação de escovas de vedação no trilho e calibração da saída de estacionamento das lâminas.',
        imageUrl: man1302Var3,
        imageAlt:
          'Detalhe técnico do trilho de cortina de sacada em alumínio branco com escovas novas, roldana articulada dupla em aço inox e mecanismo de curva em 90 graus.',
      },
    ],
  },
  '13.03': {
    coverUrl: man1303Capa,
    coverAlt:
      'Mola hidráulica de piso em aço inox escovado revisada e calibrada com ferragem pivotante alinhada sob porta de vidro temperado 10 mm e ferramentas técnicas ao lado.',
  },
  '13.04': {
    coverUrl: man1304Capa,
    coverAlt:
      'Janela maxim-ar em alumínio grafite fosco revisada com braços projetantes novos em aço inox, guarnições EPDM renovadas e vedação perimetral em silicone neutro UV.',
  },

  // 14 · Muro de Vidro
  '14.01': {
    coverUrl: muro1401Capa,
    coverAlt:
      'Muro de vidro residencial contínuo em vidro laminado incolor 12 mm engastado em perfil U preto fosco sobre mureta baixa de concreto aparente diante de casa térrea e calçada cinza.',
    extraSlides: [
      {
        shortLabel: 'Vidro Fumê',
        title: 'Muro Fixo em Perfil U Embutido com Vidro Laminado Fumê',
        caption:
          'Privacidade diurna para frentes residenciais sem colunas intermediárias, com perfil U grafite embutido na mureta baixa.',
        imageUrl: muro1401Var2,
        imageAlt:
          'Muro de vidro residencial contínuo em vidro laminado fumê 12 mm engastado em perfil U grafite sobre mureta baixa diante de sobrado contemporâneo e calçada cinza.',
      },
      {
        shortLabel: 'Perfil U & Base',
        title: 'Detalhe Técnico do Perfil U Estrutural na Mureta e Vedação UV',
        caption:
          'Engastamento linear de vidro laminado 12 mm em perfil U estrutural de alumínio com borracha EPDM, chumbador e selagem neutra UV.',
        imageUrl: muro1401Var3,
        imageAlt:
          'Detalhe técnico aproximado da base do muro de vidro mostrando vidro laminado 12 mm encaixado em perfil U estrutural preto fosco com guarnição EPDM sobre mureta de concreto.',
      },
    ],
  },
  '14.02': {
    coverUrl: muro1402Capa,
    coverAlt:
      'Muro de vidro residencial em vidro temperado incolor 12 mm fixado por torres spigots em aço inox 304 sobre mureta baixa de concreto com vão inferior de drenagem pluvial.',
  },
  '14.03': {
    coverUrl: muro1403Ref,
    coverAlt:
      'Muro de vidro residencial de esquina em vidro de segurança incolor apoiado por montantes verticais estruturais em alumínio preto fosco sobre mureta baixa e calçada cinza.',
  },
  '14.04': {
    coverUrl: muro1404Capa,
    coverAlt:
      'Portão social de giro 90 graus em vidro temperado 10 mm com dobradiças externas pretas e puxador tubular em aço inox alinhado ao muro de vidro frontal da residência.',
    extraSlides: [
      {
        shortLabel: 'Pivotante Fumê',
        title: 'Portão Social Pivotante em Vidro Fumê com Pórtico de Concreto',
        caption:
          'Folha pivotante em vidro temperado fumê 10 mm alinhada ao muro frontal com ferragens pretas, puxador inox e privacidade diurna.',
        imageUrl: muro1404Var2,
        imageAlt:
          'Portão social pivotante em vidro temperado fumê 10 mm instalado em pórtico de concreto com ferragens pretas e puxador inox alinhado ao muro de vidro de sobrado.',
      },
      {
        shortLabel: 'Fechadura & Inox',
        title: 'Detalhe Técnico da Fechadura Externa e Puxador Tubular Inox 304',
        caption:
          'Fechadura externa dedicada para vidro temperado com batente alinhado e puxador tubular em aço inox 304 resistente a sol e chuva.',
        imageUrl: muro1404Var3,
        imageAlt:
          'Detalhe aproximado da fechadura externa preta fosca e do puxador tubular em aço inox 304 instalados em portão social de vidro temperado 10 mm voltado para jardim.',
      },
    ],
  },
  '14.05': {
    coverUrl: muro1405Capa,
    coverAlt:
      'Portão veicular de correr em estrutura perimetral reforçada de alumínio preto fosco com painéis de vidro laminado fumê integrado ao muro de vidro de sobrado residencial.',
  },

  // 15 · Revestimento em ACM
  '15.01': {
    coverUrl: acm1501Ref,
    coverAlt:
      'Fachada comercial de dois pavimentos em ACM 4 mm PVDF sistema bandeja cassete parafusada em grafite fosco e champanhe metálico com juntas técnicas alinhadas.',
    extraSlides: [
      {
        shortLabel: 'Azul & Prata',
        title: 'Fachada Bandeja em ACM Azul Profundo e Prata (Entardecer)',
        caption:
          'Modulação corporativa de dois pavimentos com juntas técnicas contínuas de 12 mm, marquise iluminada e esquadrias piso-teto integradas.',
        imageUrl: acm1501Var2,
        imageAlt:
          'Fachada comercial de dois pavimentos ao entardecer em ACM bandeja azul profundo metálico e prata acetinado com juntas alinhadas e iluminação de destaque.',
      },
      {
        shortLabel: 'Subestrutura & Junta',
        title: 'Detalhe Técnico da Bandeja Dobrada, Cantoneira e Junta Neutra',
        caption:
          'Fixação mecânica oculta da aba usinada em CNC sobre subestrutura de alumínio com cantoneira, parafuso inox e selagem neutra UV.',
        imageUrl: acm1501Var3,
        imageAlt:
          'Detalhe técnico em corte de fachada ACM sistema bandeja mostrando dobra CNC grafite, cantoneira em alumínio com parafuso inox, subestrutura e junta de silicone neutro.',
      },
    ],
  },
  '15.02': {
    coverUrl: acm1502Capa,
    coverAlt:
      'Retrofit de loja térrea com revestimento plano em ACM grafite fosco e prata acetinado montado com fita estrutural VHB e juntas neutras alinhadas em torno da vitrine.',
  },
  '15.03': {
    coverUrl: acm1503Capa,
    coverAlt:
      'Encamisamento de marquise em balanço, platibanda e pilares externos em ACM champanhe escovado e grafite fosco com dobras CNC contínuas e iluminação embutida no forro.',
  },
  '15.04': {
    coverUrl: acm1504Capa,
    coverAlt:
      'Fachada ventilada em ACM de edificação comercial de dois pavimentos com volumetria modular 3D em branco pérola e bronze metálico, juntas técnicas abertas e janelas em fita.',
  },
  '15.05': {
    coverUrl: acm1505Capa,
    coverAlt:
      'Porta social pivotante em ACM preto fosco com frisos horizontais CNC, puxador tubular longo em aço inox escovado e pórtico residencial em concreto e painel ripado.',
    extraSlides: [
      {
        shortLabel: 'ACM Amadeirado',
        title: 'Porta Pivotante em ACM Amadeirado com Visor Fixo Lateral',
        caption:
          'Acabamento amadeirado PVDF imune a sol e chuva sobre estrutura de alumínio com marco preto fosco, puxador longo e visor lateral.',
        imageUrl: acm1505Var2,
        imageAlt:
          'Porta social pivotante residencial revestida em ACM amadeirado freijó com marco preto fosco, puxador longo preto e visor lateral de vidro em pórtico de concreto.',
      },
      {
        shortLabel: 'Friso CNC & Inox',
        title: 'Detalhe Técnico do Puxador Inox 304, Frisos CNC e Vedação EPDM',
        caption:
          'Usinagem limpa de frisos no ACM PVDF grafite, puxador tubular em aço inox 304, cilindro multiponto e borracha perimetral de vedação.',
        imageUrl: acm1505Var3,
        imageAlt:
          'Detalhe aproximado de porta pivotante em ACM preto fosco destacando frisos horizontais CNC, puxador tubular em aço inox 304, fechadura e borracha EPDM no batente.',
      },
    ],
  },
  '15.06': {
    coverUrl: acm1506Capa,
    coverAlt:
      'Emolduramento arquitetônico de janelas em bandejas dobradas de ACM grafite fosco e amadeirado integrando esquadrias de alumínio preto e vidro em fachada de sobrado.',
  },
  '15.07': {
    coverUrl: acm1507Capa,
    coverAlt:
      'Portão veicular e portão social adjacente revestidos em ACM grafite fosco com frisos horizontais alinhados e puxador tubular inox integrados ao muro frontal da residência.',
  },
};

export function getModelMediaBundle(modelCode?: string): ModelMediaBundle | undefined {
  if (!modelCode) return undefined;
  return MODEL_MEDIA_REGISTRY[modelCode];
}
