import { ServiceDefinition, ServiceSlug } from './types';
import { SPECIALTY_MEDIA_REGISTRY } from './specialtyMedia';

const RAW_SERVICES_CATALOG: Omit<ServiceDefinition, 'media'>[] = [
  {
    slug: 'box-para-banheiro',
    indexNumber: '01',
    shortName: 'Box para Banheiro',
    h1Title: 'Box para Banheiro em Umuarama | Vidraçaria Liderança',
    seoTitle: 'Box para Banheiro em Umuarama | Vidraçaria Liderança',
    seoDescription:
      'Box para banheiro sob medida em Umuarama - PR: 18 sistemas entre correr (F1, F2, F3, telescópico e roldana aparente), canto L, U, giro, camarão, pentagonal, curvo, walk-in, banheira e piso-teto.',
    heroSubtitle:
      '18 soluções sob medida para o seu banheiro em Umuarama: correr convencional, roldana aparente, canto em L, box em U, giro, articulado, curvo, walk-in e piso-teto.',
    fullDescription: [
      'A Vidraçaria Liderança projeta e instala Box para Banheiro sob medida em Umuarama e região com rigoroso padrão de segurança (ABNT NBR 14207) e acabamento impecável. Nossos sistemas combinam vedação eficiente, deslizamento macio e ferragens em alumínio ou aço inox nas cores preto fosco, dourado, branco ou cromado.',
      'Cada peça é medida e ajustada com precisão milimétrica in loco para que as portas corram ou articulem com suavidade e valorizem a estética da sua suíte ou banheiro social.',
    ],
    abntNormCode: 'ABNT NBR 14207 · Banheiros',
    abntNormSummary:
      '18 sistemas calibrados com ajuste milimétrico nos trilhos, travas de segurança e ferragens blindadas de alta durabilidade.',
    models: [
      '01.01 · Correr Convencional F1 (1F + 1M ou 2M paralelas)',
      '01.02 · Correr Convencional F2 — 3 Folhas (2F + 1M central)',
      '01.03 · Correr Convencional F3 — 4 Folhas (2F + 2M centrais)',
      '01.04 · Correr Telescópico / Multi-Trilho (1F + 2M ou multi-folha)',
      '01.05 · Correr com Roldana Aparente (1F+1M, 2F+1M, 1F+2M, 2F+2M)',
      '01.06 · Canto em L 90 graus Convencional (2F + 2M ou 2F + 1M)',
      '01.07 · Canto em L 90 graus com Roldana Aparente (2F + 2M ou 2F + 1M)',
      '01.08 · Box em U — 3 Faces (3F + 1M ou 4F + 2M)',
      '01.09 · Abrir / Giro 90 graus Parede-Vidro (0F + 1M ou 0F + 2M)',
      '01.10 · Abrir / Giro 90 graus com Visor Fixo Lateral (1F + 1M ou 2F + 1M)',
      '01.11 · Vai-e-Vem / Pivotante 180 graus (0F + 1M ou 1F + 1M)',
      '01.12 · Articulado / Camarão / Sanfonado (2M, 1F+2M, 3M, 4M ou em L)',
      '01.13 · Pentagonal / Chanfrado 135 graus (2F + 1M)',
      '01.14 · Meia-Lua / Curvo (1F + 1M curvo)',
      '01.15 · Walk-In Fixo (1F) e Walk-In com Defletor Móvel (1F + 1M)',
      '01.16 · Box sobre Banheira (Fixo 1F, 180 graus, com Aba ou Correr)',
      '01.17 · Box Piso-Teto Integral ou Bipartido',
      '01.18 · Cabines Sanitárias Elevadas (Referência Cruzada Banheiros Coletivos)',
    ],
    glassTypes: [
      'Vidro Temperado 8mm de Segurança',
      'Vidro Laminado de Alta Segurança',
      'Vidro Extra Clear (Super Transparente)',
      'Vidro Jateado / Acidato (Privacidade)',
      'Vidro Texturizado / Impresso',
    ],
    thicknessOptions: ['8mm (Tradicional)', '10mm (Piso ao Teto / Grandes Vãos)'],
    glassColors: ['Incolor', 'Extra Clear', 'Verde', 'Fumê', 'Bronze', 'Fosco / Acidato'],
    finishLines: [
      'Preto Fosco',
      'Inox Polido (Linha Elegance)',
      'Inox Escovado',
      'Dourado / Champagne',
      'Branco',
    ],
    applications: [
      'Suítes residenciais e banheiros sociais modernos',
      'Banheiros compactos que pedem abertura articulada (camarão) ou de canto',
      'Suítes master com fechamento piso ao teto para reter o vapor do banho',
      'Projetos de hotelaria, clínicas e banheiros coletivos em Umuarama',
    ],
    benefits: [
      {
        title: 'Deslizamento Suave e Silencioso',
        description: 'Roldanas com rolamento blindado e ajuste perfeito no trilho para abrir e fechar com um simples toque.',
      },
      {
        title: 'Acabamentos que Valorizam o Ambiente',
        description: 'Ferragens em preto fosco, inox, dourado ou branco que harmonizam com os metais do seu banheiro.',
      },
      {
        title: 'Rigoroso Padrão de Segurança',
        description: 'Vidros certificados ABNT NBR 14207, batedores amortecidos e instalação limpa realizada por equipe própria.',
      },
    ],
    catalogItems: [
      {
        name: '01.01 a 01.05 · Linha Correr e Roldana Aparente (F1, F2, F3, Telescópico e Elegance)',
        description: 'Do correr convencional 2 a 4 folhas e multi-trilhos telescópicos ao sistema com roldanas aparentes em aço inox.',
        applications: 'Suítes e banheiros residenciais de pequenos a grandes vãos',
        tag: 'Mais Pedido',
      },
      {
        name: '01.06 a 01.08 · Box de Canto em L 90° e Box em U (3 Faces)',
        description: 'Configurações em L (convencional ou roldana aparente) e em U com 3 faces para aproveitamento total do espaço.',
        applications: 'Banheiros quadrados, de canto ou chuveiros centrais',
      },
      {
        name: '01.09 a 01.12 · Box de Abrir 90°, Pivotante 180° e Articulado Camarão',
        description: 'Soluções de giro parede-vidro, com visor fixo lateral, vai-e-vem 180° e sanfonado/camarão para vãos estreitos.',
        applications: 'Banheiros compactos e projetos com ampla acessibilidade',
      },
      {
        name: '01.13 a 01.18 · Especiais (Pentagonal 135°, Curvo, Walk-In, Banheira, Piso-Teto e Cabines)',
        description: 'Fechamentos especiais chanfrados, meia-lua curvos, painéis Walk-In com defletor, box sobre banheira, piso-teto e cabines coletivas.',
        applications: 'Suítes master, projetos personalizados e ambientes coletivos',
        tag: 'Linha Especial',
      },
    ],
    gallery: [
      {
        id: 'box-1',
        title: 'Box Elegance com Roldanas Aparentes',
        subtitle: 'Suíte Residencial — Umuarama',
        specs: 'Vidro Incolor 8mm · Roldanas Aparentes · Deslize Suave',
        sceneType: 'box-banheiro',
      },
      {
        id: 'box-2',
        title: 'Box Piso ao Teto em Acabamento Preto Fosco',
        subtitle: 'Design Contemporâneo',
        specs: 'Vidro Fumê · Vedação Completa até o Teto',
        sceneType: 'box-banheiro',
      },
      {
        id: 'box-3',
        title: 'Box de Canto em L e Box Articulado',
        subtitle: 'Aproveitamento Inteligente de Espaço',
        specs: 'Abertura Ampla · Acabamento Sob Medida',
        sceneType: 'box-banheiro',
      },
    ],
    faqs: [
      {
        question: 'Qual a diferença entre o Box Padrão e o Box com Roldanas Aparentes (Elegance)?',
        answer:
          'O Box Padrão possui um perfil superior fechado por onde as roldanas correm embutidas. Já o Box Elegance traz um varão estrutural com roldanas grandes aparentes em inox ou preto fosco, oferecendo um visual moderno e deslize super leve.',
      },
      {
        question: 'Tenho um banheiro pequeno. Qual o melhor modelo de abertura?',
        answer:
          'Para banheiros compactos, o Box Articulado (sistema camarão) ou o Box de Canto são excelentes escolhas, pois liberam quase todo o vão de passagem sem ocupar espaço da pia ou do vaso sanitário.',
      },
      {
        question: 'Como manter o box sempre macio e seguro por muitos anos?',
        answer:
          'Nosso padrão de instalação já deixa o conjunto perfeitamente alinhado. Recomendamos apenas limpeza com sabão neutro e uma revisão simples anual das roldanas e batedores.',
      },
    ],
    baseRatePerSqm: 440,
    sceneType: 'box-banheiro',
  },
  {
    slug: 'vidro-temperado',
    indexNumber: '02',
    shortName: 'Vidro Temperado',
    h1Title: 'Vidro Temperado e Especiais em Umuarama | Vidraçaria Liderança',
    seoTitle: 'Vidro Temperado Sob Medida em Umuarama | Vidraçaria Liderança',
    seoDescription:
      'Vidro temperado, laminado, extra clear, controle solar, acústico e lousas de vidro sob medida em Umuarama - PR.',
    heroSubtitle:
      'Painéis de vidro sob medida, fechamentos de área gourmet, lousas de vidro corporativas e vidros especiais de controle solar e acústico.',
    fullDescription: [
      'O Vidro Temperado une transparência, modernidade e resistência até cinco vezes superior ao vidro comum. É a escolha ideal para integrar ambientes, fechar áreas gourmet, lavanderias, corredores e criar painéis iluminados.',
      'A Vidraçaria Liderança também oferece em Umuarama toda a linha de Vidros Especiais e Lousas de Vidro: Extra Clear, Controle Solar, Acústico, Serigrafado, Jateado, Polarizado Inteligente e Pisos/Visores de Piscina.',
    ],
    abntNormCode: 'Padrão VL · Vidros Sob Medida',
    abntNormSummary:
      'Vidros temperados e especiais com lapidação diamantada, recortes precisos e rigoroso controle de qualidade.',
    models: [
      '02.01 · Painéis Fixos Autoportantes sem Caixilho',
      '02.02 · Portas e Janelas Autoportantes com Ferragens (Correr, Giro 90 graus, Pivotante, Vai-e-Vem 180 graus)',
      '02.03 · Sistemas Deslizantes Suspensos e Retráteis Pré-Furados',
      '02.04 · Portinhas de Giro sob Bancada, Tampos, Prateleiras e Aparadores',
      '02.05 · Guia Comparativo de Vidros (Temperado, Laminado, Multilaminado, Duplo, Controle Solar e Fosco)',
    ],
    glassTypes: [
      'Vidro Temperado de Segurança',
      'Vidro Laminado Temperado',
      'Vidro Extra Clear (Cristalino)',
      'Vidro de Controle Solar (Reduz Calor)',
      'Vidro Acústico / Duplo',
      'Vidro Jateado / Acidato / Serigrafado',
      'Vidro Polarizado Inteligente',
    ],
    thicknessOptions: ['6mm', '8mm', '10mm', '12mm', 'Multilaminado Estrutural'],
    glassColors: ['Incolor', 'Extra Clear', 'Verde', 'Fumê', 'Bronze', 'Branco / Preto (Lousas)', 'Fosco'],
    finishLines: [
      'Perfil de Alumínio Preto Fosco',
      'Perfil de Alumínio Branco',
      'Botões e Prolongadores em Inox',
      'Fixação Invisível Colada (Lousas)',
    ],
    applications: [
      'Fechamentos de áreas gourmet, churrasqueiras e lavanderias',
      'Painéis arquitetônicos residenciais e comerciais',
      'Escritórios, clínicas e escolas com Lousas de Vidro personalizadas',
      'Pisos translúcidos, visores de piscina e tampos de mesa',
    ],
    benefits: [
      {
        title: 'Alta Resistência e Durabilidade',
        description: 'Suporta variações de temperatura e o uso diário intenso com total segurança.',
      },
      {
        title: 'Opções Térmicas e Acústicas',
        description: 'Vidros especiais que bloqueiam o calor do sol e reduzem o barulho externo.',
      },
      {
        title: 'Lousas de Vidro que Não Mancham',
        description: 'Ideais para empresas e salas de estudo, com opção magnética e aplicação do logotipo da sua marca.',
      },
    ],
    catalogItems: [
      {
        name: 'Fechamentos e Painéis em Vidro Temperado',
        description: 'Painéis sob medida nas cores incolor, fumê, verde ou bronze para integrar e proteger ambientes.',
        applications: 'Áreas gourmet, lavanderias e varandas',
        tag: 'Versátil',
      },
      {
        name: 'Vidro Extra Clear',
        description: 'Transparência cristalina sem o tom esverdeado nas bordas, destacando a decoração com fidelidade.',
        applications: 'Projetos premium, vitrines e tampos',
      },
      {
        name: 'Lousas de Vidro (Branca, Preta, Magnética e com Logotipo)',
        description: 'Fáceis de apagar, nunca mancham e podem ser personalizadas com a marca da sua empresa ou agendas.',
        applications: 'Escritórios, clínicas, escolas e home office',
        tag: 'Corporativo',
      },
      {
        name: 'Vidros de Controle Solar, Low-E e Acústicos',
        description: 'Tecnologia que barra o calor e atenua ruídos da rua mantendo a entrada de luz natural.',
        applications: 'Salas, quartos e fachadas ensolaradas',
      },
      {
        name: 'Vidro Jateado, Acidato e Serigrafado',
        description: 'Acabamentos translúcidos e acetinados para garantir privacidade entre cozinha e área de serviço.',
        applications: 'Divisórias de lavanderia, portas e banheiros',
      },
      {
        name: 'Piso de Vidro e Visor de Piscina',
        description: 'Composições multilaminadas de alta resistência para instalação sob medida conforme projeto técnico da obra.',
        applications: 'Residências de alto padrão e áreas de lazer',
      },
    ],
    gallery: [
      {
        id: 'vt-1',
        title: 'Fechamento de Área Gourmet em Vidro Temperado',
        subtitle: 'Residência em Umuarama',
        specs: 'Vidro Temperado 10mm · Perfis Pretos · Ampla Abertura',
        sceneType: 'vidro-temperado',
      },
      {
        id: 'vt-2',
        title: 'Lousa de Vidro Magnética com Logotipo',
        subtitle: 'Ambiente Corporativo',
        specs: 'Acabamento Colado Limpo · Escrita sem Manchas',
        sceneType: 'vidro-temperado',
      },
      {
        id: 'vt-3',
        title: 'Painel com Vidro de Controle Solar e Acústico',
        subtitle: 'Conforto Térmico e Silêncio',
        specs: 'Proteção contra Calor Solar · Mais Luminosidade',
        sceneType: 'vidro-temperado',
      },
    ],
    faqs: [
      {
        question: 'Posso usar o vidro temperado para fechar minha área gourmet com churrasqueira?',
        answer:
          'Sim! É uma das aplicações mais procuradas em Umuarama. O vidro temperado suporta muito bem o calor próximo e permite abrir todo o espaço quando você recebe convidados.',
      },
      {
        question: 'As lousas de vidro realmente não deixam manchas de caneta?',
        answer:
          'Exato. Diferente do quadro branco comum que fica acinzentado com o tempo, o vidro não absorve tinta e limpa facilmente em segundos.',
      },
      {
        question: 'Qual vidro escolher quando bate muito sol à tarde?',
        answer:
          'Indicamos o Vidro de Controle Solar (neutro ou refletivo), que filtra grande parte do calor e dos raios UV mantendo o ambiente claro e agradável.',
      },
    ],
    baseRatePerSqm: 390,
    sceneType: 'vidro-temperado',
  },
  {
    slug: 'espelhos-sob-medida',
    indexNumber: '03',
    shortName: 'Espelhos Sob Medida',
    h1Title: 'Espelhos Sob Medida em Umuarama | Vidraçaria Liderança',
    seoTitle: 'Espelhos Sob Medida em Umuarama | LED, Bisotê, Bronze e Fumê',
    seoDescription:
      'Espelhos sob medida em Umuarama - PR: Prata, Fumê, Bronze, com iluminação LED, Bisotê e painéis decorativos de parede.',
    heroSubtitle:
      'Espelhos Prata, Fumê e Bronze com iluminação LED embutida, acabamento bisotê ou lapidado e instalação limpa de alta durabilidade.',
    fullDescription: [
      'Os Espelhos Sob Medida da Vidraçaria Liderança ampliam e iluminam salas de jantar, halls de entrada, lavabos, suítes, closets, academias e lojas em Umuarama. Utilizamos espelhos de primeira linha com reflexo nítido e sem distorções.',
      'Nosso rigoroso processo de instalação utiliza exclusivamente fixadores neutros especiais que protegem a camada refletiva do espelho, garantindo brilho impecável e livre de manchas por muitos anos.',
    ],
    abntNormCode: 'ABNT NBR 15198 · Espelhos & LED',
    abntNormSummary:
      'Lapidação diamantada, bisotê de precisão, iluminação LED aconchegante e fixação especial anti-manchas.',
    models: [
      '03.01 · Fixo Colado Oculto na Parede (Prata, Fumê ou Bronze)',
      '03.02 · Parede Inteira e Painéis de Academia (Juntas Visíveis)',
      '03.03 · Fixo com Botões Inox, Moldura ou Iluminação LED Traseira',
      '03.04 · Revestimento em Portas Móveis de Guarda-Roupa e Marcenaria',
      '03.05 · Espelho Basculante / Articulado de Parede e Mosaico Geométrico',
    ],
    glassTypes: [
      'Espelho Prata Cristal (Reflexo Clássico)',
      'Espelho Bronze (Tom Quente e Sofisticado)',
      'Espelho Fumê (Tom Acinzentado Moderno)',
      'Espelho Extra Clear',
    ],
    thicknessOptions: ['4mm (Decorativo e Banheiros)', '5mm (Painéis Médios e Salas)', '6mm (Grandes Paredes e Academias)'],
    glassColors: ['Prata Tradicional', 'Bronze', 'Fumê'],
    finishLines: [
      'Retroiluminação LED Flutuante com Touch',
      'Lapidação Reta Polida',
      'Bisotê de 10mm a 25mm',
      'Moldura Slim em Alumínio Preto / Dourado / Bronze',
    ],
    applications: [
      'Banheiros, lavabos, penteadeiras e camarins com iluminação LED',
      'Paredes de salas de jantar, estar e corredores para ampliar o ambiente',
      'Portas de guarda-roupas, closets planejados e aparadores',
      'Academias, estúdios, salões de beleza, clínicas e lojas em Umuarama',
    ],
    benefits: [
      {
        title: 'Iluminação LED Pronta para Uso',
        description: 'Espelhos com luz indireta ou frontal jateada que transformam o visual do banheiro ou lavabo.',
      },
      {
        title: 'Acabamento Bisotê e Cortes Especiais',
        description: 'Bordas chanfradas em bisotê ou formatos redondos, arcos e orgânicos sob medida.',
      },
      {
        title: 'Instalação Protegida contra Manchas',
        description: 'Utilizamos adesivos neutros específicos para espelhos, preservando as bordas sempre perfeitas.',
      },
    ],
    catalogItems: [
      {
        name: 'Espelho com LED (LED Mirror)',
        description: 'Iluminação LED embutida (quente, neutra ou fria) ideal para maquiagem, barba e decoração sofisticada.',
        applications: 'Banheiros, lavabos, camarins e suítes',
        tag: 'Mais Desejado',
      },
      {
        name: 'Espelho Prata Sob Medida',
        description: 'Reflexo fiel e cristalino que duplica a iluminação e a sensação de amplitude de qualquer cômodo.',
        applications: 'Salas, quartos, banheiros e academias',
      },
      {
        name: 'Espelhos Bronze e Fumê',
        description: 'Tonalidades acobreadas ou acinzentadas que combinam perfeitamente com marcenaria e iluminação quente.',
        applications: 'Salas de jantar, halls, painéis de TV e lavabos',
        tag: 'Alta Decoração',
      },
      {
        name: 'Painéis de Parede e Mosaicos com Bisotê',
        description: 'Composição de grandes espelhos ou peças bisotadas para valorizar paredes inteiras com requinte.',
        applications: 'Salas de jantar, recepções e halls de entrada',
      },
      {
        name: 'Espelhos para Móveis e Portas de Closet',
        description: 'Peças lapidadas sob medida para aplicação em portas de correr de armários e mobiliário planejado.',
        applications: 'Closets, dormitórios e marcenaria',
      },
    ],
    gallery: [
      {
        id: 'esp-1',
        title: 'Espelho Flutuante com Iluminação LED Quente',
        subtitle: 'Lavabo e Suíte — Umuarama',
        specs: 'Luz LED Aconchegante · Acionamento Suave · Sob Medida',
        sceneType: 'espelhos',
      },
      {
        id: 'esp-2',
        title: 'Painel de Parede em Espelho Bronze com Bisotê',
        subtitle: 'Sala de Jantar Integrada',
        specs: 'Espelho Bronze 5mm · Bisotê 20mm · Amplitude Visual',
        sceneType: 'espelhos',
      },
      {
        id: 'esp-3',
        title: 'Portas de Closet Revestidas em Espelho Fumê',
        subtitle: 'Suíte Master',
        specs: 'Perfil Slim em Alumínio · Reflexo Sem Distorção',
        sceneType: 'espelhos',
      },
    ],
    faqs: [
      {
        question: 'Vocês fazem espelhos com LED na medida exata da minha bancada?',
        answer:
          'Sim! Fabricamos o espelho com LED exatamente na largura e altura do seu projeto, podendo ser retangular, redondo, em arco ou orgânico, com luz quente (amarelada), neutra ou fria (branca).',
      },
      {
        question: 'Como vocês evitam aquelas manchas escuras que aparecem atrás de espelhos antigos?',
        answer:
          'Trabalhamos com rigor técnico utilizando apenas cola e silicone neutros próprios para espelhos e respeitando o espaçamento de ventilação traseira, evitando qualquer oxidação.',
      },
      {
        question: 'Qual a diferença entre o espelho Prata, Bronze e Fumê?',
        answer:
          'O Prata é o espelho tradicional de reflexo fiel; o Bronze tem um tom quente dourado/acobreado ótimo para combinar com madeira; e o Fumê possui um tom cinza moderno e elegante.',
      },
    ],
    baseRatePerSqm: 380,
    sceneType: 'espelhos',
  },
  {
    slug: 'fechamento-de-sacada',
    indexNumber: '04',
    shortName: 'Fechamento de Sacada',
    h1Title: 'Fechamento de Sacada em Umuarama | Vidraçaria Liderança',
    seoTitle: 'Envidraçamento e Fechamento de Sacada em Umuarama | Cortina de Vidro',
    seoDescription:
      'Fechamento de sacada e cortina de vidro em Umuarama e Porto Camargo (Icaraíma - PR): sistemas retráteis com opção de vidro de controle solar (ABNT NBR 16259 / NBR 16023 / NBR 7199:2025).',
    heroSubtitle:
      'Aproveite sua varanda o ano inteiro com sistemas de Cortina de Vidro que abrem totalmente, ajudam a proteger contra chuva, vento e ruídos externos e valorizam imóveis em Umuarama e casas de veraneio em Porto Camargo.',
    fullDescription: [
      'O Fechamento de Sacada (Cortina de Vidro) integra sua varanda gourmet à sala de estar ou área de lazer panorâmica, ajudando a proteger contra chuva, vento, poeira e ruídos externos sem perder a vista.',
      'Na Vidraçaria Liderança, cada sacada em Umuarama, Porto Camargo (distrito de Icaraíma — PR, Rio Paraná) e região é fornecida e instalada sob medida com perfis reforçados, opção de vidros de controle solar (ABNT NBR 16023) e conformidade com ABNT NBR 16259 e NBR 7199:2025.',
    ],
    abntNormCode: 'ABNT NBR 16259 · Sacadas Panorâmicas',
    abntNormSummary:
      'Sistemas retráteis com abertura total de canto, alta resistência ao vento e compatibilidade com o padrão do seu condomínio.',
    models: [
      '04.01 · Cortina Europeia Unilateral — Puxa, Vira 90 graus e Empilha (3 a 15+ painéis)',
      '04.02 · Cortina Europeia Bilateral — Abertura Central em 2 Cantos (4 a 15+ painéis)',
      '04.03 · Cortina de Vidro em L, U ou Curva',
      '04.04 · Deslizante Paralelo Multi-Trilhos — Sem Giro 90 graus (2 a 6+ painéis)',
      '04.05 · Sistemas com Roldanas Aparentes vs. Trilho Embutido',
      '04.06 · Sacadas Especiais / Pé-Direito Duplo',
    ],
    glassTypes: [
      'Vidro Laminado de Segurança (8mm / 10mm)',
      'Vidro Temperado com Película de Segurança',
      'Vidro de Controle Solar / Refletivo (ABNT NBR 16023 · Padrão Condomínio)',
    ],
    thicknessOptions: ['8mm', '10mm (Mais Indicado para Apartamentos)', '12mm (Grandes Alturas)'],
    glassColors: ['Incolor', 'Verde', 'Fumê', 'Bronze', 'Refletivo Prata / Champanhe'],
    finishLines: [
      'Alumínio Branco',
      'Alumínio Preto Fosco',
      'Alumínio Bronze / Corten',
      'Anodizado Natural',
    ],
    applications: [
      'Sacadas e varandas gourmet de apartamentos em Umuarama',
      'Varandas panorâmicas e áreas de lazer em casas de veraneio em Porto Camargo (Icaraíma — Rio Paraná)',
      'Coberturas e sacadas com pé-direito duplo',
      'Terraços de restaurantes e espaços comerciais',
    ],
    benefits: [
      {
        title: 'Abertura Panorâmica Total',
        description: 'As folhas deslizam pelo trilho e giram 90° no canto, deixando o vão livre e facilitando a limpeza pelos dois lados.',
      },
      {
        title: 'Proteção contra Vento, Chuva e Poeira',
        description: 'Mantenha seus móveis e área de churrasqueira sempre limpos e protegidos em qualquer estação do ano.',
      },
      {
        title: 'Padrão Condominial Garantido',
        description: 'Seguimos rigorosamente a cor de alumínio e tonalidade de vidro definidas pelo seu edifício em Umuarama.',
      },
    ],
    catalogItems: [
      {
        name: 'Cortina de Vidro com Roldanas (Envidraçamento Europeu)',
        description: 'Folhas individuais que deslizam suavemente e recolhem na lateral, mantendo a vista totalmente livre sem montantes verticais.',
        applications: 'Varandas de apartamentos e espaços gourmet',
        tag: 'Abertura Total',
      },
      {
        name: 'Sacada Padrão sem Roldanas',
        description: 'Sistema de deslize direto com visual minimalista e baixíssima necessidade de manutenção.',
        applications: 'Sacadas residenciais',
      },
      {
        name: 'Sistema Roll Door',
        description: 'Painéis de vidro que correm paralelamente em trilhos múltiplos, ótimo para integrar sala, varanda e jardim.',
        applications: 'Áreas gourmet térreas e grandes vãos',
        tag: 'Integração',
      },
      {
        name: 'Sacadas Especiais e Vidros Refletivos',
        description: 'Soluções sob medida para formatos curvos, angulados, pé-direito duplo e fachadas espelhadas.',
        applications: 'Edifícios de alto padrão',
      },
    ],
    gallery: [
      {
        id: 'sac-1',
        title: 'Cortina de Vidro Panorâmica em Varanda Gourmet',
        subtitle: 'Apartamento em Umuarama',
        specs: 'Recolhimento Total no Canto · Vista Livre · Vedação contra Chuva',
        sceneType: 'sacada',
      },
      {
        id: 'sac-2',
        title: 'Integração de Espaço Gourmet com Sistema Roll Door',
        subtitle: 'Abertura Prática em Trilhos',
        specs: 'Deslizamento Leve · Trilho Embutido',
        sceneType: 'sacada',
      },
      {
        id: 'sac-3',
        title: 'Sacada com Vidro de Controle Solar',
        subtitle: 'Conforto Térmico no Sol da Tarde',
        specs: 'Redução de Calor e Ruído Urbano',
        sceneType: 'sacada',
      },
    ],
    faqs: [
      {
        question: 'Como funciona a abertura e a limpeza da Cortina de Vidro na sacada?',
        answer:
          'Cada painel de vidro desliza até o canto da sacada e gira para dentro. Assim, você consegue abrir 100% da varanda e limpar a parte de fora dos vidros de dentro da sua sacada com total segurança.',
      },
      {
        question: 'Vocês seguem o modelo já aprovado pelo meu condomínio?',
        answer:
          'Sim! Conferimos todos os detalhes do padrão do seu prédio em Umuarama (cor dos perfis, tom do vidro e altura das folhas) para que sua instalação seja aprovada sem preocupações.',
      },
      {
        question: 'O fechamento de sacada ajuda a diminuir o barulho da rua?',
        answer:
          'Ajuda muito! Quando fechado, o conjunto de vidros e vedações reduz significativamente o ruído do trânsito e o vento, deixando o apartamento muito mais silencioso.',
      },
    ],
    baseRatePerSqm: 690,
    sceneType: 'sacada',
  },
  {
    slug: 'guarda-corpo-de-vidro',
    indexNumber: '05',
    shortName: 'Guarda-Corpo de Vidro',
    h1Title: 'Guarda-Corpo de Vidro em Umuarama | Vidraçaria Liderança',
    seoTitle: 'Guarda-Corpo de Vidro e Inox em Umuarama | Escadas e Sacadas',
    seoDescription:
      'Guarda-corpo de vidro embutido, torre, botões e inox em Umuarama - PR. Elegância minimalista e segurança rigorosa para escadas, mezaninos e sacadas.',
    heroSubtitle:
      'Guarda-corpo em vidro laminado de segurança Classe 1 obrigatório para escadas, mezaninos, varandas e piscinas, com instalação sob medida conforme ABNT NBR 14718 e NBR 7199:2025.',
    fullDescription: [
      'O Guarda-Corpo em Vidro Laminado de Segurança Classe 1 valoriza escadas, mezaninos, varandas e áreas de piscina sem bloquear a visão e a luminosidade, atendendo rigorosamente às normas ABNT NBR 14718 e ABNT NBR 7199:2025.',
      'Trabalhamos com uso obrigatório de vidro laminado de segurança Classe 1, altura mínima de 1,10 m e ferragens em aço inox 304 ou perfis em alumínio sob medida, mediante validação estrutural da laje ou mureta pelo responsável técnico da obra (ART/RRT).',
    ],
    abntNormCode: 'ABNT NBR 14718 · NBR 7199:2025',
    abntNormSummary:
      'Uso obrigatório de vidro laminado de segurança Classe 1 (ABNT NBR 14718 · NBR 7199:2025), altura mínima de 1,10 m e fixação sob medida em inox ou alumínio.',
    models: [
      '05.01 · Autoportante com Perfil U Embutido no Piso',
      '05.02 · Autoportante com Perfil U Aparente Sobreposto',
      '05.03 · Fixação Pontual por Botões / Spigots na Base',
      '05.04 · Fixação Lateral ou Frontal por Torres / Pinças (Standoff)',
      '05.05 · Encaixilhado (Gradil / Montantes + Corrimão), Inox ou Alumínio sem Vidro',
      '05.06 · Portinhola Móvel Integrada (Giro 90 graus com Mola e Trava)',
    ],
    glassTypes: [
      'Vidro Laminado de Segurança (8mm / 10mm / 12mm)',
      'Vidro Laminado Temperado (Dupla Resistência)',
      'Vidro Laminado Extra Clear (Cristalino)',
      'Vidro Estrutural SentryGlas (Autoportante)',
    ],
    thicknessOptions: ['8mm Laminado', '10mm Laminado', '12mm Laminado (Autoportante)', '16mm (Grandes Vãos)'],
    glassColors: ['Incolor', 'Extra Clear', 'Verde', 'Fumê', 'Bronze'],
    finishLines: [
      'Aço Inox Polido ou Escovado',
      'Perfil Embutido Invisível',
      'Preto Fosco',
      'Branco / Bronze / Champanhe',
    ],
    applications: [
      'Escadas internas e externas de residências e empresas',
      'Mezaninos e corredores de segundo pavimento',
      'Sacadas, varandas e terraços',
      'Fechamento de segurança ao redor de piscinas e decks',
    ],
    benefits: [
      {
        title: 'Visual Limpo e Sofisticado',
        description: 'Destaca o desenho dos degraus da escada e amplia a sala sem barreiras visuais pesadas.',
      },
      {
        title: 'Segurança Reforçada para a Família',
        description: 'Uso de vidros laminados que permanecem firmes no lugar e altura planejada com rigor técnico.',
      },
      {
        title: 'Ferragens em Aço Inox 304 que Não Enferrujam',
        description: 'Botões, torres e corrimãos resistentes ao sol, chuva e cloro de piscina.',
      },
    ],
    catalogItems: [
      {
        name: 'Guarda-Corpo Autoportante Embutido',
        description: 'Fixado dentro do piso para que apenas o painel de vidro fique visível, criando o famoso efeito de vidro infinito.',
        applications: 'Mezaninos, varandas, escadas e piscinas',
        tag: 'Minimalista',
      },
      {
        name: 'Guarda-Corpo em Botões de Inox',
        description: 'Fixação lateral na viga da escada através de prolongadores maciços em aço inox, muito leve e elegante.',
        applications: 'Escadas internas e desníveis',
        tag: 'Favorito p/ Escadas',
      },
      {
        name: 'Guarda-Corpo em Torres (Pinças de Inox)',
        description: 'Torres verticais de inox ou alumínio que seguram o vidro pela base, facilitando o escoamento de água em áreas externas.',
        applications: 'Bordas de piscina, decks e sacadas',
      },
      {
        name: 'Guarda-Corpo Encaixilhado e Aço Inox',
        description: 'Estrutura completa com colunas e corrimão superior em inox ou alumínio colorido.',
        applications: 'Varandas residenciais, prédios e acessos comerciais',
      },
    ],
    gallery: [
      {
        id: 'gc-1',
        title: 'Guarda-Corpo Embutido em Mezanino e Escada',
        subtitle: 'Residência de Alto Padrão — Umuarama',
        specs: 'Vidro Laminado 12mm · Efeito Infinito · Máxima Segurança',
        sceneType: 'guarda-corpo',
      },
      {
        id: 'gc-2',
        title: 'Escada com Fixação por Botões de Aço Inox',
        subtitle: 'Leveza e Transparência',
        specs: 'Botões Maciços Inox 304 · Corrimão Sob Medida',
        sceneType: 'guarda-corpo',
      },
      {
        id: 'gc-3',
        title: 'Guarda-Corpo em Torres para Área de Piscina',
        subtitle: 'Lazer Seguro para Crianças e Pets',
        specs: 'Resistente ao Cloro e Sol · Visual Livre',
        sceneType: 'guarda-corpo',
      },
    ],
    faqs: [
      {
        question: 'Qual o melhor modelo de guarda-corpo para escada interna?',
        answer:
          'Os modelos mais escolhidos são o Guarda-Corpo em Botões de Inox (fixado na lateral dos degraus/viga, que não rouba espaço da largura da escada) e o Autoportante Embutido.',
      },
      {
        question: 'Por que vocês utilizam vidro laminado no guarda-corpo?',
        answer:
          'Porque seguimos um rigoroso padrão de segurança: o vidro laminado é formado por duas chapas unidas por uma película ultra resistente. Mesmo se sofrer um impacto forte, ele não abre buraco e continua protegendo quem está no ambiente.',
      },
      {
        question: 'Posso instalar guarda-corpo de vidro ao redor da piscina?',
        answer:
          'Sim! Utilizamos torres em aço inox 304 ou perfis de alumínio que não oxidam com a água e o cloro, protegendo crianças e mantendo a vista livre para a área de lazer.',
      },
    ],
    baseRatePerSqm: 780,
    sceneType: 'guarda-corpo',
  },
  {
    slug: 'portas-de-vidro',
    indexNumber: '06',
    shortName: 'Portas de Vidro',
    h1Title: 'Portas de Vidro Sob Medida em Umuarama | Vidraçaria Liderança',
    seoTitle: 'Portas de Vidro Sob Medida em Umuarama | 16 Sistemas de Abertura',
    seoDescription:
      '16 sistemas de portas de vidro temperado e esquadrias de alumínio sob medida em Umuarama - PR: correr 2 a 6 folhas, telescópica, Roll Door, HSW 90°, giro, visor lateral, pivotante, vai-e-vem, portinhas sob bancada, camarão, osciloparalela e ACM.',
    heroSubtitle:
      '16 sistemas de abertura sob medida em vidro temperado e esquadrias de alumínio para integrar ambientes residenciais e comerciais.',
    fullDescription: [
      'As Portas de Vidro da Vidraçaria Liderança integram salas, áreas gourmet, entradas sociais e acessos comerciais em Umuarama e região com 16 sistemas de abertura sob medida em vidro temperado e esquadrias de alumínio sob medida conforme projeto.',
      'Cada sistema é avaliado na medição técnica in loco considerando largura útil do vão, carga de vento (ABNT NBR 6123), vidro de segurança (ABNT NBR 7199:2025 e NBR 14698) e ferragens de precisão em aço inox e alumínio.',
    ],
    abntNormCode: 'ABNT NBR 7199:2025 & NBR 14698',
    abntNormSummary:
      'Vidro de segurança temperado e laminado, esquadrias de alumínio sob medida conforme projeto e ferragens de precisão dimensionadas após medição in loco.',
    models: [
      '06.01 · Correr Convencional 2 Folhas (1F + 1M ou 2M paralelas)',
      '06.02 · Correr Convencional 3 Folhas (2F + 1M central)',
      '06.03 · Correr Convencional 4 Folhas (2F + 2M abertura central)',
      '06.04 · Correr 6 Folhas para Grandes Vãos (4F + 2M ou 3F + 3M)',
      '06.05 · Correr Telescópica / Multi-Trilhos (3F 1F+2M, 6F 2F+4M até 10–12+ painéis)',
      '06.06 · Correr sobre Parede sem Fixo de Vidro (0F + 1M ou 0F + 2M)',
      '06.07 · Correr com Roldana Aparente (Roll Door — 0F+1M, 1F+1M, 2F+1M, 2F+2M)',
      '06.08 · Deslizante-Giratória 90° / Parede Móvel Suspensa (HSW — 3 a 15+ painéis)',
      '06.09 · Abrir / Giro 90° (1 folha 0F+1M ou 2 folhas 0F+2M)',
      '06.10 · Abrir / Giro 90° com Visor Fixo Lateral (1F + 1M)',
      '06.11 · Pivotante (1 ou 2 folhas em eixo vertical deslocado ou central)',
      '06.12 · Vai-e-Vem / Giro Bidirecional 180° (1 ou 2 folhas)',
      '06.13 · Portinhas de Giro sob Bancada / Balcão (0F+1M ou 0F+2M)',
      '06.14 · Articulada / Camarão / Sanfonada (de 2 até 6 ou 8+ folhas)',
      '06.15 · Osciloparalela (1F + 1M)',
      '06.16 · Porta em ACM com Visor de Vidro e Porta com Persiana Integrada',
    ],
    glassTypes: [
      'Vidro Temperado 10mm (NBR 14698)',
      'Vidro Temperado 8mm (NBR 14698)',
      'Vidro Laminado de Segurança',
      'Vidro Refletivo / Controle Solar',
      'Vidro Jateado / Acidato (Privacidade)',
    ],
    thicknessOptions: ['8mm (Vãos Internos / Caixilho)', '10mm (Padrão Estrutural)', '12mm (Grandes Alturas)'],
    glassColors: ['Incolor', 'Extra Clear', 'Verde', 'Fumê', 'Bronze', 'Refletivo', 'Jateado'],
    finishLines: [
      'Preto Fosco com Puxador Inox/Preto',
      'Esquadrias de alumínio sob medida conforme projeto',
      'Ferragens em Aço Inox 304 Polido ou Escovado',
      'Branco Eletrostático / Champanhe',
    ],
    applications: [
      'Integração entre sala de estar, cozinha, jardim e varanda gourmet',
      'Entradas residenciais imponentes em vidro temperado ou ACM com visor',
      'Acessos comerciais, clínicas, escritórios e recepções em Umuarama',
      'Divisões internas com piso contínuo (Roll Door e Parede Móvel Suspensa HSW)',
    ],
    benefits: [
      {
        title: '16 Sistemas de Abertura Sob Medida',
        description:
          'Do correr convencional 2 folhas às paredes móveis suspensas HSW, giro com visor lateral, portinhas sob bancada, osciloparalela e ACM com visor.',
      },
      {
        title: 'Conformidade ABNT NBR 7199 & NBR 14698',
        description:
          'Vidro de segurança temperado ou laminado especificado conforme largura do vão, peso por folha e carga de vento (NBR 6123).',
      },
      {
        title: 'Ferragens de Precisão e Medição in loco',
        description:
          'Trilhos, roldanas em aço inox, molas hidráulicas de piso e fechos multiponto definidos após conferência técnica presencial.',
      },
    ],
    catalogItems: [
      {
        name: '06.01 · Correr Convencional 2 Folhas (1F + 1M ou 2M paralelas)',
        description:
          'Folha móvel desliza sobre o fixo (ou duas móveis alternadas), sem invadir a circulação; em 1F+1M libera até cerca de 50% do vão (ABNT NBR 7199 exige vidro de segurança na porta e até 600 mm ao lado).',
        applications: 'Divisões internas e acessos cotidianos sem ocupar espaço de giro',
        tag: '06.01',
      },
      {
        name: '06.02 · Correr Convencional 3 Folhas (2F + 1M central)',
        description:
          'Dois painéis fixos laterais e uma folha móvel no centro que corre sobre um dos lados em trilho superior/inferior.',
        applications: 'Fachadas e passagens com móveis ou pilares próximos às laterais',
        tag: '06.02',
      },
      {
        name: '06.03 · Correr Convencional 4 Folhas Abertura Central (2F + 2M)',
        description:
          'Dois fixos nas extremidades e duas folhas centrais que correm para lados opostos abrindo simetricamente pelo meio.',
        applications: 'Salas de estar, varandas e integrações residenciais simétricas',
        tag: '06.03',
      },
      {
        name: '06.04 · Correr 6 Folhas para Grandes Vãos (4F + 2M ou 3F + 3M)',
        description:
          'Múltiplas folhas em 2 ou 3 trilhos com esquadrias de alumínio sob medida conforme projeto e carga de vento (NBR 6123) para vencer larguras amplas.',
        applications: 'Grandes vãos entre sala, jardim e área gourmet',
        tag: '06.04',
      },
      {
        name: '06.05 · Correr Telescópica / Multi-Trilhos (3F 1F+2M, 6F 2F+4M até 10–12+ painéis)',
        description:
          'Folhas móveis em pistas paralelas arrastam-se juntas atrás dos painéis fixos, ampliando o vão útil de passagem para até cerca de 70% ou mais.',
        applications: 'Passagens amplas sem invadir o interior do ambiente',
        tag: '06.05',
      },
      {
        name: '06.06 · Correr sobre Parede sem Fixo de Vidro (0F + 1M ou 0F + 2M)',
        description:
          'Folha suspensa em trilho superior desliza inteiramente sobre a alvenaria lateral, liberando quase toda a largura do vão sem dividir a abertura com vidro fixo.',
        applications: 'Passagens internas com parede lateral livre para recolhimento',
        tag: '06.06',
      },
      {
        name: '06.07 · Correr com Roldana Aparente (Roll Door — 0F+1M, 1F+1M, 2F+1M, 2F+2M)',
        description:
          'Folhas suspensas por rodízios visíveis em tubo ou barra superior em aço inox; kits operam tipicamente na faixa de 50 a 100 kg por folha sem trilho atravessando o piso.',
        applications: 'Salas, cozinhas integradas e suítes com piso contínuo',
        tag: '06.07',
      },
      {
        name: '06.08 · Deslizante-Giratória 90° / Parede Móvel Suspensa (HSW — 3 a 15+ painéis)',
        description:
          'Painéis suspensos apenas no teto (sem trilho no piso) que deslizam, giram 90° e empilham juntos no canto; aceita porta de giro integrada e exige viga superior dimensionada.',
        applications: 'Integração flexível de grandes salões, lojas e áreas gourmet sem trilho no piso',
        tag: '06.08',
      },
      {
        name: '06.09 · Abrir / Giro 90° (1 folha 0F+1M ou 2 folhas 0F+2M)',
        description:
          'Articulação lateral por dobradiças no batente ou parede (em 2 folhas, uma ativa e outra com trinco); exige arco livre de abertura no ambiente.',
        applications: 'Entradas, escritórios, clínicas e áreas internas',
        tag: '06.09',
      },
      {
        name: '06.10 · Abrir / Giro 90° com Visor Fixo Lateral (1F + 1M)',
        description:
          'Porta de abrir lateral combinada com painel fixo adjacente que amplia a luminosidade da entrada sem aumentar o peso da folha móvel.',
        applications: 'Entradas residenciais, escritórios e recepções',
        tag: '06.10',
      },
      {
        name: '06.11 · Pivotante (1 ou 2 folhas em eixo vertical deslocado ou central)',
        description:
          'Gira em torno de pinos superior e inferior recuados da borda; suporta portas amplas e monumentais, considerando o avanço da borda traseira ao abrir.',
        applications: 'Entradas principais residenciais e acessos corporativos',
        tag: '06.11',
      },
      {
        name: '06.12 · Vai-e-Vem / Giro Bidirecional 180° (1 ou 2 folhas)',
        description:
          'Pivô ou mola hidráulica de piso permite empurrar a folha nos dois sentidos com retorno controlado à posição fechada.',
        applications: 'Clínicas, comércios e passagens de fluxo contínuo',
        tag: '06.12',
      },
      {
        name: '06.13 · Portinhas de Giro sob Bancada / Balcão (0F+1M ou 0F+2M)',
        description:
          'Folhas compactas em vidro temperado com dobradiças dedicadas para fechamento de armários inferiores de cozinha, banheiro e áreas gourmet.',
        applications: 'Sob bancadas de pias, balcões e gabinetes planejados',
        tag: '06.13',
      },
      {
        name: '06.14 · Articulada / Camarão / Sanfonada (de 2 até 6 ou 8+ folhas)',
        description:
          'Folhas ligadas em zigue-zague que dobram para um lado (unilateral) ou para ambos os lados (bilateral), exigindo recuo lateral compatível ao pacote dobrado.',
        applications: 'Áreas gourmet e vãos com abertura ampla dobrável',
        tag: '06.14',
      },
      {
        name: '06.15 · Osciloparalela (1F + 1M)',
        description:
          'Um comando na maçaneta inclina o topo da folha para ventilação segura; outro afasta a folha para correr paralelamente sobre o painel fixo com vedação multiponto.',
        applications: 'Salas e dormitórios que pedem alta vedação termoacústica com correr paralelo',
        tag: '06.15',
      },
      {
        name: '06.16 · Porta em ACM com Visor de Vidro e Porta com Persiana Integrada',
        description:
          'Folha pivotante ou de giro revestida em ACM resistente à abrasão do toque diário (com ou sem visor de vidro), ou porta em esquadria de alumínio com persiana integrada manual.',
        applications: 'Entradas sociais de privacidade e dormitórios com controle de luminosidade',
        tag: '06.16',
      },
    ],
    gallery: [
      {
        id: 'por-1',
        title: 'Porta de Correr 4 e 6 Folhas para Área Gourmet',
        subtitle: 'Integração Residencial — Umuarama',
        specs: 'Vidro Temperado NBR 14698 · Esquadrias de alumínio sob medida',
        sceneType: 'portas',
      },
      {
        id: 'por-2',
        title: 'Porta Pivotante e Roll Door em Aço Inox',
        subtitle: 'Entrada Social e Interiores',
        specs: 'Piso Contínuo · Ferragens de Precisão',
        sceneType: 'portas',
      },
      {
        id: 'por-3',
        title: 'Parede Móvel Suspensa HSW 90° e Articulada Camarão',
        subtitle: 'Grandes Vãos Residenciais e Comerciais',
        specs: 'Dimensionamento Técnico in loco · ABNT NBR 7199',
        sceneType: 'portas',
      },
    ],
    faqs: [
      {
        question: 'Qual o melhor tipo de porta para integrar a sala com a área gourmet?',
        answer:
          'Para vãos amplos, as portas de correr de 4 ou 6 folhas (06.03 / 06.04), telescópicas multi-trilhos (06.05), articuladas camarão (06.14) e a parede móvel suspensa HSW 90° (06.08) oferecem excelente integração, definidas conforme a largura útil e a estrutura superior do local.',
      },
      {
        question: 'Qual a diferença entre correr convencional, telescópica e Roll Door?',
        answer:
          'A correr convencional 1F+1M libera até cerca de 50% do vão; a telescópica multi-trilhos empilha folhas em pistas paralelas atrás do fixo elevando o vão útil para cerca de 70% ou mais; já a Roll Door (06.07) suspende o vidro em roldanas aparentes de inox sem trilho atravessando o piso.',
      },
      {
        question: 'Quais normas ABNT se aplicam às portas de vidro?',
        answer:
          'Todas as instalações seguem rigorosamente as normas ABNT NBR 7199 (vidro de segurança na porta e até 600 mm adjacentes), ABNT NBR 14698 (vidro temperado) e ABNT NBR 6123 para cálculo de carga de vento em grandes vãos, sempre validadas após medição técnica presencial.',
      },
    ],
    baseRatePerSqm: 540,
    sceneType: 'portas',
  },
  {
    slug: 'janelas-e-troca-de-vidro',
    indexNumber: '07',
    shortName: 'Janelas e Troca de Vidro',
    h1Title: 'Janelas de Vidro e Troca de Vidros em Umuarama | Vidraçaria Liderança',
    seoTitle: 'Janelas de Vidro e Troca de Vidro em Umuarama | Sob Medida',
    seoDescription:
      'Janelas de vidro sob medida (correr, abrir, maxim-ar, basculante, pivotante), janelas acústicas e reposição de vidros quebrados mediante avaliação técnica em Umuarama - PR.',
    heroSubtitle:
      'Janelas de correr, maxim-ar, basculante e panorâmicas com vedação sob medida, além de reposição de vidros quebrados mediante avaliação técnica em Umuarama.',
    fullDescription: [
      'Fornecemos e instalamos Janelas de Vidro e Alumínio sob medida para construções e reformas em Umuarama, trabalhando com todos os efeitos de abertura: correr, maxim-ar, basculante, abrir (giro), pivotante e janelas panorâmicas.',
      'Também realizamos reposição de vidros trincados ou quebrados em janelas, portas e estruturas existentes mediante avaliação técnica in loco, além de atualização para vidros de segurança, acústicos e de controle solar.',
    ],
    abntNormCode: 'ABNT NBR 10821 · NBR 7199:2025',
    abntNormSummary:
      'Vedação sob medida contra chuva e vento, deslize silencioso e reposição de vidros mediante avaliação técnica.',
    models: [
      '07.01 · Fixa Retangular (1F) e Bandeira Fixa Superior',
      '07.02 · Fixa Especial / Geométrica (Arco, Triangular, Trapezoidal, Óculo)',
      '07.03 · Correr 2 Folhas (1F + 1M ou 2M paralelas)',
      '07.04 · Correr 3 Folhas (2F + 1M ou 1F + 2M telescópica)',
      '07.05 · Correr 4 Folhas (2F + 2M ou 4M)',
      '07.06 · Correr 6 Folhas (4F + 2M, 3F + 3M ou 2F + 4M telescópica)',
      '07.07 · Abrir / Giro Vertical (1 ou 2 folhas, para dentro ou para fora)',
      '07.08 · Maxim-ar (Projetante Deslizante)',
      '07.09 · Projetante de Topo',
      '07.10 · De Tombar (Tombamento Interno)',
      '07.11 · Basculante (1 folha ou múltiplos módulos acoplados)',
      '07.12 · Pivotante Vertical e Reversível',
      '07.13 · Oscilobatente (1 ou 2 folhas)',
      '07.14 · Osciloparalela (1F + 1M)',
      '07.15 · Articulada / Camarão / Sanfonada (2M, 3M ou 4M)',
      '07.16 · Guilhotina Vertical (2M ou 3M telescópica)',
      '07.17 · Com Veneziana de Correr (3 ou 6 folhas) e com Persiana Integrada',
      '07.18 · Panorâmica, Piso-Teto e Janela Acústica',
    ],
    glassTypes: [
      'Vidro Temperado 8mm / 10mm',
      'Vidro Acústico / Duplo (Mais Silêncio)',
      'Vidro de Controle Solar (Menos Calor)',
      'Vidro Laminado de Segurança',
      'Vidro Comum / Boreal (Para Reposição Simples)',
    ],
    thicknessOptions: ['6mm', '8mm (Padrão)', '10mm (Grandes Janelas)', 'Duplo Acústico'],
    glassColors: ['Incolor', 'Verde', 'Fumê', 'Bronze', 'Refletivo', 'Mini Boreal / Jateado'],
    finishLines: [
      'Ferragem Preta / Branca / Cromada',
      'Esquadrias de alumínio sob medida conforme projeto',
      'Janela com Persiana Integrada',
      'Reposição na Estrutura Atual',
    ],
    applications: [
      'Quartos, salas, cozinhas, banheiros e lavanderias',
      'Janelas antirruído para imóveis em ruas movimentadas de Umuarama',
      'Janelas com controle solar para quartos que recebem sol forte',
      'Substituição rápida de vidros quebrados em residências e comércios',
    ],
    benefits: [
      {
        title: 'Todos os Modelos e Efeitos de Abertura',
        description: 'De correr tradicional ao charme moderno das janelas maxim-ar, pivotantes e panorâmicas.',
      },
      {
        title: 'Conforto Térmico e Acústico',
        description: 'Opções de vidros que diminuem o barulho externo e mantêm o quarto mais fresco.',
      },
      {
        title: 'Troca de Vidros Sem Complicação',
        description: 'Vamos até o local medir e substituir folhas danificadas com rapidez e limpeza.',
      },
    ],
    catalogItems: [
      {
        name: 'Janelas de Correr (2 e 4 Folhas)',
        description: 'Práticas e funcionais, com ótimo aproveitamento de luz e ventilação para salas, quartos e cozinhas.',
        applications: 'Residências, apartamentos e escritórios',
        tag: 'Tradicional',
      },
      {
        name: 'Janelas Maxim-Ar e Basculantes',
        description: 'Abrem projetando a folha para fora, permitindo ventilar o ambiente mesmo em dias de chuva.',
        applications: 'Banheiros, cozinhas, lavanderias e fachadas modernas',
      },
      {
        name: 'Janelas Acústicas e de Controle Solar',
        description: 'Ideais para melhorar a qualidade do sono bloqueando ruídos da rua e o excesso de calor.',
        applications: 'Quartos, consultórios e home office',
        tag: 'Mais Conforto',
      },
      {
        name: 'Janelas Panorâmicas e Piso-Teto',
        description: 'Grandes vãos envidraçados que valorizam a vista do jardim ou da cidade com muita luz natural.',
        applications: 'Salas de estar e projetos contemporâneos',
      },
      {
        name: 'Troca e Reposição de Vidros',
        description: 'Substituição segura de vidros quebrados ou trincados em qualquer modelo de janela ou porta.',
        applications: 'Atendimento rápido em Umuarama',
      },
    ],
    gallery: [
      {
        id: 'jan-1',
        title: 'Janela Panorâmica com Vidro de Controle Solar',
        subtitle: 'Residência em Umuarama',
        specs: 'Ampla Luminosidade · Redução de Calor · Perfil Preto',
        sceneType: 'janelas',
      },
      {
        id: 'jan-2',
        title: 'Conjunto de Janelas Maxim-Ar e Correr',
        subtitle: 'Ventilação Inteligente',
        specs: 'Braços Articulados Macios · Vedação Eficiente',
        sceneType: 'janelas',
      },
      {
        id: 'jan-3',
        title: 'Janela Acústica para Dormitório',
        subtitle: 'Silêncio e Bem-Estar',
        specs: 'Atenuação de Ruídos · Acabamento Sob Medida',
        sceneType: 'janelas',
      },
    ],
    faqs: [
      {
        question: 'Qual a vantagem da janela Maxim-Ar sobre a basculante comum?',
        answer:
          'A janela Maxim-Ar abre toda a folha para fora em até 90°, não ocupando espaço interno (ótimo para quem usa cortina ou persiana) e permitindo excelente circulação de ar.',
      },
      {
        question: 'Quebrou apenas um vidro da minha janela. Vocês fazem esse reparo?',
        answer:
          'Sim! Fazemos a medição e a troca apenas da folha quebrada, mantendo o mesmo tom e espessura do restante da sua janela.',
      },
      {
        question: 'Vocês também fazem janela com persiana blackout embutida?',
        answer:
          'Fazemos sim! Nossas janelas com persiana integrada permitem escurecer 100% o quarto na hora de dormir com recolhimento manual prático e vedação perimetral.',
      },
    ],
    baseRatePerSqm: 460,
    sceneType: 'janelas',
  },
  {
    slug: 'esquadrias-de-aluminio',
    indexNumber: '08',
    shortName: 'Esquadrias de Alumínio',
    h1Title: 'Esquadrias de Alumínio e Vidro em Umuarama | Vidraçaria Liderança',
    seoTitle: 'Esquadrias de Alumínio em Umuarama e Porto Camargo | Corte e Montagem Própria',
    seoDescription:
      'Corte e montagem própria de esquadrias de alumínio sob medida em Umuarama, Porto Camargo (Icaraíma - PR) e região: perfis industriais até 12 m (25 mm e 32–42 mm), persianas integradas e ripados.',
    heroSubtitle:
      'Corte e montagem própria sob medida em Umuarama: perfis industriais de até 12 metros (pequenos e grandes vãos 25 mm e 32–42 mm), persianas integradas e painéis ripados.',
    fullDescription: [
      'Corte e montagem própria sob medida em Umuarama: trabalhamos com perfis industriais de até 12 metros, cortados e montados exclusivamente para o vão específico de cada projeto (pequenos e grandes vãos 25 mm e 32–42 mm, persianas integradas e painéis ripados).',
      'Atendemos residências, obras comerciais e casas de veraneio em Umuarama, Porto Camargo (distrito de Icaraíma — PR, Rio Paraná) e região, com opções em vidro de controle solar (ABNT NBR 16023 / NBR 7199:2025) e estanqueidade sob medida.',
    ],
    abntNormCode: 'ABNT NBR 10821 · NBR 6123 · NBR 7199:2025',
    abntNormSummary:
      'Corte e montagem própria de perfis industriais de até 12 metros com pintura eletrostática, cortes de precisão em 45° e vedação contra chuva e vento.',
    models: [
      '08.01 · Correr Multi-Trilhos Reforçada (2 a 6+ folhas)',
      '08.02 · Giro, Oscilobatente e Osciloparalela Multiponto',
      '08.03 · Articulada / Camarão Guiada de Grande Porte (2 a 8+ folhas)',
      '08.04 · Sistemas com Persiana Integrada, Veneziana e Tela Mosquiteira',
      '08.05 · Contramarcos, Painéis Fixos Minimalistas, Bandeiras e Ripados',
    ],
    glassTypes: [
      'Vidro Temperado 6mm / 8mm / 10mm',
      'Vidro Laminado de Segurança',
      'Vidro Duplo / Acústico',
      'Vidro de Controle Solar (NBR 16023)',
      'Painel em ACM / Veneziana de Alumínio',
    ],
    thicknessOptions: ['Perfil 25mm (Residencial)', 'Perfil 32mm (Grandes Vãos)', 'Perfil 42mm (Grandes Vãos)', 'Minimalista Slim / ACM'],
    glassColors: ['Incolor', 'Verde', 'Fumê', 'Bronze', 'Refletivo', 'ACM Preto / Amadeirado / Corten'],
    finishLines: [
      'Preto Fosco Eletrostático',
      'Branco',
      'Efeito Amadeirado',
      'Bronze / Corten',
      'Anodizado Inox',
    ],
    applications: [
      'Obras residenciais completas (portas da sala, suítes e janelas)',
      'Portas de entrada imponentes em ACM ou vidro minimalista',
      'Grandes vãos integrados entre sala, gourmet e piscina',
      'Fachadas e painéis decorativos em Ripado de Alumínio',
    ],
    benefits: [
      {
        title: 'Consultoria para Escolher o Perfil Ideal',
        description: 'Ajudamos você a dimensionar esquadrias de alumínio sob medida conforme projeto — perfis estruturais 32–42mm nos grandes vãos e perfis 25mm nos ambientes internos.',
      },
      {
        title: 'Persianas Blackout e Tela Mosquiteira',
        description: 'Conforto térmico e escurecimento total nas suítes com veneziana, persiana integrada manual e tela mosquiteira.',
      },
      {
        title: 'Acabamento Preto ou Amadeirado que Não Desbota',
        description: 'Pintura eletrostática resistente ao sol forte e à chuva, sem precisar envernizar.',
      },
    ],
    catalogItems: [
      {
        name: '08.01 · Correr Multi-Trilhos Reforçada (2 a 6+ folhas)',
        description: 'Perfis de 25mm e estruturais de 32–42mm para portas amplas de sala e área gourmet com roldanas de alta capacidade.',
        applications: 'Grandes vãos, salas, varandas e escritórios',
        tag: 'Alto Padrão',
      },
      {
        name: '08.02 · Giro, Oscilobatente e Osciloparalela Multiponto',
        description: 'Fechamento multiponto com guarnições EPDM perimetrais que elevam o desempenho contra vento, chuva e ruído externo.',
        applications: 'Dormitórios, suítes e ambientes climatizados',
      },
      {
        name: '08.03 · Articulada / Camarão Guiada de Grande Porte (2 a 8+ folhas)',
        description: 'Folhas enquadradas em alumínio estrutural dobrando suavemente com trilho guia superior e inferior.',
        applications: 'Áreas gourmet e integração com jardim',
      },
      {
        name: '08.04 · Sistemas com Persiana Integrada, Veneziana e Tela Mosquiteira',
        description: 'Escurecimento blackout com acionamento manual, ventilação por veneziana e proteção contra insetos no mesmo conjunto.',
        applications: 'Suítes, quartos e áreas ventiladas',
      },
      {
        name: '08.05 · Contramarcos, Painéis Fixos Minimalistas, Bandeiras e Ripados',
        description: 'Contramarcos nivelados na obra, bandeiras fixas e painéis ripados em alumínio preto ou amadeirado de alta durabilidade.',
        applications: 'Fachadas, vãos técnicos e acabamento arquitetônico',
      },
    ],
    gallery: [
      {
        id: 'esq-1',
        title: 'Esquadrias de Alumínio Sob Medida em Preto Fosco',
        subtitle: 'Residência Completa — Umuarama',
        specs: 'Grandes Vãos Deslizantes · Vedação Superior',
        sceneType: 'esquadrias',
      },
      {
        id: 'esq-2',
        title: 'Suíte com Janela de Persiana Integrada Blackout',
        subtitle: 'Conforto Térmico e Escurecimento',
        specs: 'Recolhimento Manual · Isolamento Térmico',
        sceneType: 'esquadrias',
      },
      {
        id: 'esq-3',
        title: 'Porta Pivotante em ACM com Ripado de Alumínio',
        subtitle: 'Entrada Imponente',
        specs: 'Resistente ao Sol e Chuva · Puxador em Inox',
        sceneType: 'esquadrias',
      },
    ],
    faqs: [
      {
        question: 'Qual a diferença entre os perfis de 25mm e os estruturais de 32mm a 42mm?',
        answer:
          'Os perfis residenciais de 25mm são excelentes para janelas e portas de medidas tradicionais. Já os perfis estruturais de 32mm a 42mm são indicados para portas grandes de sala e área gourmet conforme o projeto.',
      },
      {
        question: 'Posso combinar perfis estruturais na sala e perfis 25mm nos quartos?',
        answer:
          'Com certeza! Essa combinação mantém o mesmo visual e cor de pintura em toda a casa, garantindo firmeza nos grandes vãos e economia inteligente nos vãos menores.',
      },
      {
        question: 'O alumínio com efeito amadeirado precisa de manutenção como a madeira?',
        answer:
          'Não! Ele tem a beleza da madeira natural, mas não empena, não descasca no sol e precisa apenas de limpeza simples com pano úmido.',
      },
    ],
    baseRatePerSqm: 890,
    sceneType: 'esquadrias',
  },
  {
    slug: 'cobertura-de-vidro',
    indexNumber: '09',
    shortName: 'Cobertura de Vidro',
    h1Title: 'Cobertura de Vidro em Umuarama | Vidraçaria Liderança',
    seoTitle: 'Cobertura de Vidro em Umuarama e Porto Camargo | Laminado Classe 1',
    seoDescription:
      'Cobertura de vidro fixa, retrátil manual, telescópica e claraboias em Umuarama, Porto Camargo (Icaraíma - PR / Rio Paraná) e região com vidro laminado Classe 1 e controle solar.',
    heroSubtitle:
      'Proteja pergolados, áreas gourmet e casas de veraneio em Umuarama e Porto Camargo com vidro laminado Classe 1 (ABNT NBR 7199:2025) e controle solar (ABNT NBR 16023).',
    fullDescription: [
      'As Coberturas de Vidro e Pergolados da Vidraçaria Liderança protegem áreas de lazer, varandas gourmet e residências de veraneio em Umuarama, Porto Camargo (distrito de Icaraíma — PR, Rio Paraná) e região, utilizando obrigatoriamente vidro laminado de segurança Classe 1 (ABNT NBR 7199:2025).',
      'Trabalhamos com vidros laminados de segurança Classe 1 com controle solar (ABNT NBR 16023 / NBR 7199:2025) em opções fixa, retrátil manual deslizante, telescópica e claraboia zenital; a estrutura portante exige responsável técnico próprio da obra (ART/RRT).',
    ],
    abntNormCode: 'ABNT NBR 7199:2025 · Coberturas',
    abntNormSummary:
      'Uso obrigatório de vidro laminado de segurança Classe 1 conforme ABNT NBR 7199:2025, controle solar (NBR 16023) e vedação sob medida.',
    models: [
      '09.01 · Cobertura Fixa Plana Inclinada / Sobre Pergolado',
      '09.02 · Cobertura Retrátil Manual de Correr (2 a 4+ módulos)',
      '09.04 · Cobertura Telescópica de Múltiplos Planos (3 a 6+ módulos)',
      '09.05 · Claraboia / Zenital Fixa ou Basculante / Maxim-ar',
      '09.06 · Configurações Especiais (Controle Solar, Acústico, Autolimpante e Insulado)',
    ],
    glassTypes: [
      'Vidro Laminado de Controle Solar / Refletivo (Reduz Calor)',
      'Vidro Laminado de Segurança (8mm / 10mm)',
      'Vidro Laminado Autolimpante',
      'Vidro Laminado Temperado',
    ],
    thicknessOptions: ['8mm Laminado', '10mm Laminado', '12mm Laminado (Grandes Vãos)'],
    glassColors: ['Refletivo Champanhe / Prata (Controle Solar)', 'Fumê Laminado', 'Verde Laminado', 'Bronze Laminado', 'Incolor c/ Proteção UV'],
    finishLines: [
      'Estrutura em Alumínio Preto com Calha',
      'Estrutura em Alumínio Branco',
      'Acabamento Amadeirado / Corten',
      'Instalação sobre Pergolado já Existente',
    ],
    applications: [
      'Pergolados de madeira, ferro ou alumínio em jardins e piscinas',
      'Coberturas retráteis manuais e telescópicas para áreas gourmet e churrasqueiras',
      'Claraboias zenitais para escadas, corredores laterais e entradas sociais',
      'Jardins de inverno e áreas comerciais em Umuarama',
    ],
    benefits: [
      {
        title: 'Proteção Solar para o Clima de Umuarama',
        description: 'Vidros laminados seletivos que bloqueiam até 99% dos raios UV e diminuem muito o calor sob o pergolado.',
      },
      {
        title: 'Opção de Abertura Retrátil Manual e Telescópica',
        description: 'Deslize os módulos manualmente pelos trilhos nos dias frescos para ventilar e feche rapidamente quando começar a chover.',
      },
      {
        title: 'Vedação Profissional sem Goteiras',
        description: 'Aplicação com borrachas especiais, silicone estrutural neutro, rufos e calhas sob medida.',
      },
    ],
    catalogItems: [
      {
        name: '09.01 · Cobertura Fixa Plana Inclinada / Sobre Pergolado',
        description: 'Instalado sobre estruturas de madeira, ferro ou alumínio, mantendo o charme do pergolado livre da chuva.',
        applications: 'Decks, jardins, varandas e corredores',
        tag: 'Mais Pedido',
      },
      {
        name: '09.02 e 09.04 · Cobertura Retrátil Manual e Telescópica de Múltiplos Planos',
        description: 'Módulos deslizantes manuais (2 a 4+) e sistemas telescópicos de múltiplos planos (3 a 6+ módulos) para ventilação controlada.',
        applications: 'Espaços gourmet, jardins de inverno e terraços',
        tag: 'Efeito Retrátil',
      },
      {
        name: '09.05 · Claraboia / Zenital Fixa ou Basculante / Maxim-ar',
        description: 'Iluminação zenital para halls, escadas e corredores com opção de abertura basculante/maxim-ar para troca de ar quente.',
        applications: 'Corredores internos, banheiros e pés-direitos altos',
      },
      {
        name: '09.06 · Configurações Especiais (Controle Solar, Acústico, Autolimpante e Insulado)',
        description: 'Vidros técnicos que filtram o calor solar, reduzem ruído da chuva e facilitam a limpeza de coberturas altas.',
        applications: 'Coberturas ensolaradas ou de difícil acesso',
      },
    ],
    gallery: [
      {
        id: 'cob-1',
        title: 'Pergolado com Vidro Laminado de Controle Solar',
        subtitle: 'Área de Lazer — Umuarama',
        specs: 'Proteção contra Calor e Chuva · Visual Iluminado',
        sceneType: 'cobertura',
      },
      {
        id: 'cob-2',
        title: 'Cobertura de Vidro Retrátil Manual e Telescópica',
        subtitle: 'Espaço Gourmet',
        specs: 'Deslizamento Manual · Ventilação Sob Medida',
        sceneType: 'cobertura',
      },
      {
        id: 'cob-3',
        title: 'Claraboia Zenital e Cobertura de Corredor',
        subtitle: 'Proteção e Claridade',
        specs: 'Estrutura em Alumínio · Calha Integrada',
        sceneType: 'cobertura',
      },
    ],
    faqs: [
      {
        question: 'A cobertura de vidro deixa o ambiente muito quente em Umuarama?',
        answer:
          'Quando usamos o Vidro Laminado de Controle Solar (refletivo ou neutro), ele barra grande parte do calor solar e 99% dos raios UV, deixando o espaço embaixo agradável e protegido.',
      },
      {
        question: 'Já tenho o pergolado de madeira ou ferro pronto. Vocês instalam só o vidro?',
        answer:
          'Sim! Fazemos a medição sobre o seu pergolado existente e instalamos os vidros laminados com todos os perfis de fixação, vedação e rufos.',
      },
      {
        question: 'Qual vidro é usado para garantir segurança na cobertura?',
        answer:
          'Utilizamos sempre Vidro Laminado (duas chapas unidas por película de alta resistência), que garante total proteção mesmo em caso de chuvas de granizo.',
      },
    ],
    baseRatePerSqm: 760,
    sceneType: 'cobertura',
  },
  {
    slug: 'divisorias-de-vidro',
    indexNumber: '10',
    shortName: 'Divisórias de Vidro',
    h1Title: 'Divisórias de Vidro em Umuarama | Vidraçaria Liderança',
    seoTitle: 'Divisórias de Vidro em Umuarama | Piso-Teto, Acústica e Industrial',
    seoDescription:
      'Divisórias de vidro em Umuarama - PR: piso-teto, acústica, estilo industrial, minimalista, persiana interna e vidro polarizado.',
    heroSubtitle:
      'Organize escritórios, clínicas e ambientes residenciais com divisórias piso-teto, estilo industrial, acústicas ou com privacidade inteligente.',
    fullDescription: [
      'As Divisórias de Vidro dividem espaços com elegância mantendo a iluminação e a sensação de amplitude. Atendemos desde residências que desejam separar a cozinha da lavanderia até escritórios e clínicas em Umuarama.',
      'Oferecemos divisórias Piso-Teto minimalistas (Singola e Duplicatta Sottile), Divisórias Estilo Industrial com perfis pretos, Divisórias Acústicas para salas de reunião, persianas embutidas entre vidros e Vidro Polarizado Inteligente.',
    ],
    abntNormCode: 'Padrão VL · Divisórias & Design',
    abntNormSummary:
      'Perfis slim de alta precisão, isolamento acústico para salas de reunião e design industrial contemporâneo.',
    models: [
      '10.01 · Fixa Piso-Teto Contínua',
      '10.02 · Piso-Teto com Porta de Abrir (Giro 90 graus, com Visor Fixo Lateral ou Pivotante)',
      '10.03 · Piso-Teto com Vai-e-Vem 180 graus ou Portinhola de Recepção',
      '10.04 · Piso-Teto com Correr Convencional, Telescópica ou Roldana Aparente (Roll Door)',
      '10.05 · Móvel Recolhível em 90 graus sem Trilho no Piso (HSW — 3 a 15+ painéis)',
      '10.06 · Estilo Industrial / Quadriculada (Fixa, Correr ou Camarão)',
      '10.07 · Acústica, Controle de Privacidade e Cabines Sanitárias Coletivas',
    ],
    glassTypes: [
      'Vidro Temperado 8mm / 10mm',
      'Vidro Laminado Acústico (Mais Silêncio)',
      'Vidro Duplo com Persiana Embutida',
      'Vidro Polarizado Inteligente',
      'Vidro Jateado / Acidato / Canelado',
    ],
    thicknessOptions: ['8mm', '10mm (Piso-Teto)', '12mm', 'Vidro Duplo Acústico'],
    glassColors: ['Incolor', 'Extra Clear', 'Fumê', 'Bronze', 'Jateado / Fosco', 'Polarizado Inteligente'],
    finishLines: [
      'Preto Fosco Industrial / Slim',
      'Alumínio Anodizado',
      'Branco',
      'Amadeirado / Champanhe',
    ],
    applications: [
      'Separação elegante entre cozinha, sala de jantar e lavanderia',
      'Escritórios, consultórios médicos, clínicas e salas de reunião em Umuarama',
      'Ambientes integrados de home office',
      'Salas que exigem isolamento de som e privacidade',
    ],
    benefits: [
      {
        title: 'Design Industrial e Minimalista',
        description: 'Perfis finos em preto fosco que viraram tendência na arquitetura residencial e comercial.',
      },
      {
        title: 'Privacidade Sonora e Visual',
        description: 'Opções acústicas, com película jateada, persiana interna ou vidro que fica opaco no interruptor.',
      },
      {
        title: 'Instalação Rápida e Limpa',
        description: 'Montagem sobre o piso pronto sem sujeira de obra ou quebra-quebra.',
      },
    ],
    catalogItems: [
      {
        name: 'Divisória Estilo Industrial',
        description: 'Composição moderna com perfis pretos em quadros geométricos, perfeita para separar cozinha, lavanderia e sala.',
        applications: 'Casas, apartamentos, lofts e estúdios',
        tag: 'Tendência',
      },
      {
        name: 'Divisória Piso-Teto & Minimalista (Singola Sottile)',
        description: 'Painéis contínuos do piso ao forro com perfis super discretos para escritórios modernos e iluminados.',
        applications: 'Escritórios, clínicas e recepções',
      },
      {
        name: 'Divisória Acústica & Duplicatta Sottile (Com Persiana)',
        description: 'Excelente bloqueio de som para reuniões confidenciais, com opção de persiana embutida entre dois vidros.',
        applications: 'Salas de diretoria, consultórios e advocacia',
        tag: 'Acústica',
      },
      {
        name: 'Divisória Polarizada Inteligente (Vitreo Lateo)',
        description: 'Alterna de transparente para fosco instantaneamente ao acionar o interruptor na parede.',
        applications: 'Salas de reunião e clínicas de alto padrão',
      },
    ],
    gallery: [
      {
        id: 'div-1',
        title: 'Divisória Estilo Industrial entre Cozinha e Lavanderia',
        subtitle: 'Residência — Umuarama',
        specs: 'Perfis Pretos Slim · Porta de Correr Integrada',
        sceneType: 'divisorias',
      },
      {
        id: 'div-2',
        title: 'Divisória Acústica Piso-Teto para Escritório',
        subtitle: 'Ambiente Corporativo — Umuarama',
        specs: 'Isolamento de Ruído · Visual Contemporâneo',
        sceneType: 'divisorias',
      },
      {
        id: 'div-3',
        title: 'Sala de Reunião com Vidro Inteligente Polarizado',
        subtitle: 'Privacidade Sob Comando',
        specs: 'Transparente ou Fosco ao Toque de um Botão',
        sceneType: 'divisorias',
      },
    ],
    faqs: [
      {
        question: 'Posso instalar a divisória entre a cozinha e a lavanderia com porta de correr?',
        answer:
          'Sim! Fazemos a divisória com uma parte fixa e uma porta de correr (tanto no modelo liso/jateado quanto no Estilo Industrial preto), aproveitando muito bem o espaço.',
      },
      {
        question: 'A divisória de vidro segura o barulho em salas de reunião?',
        answer:
          'Sim. Para escritórios e consultórios, utilizamos o sistema com vidro acústico e vedação completa nos perfis, garantindo privacidade nas conversas.',
      },
      {
        question: 'Precisa quebrar o porcelanato para instalar a divisória?',
        answer:
          'Não! Nossos perfis são fixados de forma limpa sobre o piso acabado.',
      },
    ],
    baseRatePerSqm: 580,
    sceneType: 'divisorias',
  },
  {
    slug: 'fachadas-de-vidro',
    indexNumber: '11',
    shortName: 'Fachadas de Vidro',
    h1Title: 'Fachadas de Vidro em Umuarama | Vidraçaria Liderança',
    seoTitle: 'Fachadas de Vidro em Umuarama e Porto Camargo | Pele de Vidro, Spider e ACM',
    seoDescription:
      'Fachadas de vidro comerciais, residenciais e casas de veraneio em Umuarama, Porto Camargo (Icaraíma - PR / Rio Paraná) e região: Pele de Vidro, controle solar (NBR 16023), Spider Glass e ACM.',
    heroSubtitle:
      'Venda, montagem e instalação sob medida de fachadas em Pele de Vidro, controle solar (ABNT NBR 16023 / NBR 7199:2025) e ACM em Umuarama e Porto Camargo — soluções especiais exigem projeto e ART/RRT próprios da obra.',
    fullDescription: [
      'A Vidraçaria Liderança atua exclusivamente na venda, montagem e instalação sob medida de Fachadas de Vidro e Alumínio em Umuarama, Porto Camargo (distrito de Icaraíma — PR, Rio Paraná) e região, executando conforme projeto executivo e responsável técnico próprio (ART/RRT) contratado pela obra.',
      'Trabalhamos com Pele de Vidro (Glazing), Spider Glass, painéis panorâmicos para casas de veraneio e obras comerciais, revestimento em ACM e vidros de controle solar (ABNT NBR 16023 / NBR 7199:2025). Soluções com colagem estrutural e fachadas especiais exigem projeto e cálculo estrutural próprios (ART/RRT).',
    ],
    abntNormCode: 'ABNT NBR 7199:2025 · Fachadas',
    abntNormSummary:
      'Instalação sob medida de Pele de Vidro e fachadas com controle solar (NBR 16023 / NBR 7199:2025), exigindo projeto executivo e ART/RRT próprios da obra.',
    models: [
      '11.01 · Pele de Vidro Sistema Stick e Sistema Unitizado',
      '11.02 · Structural Glazing (SSG) e Fachada Grid',
      '11.03 · Spider Glass e Vidro Estrutural Portante',
      '11.04 · Fachada Inclinada (acima de 15 graus) e Fachada Ventilada',
      '11.05 · Aberturas Integradas (Maxim-ar Oculta) e Brises Fixos ou Móveis',
    ],
    glassTypes: [
      'Vidro Laminado de Controle Solar (Refletivo / Espelhado / Neutro)',
      'Vidro Laminado Low-E (Conforto Térmico)',
      'Vidro Laminado Temperado (Spider Glass)',
      'Vidro Duplo Insulado',
    ],
    thicknessOptions: ['8mm Laminado', '10mm Laminado', '12mm Laminado', 'Duplo Insulado'],
    glassColors: [
      'Refletivo Prata / Champanhe / Esmeralda',
      'Neutro Azulado / Cinza Controle Solar',
      'Fumê / Bronze / Verde',
      'Incolor / Extra Clear',
    ],
    finishLines: [
      'Pele de Vidro Colagem Estrutural',
      'Perfis Pretos / Bronze / Anodizados',
      'Ferragens Spider em Aço Inox',
      'Integração com ACM e Brises Amadeirados',
    ],
    applications: [
      'Prédios comerciais, clínicas, lojas e escritórios em Umuarama',
      'Fachadas residenciais de pé-direito duplo em condomínios',
      'Modernização (retrofit) de fachadas comerciais com Pele de Vidro e ACM',
      'Entradas monumentais com iluminação natural',
    ],
    benefits: [
      {
        title: 'Impacto Visual e Valorização do Imóvel',
        description: 'Acabamento contínuo e moderno que destaca sua marca ou residência na paisagem urbana.',
      },
      {
        title: 'Bloqueio de Calor e Economia de Energia',
        description: 'Vidros de controle solar que mantêm o interior iluminado e reduzem o gasto com ar-condicionado.',
      },
      {
        title: 'Solução Completa: Vidro + ACM + Brise',
        description: 'Executamos toda a composição da fachada em um só lugar, garantindo alinhamento perfeito.',
      },
    ],
    catalogItems: [
      {
        name: 'Pele de Vidro (Glazing / Stick)',
        description: 'Sistema em que os perfis de alumínio ficam ocultos pelo lado de fora, criando um painel de vidro contínuo e elegante.',
        applications: 'Edifícios comerciais, clínicas e sedes corporativas',
        tag: 'Pele de Vidro',
      },
      {
        name: 'Fachada Residencial de Alto Padrão',
        description: 'Grandes painéis fixos e basculantes para salas de pé-direito duplo, valorizando a entrada de luz natural.',
        applications: 'Casas em condomínio e sobrados modernos',
        tag: 'Residencial',
      },
      {
        name: 'Fachada Spider Glass',
        description: 'Fixação pontual por conectores de aço inox, ideal para acessos de máxima transparência.',
        applications: 'Lojas conceito, concessionárias e recepções',
      },
      {
        name: 'Fachadas em ACM & Brises de Alumínio',
        description: 'Painéis de alumínio composto e lâminas de brise (preto, corten ou amadeirado) para compor com o vidro.',
        applications: 'Comércios, clínicas e residências em Umuarama',
      },
    ],
    gallery: [
      {
        id: 'fac-1',
        title: 'Fachada Comercial em Pele de Vidro e ACM',
        subtitle: 'Empreendimento em Umuarama',
        specs: 'Vidro Laminado de Controle Solar · Visual Contínuo',
        sceneType: 'fachadas',
      },
      {
        id: 'fac-2',
        title: 'Fachada Residencial de Pé-Direito Duplo com Brise',
        subtitle: 'Condomínio Fechado — Umuarama',
        specs: 'Perfis Pretos · Brise Amadeirado · Iluminação Natural',
        sceneType: 'fachadas',
      },
      {
        id: 'fac-3',
        title: 'Acesso Principal em Sistema Spider Glass',
        subtitle: 'Arquitetura Contemporânea',
        specs: 'Conectores em Aço Inox · Alta Transparência',
        sceneType: 'fachadas',
      },
    ],
    faqs: [
      {
        question: 'Como funciona a fachada Pele de Vidro para dar privacidade durante o dia?',
        answer:
          'Utilizamos vidros laminados refletivos ou neutros de controle solar: durante o dia, quem está fora vê um efeito espelhado elegante, enquanto quem está dentro enxerga a rua normalmente com conforto térmico.',
      },
      {
        question: 'Vocês fazem a reforma de fachadas comerciais antigas em Umuarama?',
        answer:
          'Sim! Fazemos a modernização completa combinando Pele de Vidro, esquadrias novas, revestimento em ACM e brises de alumínio.',
      },
      {
        question: 'A fachada de vidro residencial deixa a sala muito quente?',
        answer:
          'Não quando especificamos o vidro laminado com proteção solar ou Low-E, que bloqueia o calor do sol e protege sofás, cortinas e pisos contra o desbotamento.',
      },
    ],
    baseRatePerSqm: 960,
    sceneType: 'fachadas',
  },
  {
    slug: 'vitrines-comerciais',
    indexNumber: '12',
    shortName: 'Vitrines Comerciais',
    h1Title: 'Vitrines Comerciais de Vidro em Umuarama | Vidraçaria Liderança',
    seoTitle: 'Vitrines de Vidro para Lojas em Umuarama | Extra Clear e Segurança',
    seoDescription:
      'Vitrines comerciais de vidro em Umuarama - PR para lojas, galerias e shoppings: vidro temperado, extra clear e laminado de segurança.',
    heroSubtitle:
      'Destaque os produtos da sua loja em Umuarama com vitrines de alta transparência Extra Clear, portas integradas e vidros laminados de segurança.',
    fullDescription: [
      'A vitrine é o principal convite para o cliente entrar na sua loja. A Vidraçaria Liderança projeta e instala Vitrines Comerciais sob medida para lojas de rua, galerias, concessionárias e shoppings em Umuarama.',
      'Trabalhamos com painéis amplos sem montantes verticais (junta seca), Vidro Extra Clear que preserva a cor real dos seus produtos e Vidro Laminado de Segurança para proteção patrimonial da loja.',
    ],
    abntNormCode: 'Padrão VL · Comércio & Showrooms',
    abntNormSummary:
      'Máxima visibilidade para exposição de produtos com vidros de segurança e acabamento comercial impecável.',
    models: [
      '12.01 · Vitrine Fixa Panorâmica Térrea ou de Galeria',
      '12.02 · Vitrine com Porta Integrada (Giro 90 graus, com Fixo Lateral, Pivotante ou Vai-e-Vem 180 graus)',
      '12.03 · Vitrine com Correr Convencional, Telescópica ou Roldana Aparente (Roll Door)',
      '12.04 · Vitrine Totalmente Recolhível em 90 graus (HSW — 4 a 15+ painéis)',
      '12.05 · Vitrine Articulada / Camarão para Frentes de Lojas e Cafés',
      '12.06 · Guichês, Passa-Volumes, Balcões Envidraçados e Portinholas',
    ],
    glassTypes: [
      'Vidro Laminado de Segurança (Anti-Vandalismo)',
      'Vidro Extra Clear (Fidelidade Total às Cores)',
      'Vidro Temperado 10mm / 12mm',
      'Vidro Multilaminado de Alta Proteção',
    ],
    thicknessOptions: ['8mm', '10mm (Padrão Comercial)', '12mm (Grandes Alturas)', 'Multilaminado'],
    glassColors: ['Extra Clear (Super Transparente)', 'Incolor Tradicional', 'Fumê / Bronze (Detalhes)'],
    finishLines: [
      'Perfil Discreto Piso-Teto com Junta Seca',
      'Preto Fosco Comercial',
      'Aço Inox Polido / Escovado',
      'Com Porta Pivotante, Giro ou Vai-e-Vem Integrada',
    ],
    applications: [
      'Lojas de roupas, calçados, óticas e joalherias em Umuarama',
      'Salas comerciais em galerias e shopping centers',
      'Concessionárias de veículos e showrooms de móveis',
      'Cafeterias, docerias, farmácias e clínicas estéticas',
    ],
    benefits: [
      {
        title: 'Visão Limpa Sem Perfis no Meio (Junta Seca)',
        description: 'União discreta entre os vidros para que nada atrapalhe a visualização dos manequins e produtos.',
      },
      {
        title: 'Opção Extra Clear para Cores Reais',
        description: 'Sem o reflexo esverdeado comum, valorizando roupas brancas, joias e decoração.',
      },
      {
        title: 'Mais Segurança para Lojas de Rua',
        description: 'Opções em vidro laminado resistente a impactos para proteger seu estoque.',
      },
    ],
    catalogItems: [
      {
        name: 'Vitrine Comercial com Junta Seca',
        description: 'Grandes painéis de vidro unidos com acabamento limpo e portas integradas para destacar o interior da loja.',
        applications: 'Lojas de rua, galerias e showrooms',
        tag: 'Comercial',
      },
      {
        name: 'Vitrine em Vidro Laminado de Segurança',
        description: 'Maior resistência contra impactos externos, ideal para estabelecimentos voltados diretamente para a calçada.',
        applications: 'Óticas, lojas de eletrônicos, moda e calçados',
        tag: 'Mais Proteção',
      },
      {
        name: 'Vitrine em Vidro Extra Clear',
        description: 'Transparência superior para lojas exigentes que buscam destaque na iluminação e nas cores.',
        applications: 'Boutiques, joalherias e lojas de móveis',
      },
    ],
    gallery: [
      {
        id: 'vit-1',
        title: 'Vitrine Comercial com Vidro Extra Clear',
        subtitle: 'Comércio em Umuarama',
        specs: 'Visibilidade Cristalina · Junta Seca Sem Colunas',
        sceneType: 'vitrines',
      },
      {
        id: 'vit-2',
        title: 'Vitrine de Segurança para Showroom e Loja de Rua',
        subtitle: 'Proteção e Elegância',
        specs: 'Vidro Laminado 10mm/12mm · Porta Integrada',
        sceneType: 'vitrines',
      },
      {
        id: 'vit-3',
        title: 'Fachada e Vitrine para Galeria e Shopping',
        subtitle: 'Acabamento Preto Slim',
        specs: 'Projeto Sob Medida · Instalação Ágil',
        sceneType: 'vitrines',
      },
    ],
    faqs: [
      {
        question: 'Qual vidro vocês recomendam para vitrine de loja de rua em Umuarama?',
        answer:
          'Recomendamos o Vidro Laminado de Segurança (10mm ou 12mm), pois em caso de impacto ele mantém o painel firme no lugar, oferecendo muito mais proteção para a loja.',
      },
      {
        question: 'É possível fazer uma vitrine grande sem perfis de alumínio dividindo os vidros?',
        answer:
          'Sim! Utilizamos a técnica de junta seca com silicone especial transparente, mantendo os perfis apenas no piso e no teto para uma visão contínua.',
      },
      {
        question: 'Vocês combinam o horário de instalação para não atrapalhar o atendimento da loja?',
        answer:
          'Com certeza. Agendamos a montagem nos horários mais convenientes para que sua loja funcione com tranquilidade.',
      },
    ],
    baseRatePerSqm: 620,
    sceneType: 'vitrines',
  },
  {
    slug: 'manutencao-de-vidros',
    indexNumber: '13',
    shortName: 'Manutenção de Vidros e Ferragens',
    h1Title: 'Manutenção de Vidros e Ferragens em Umuarama | Vidraçaria Liderança',
    seoTitle: 'Manutenção de Vidros, Box, Sacadas e Portas em Umuarama - PR',
    seoDescription:
      'Manutenção de vidros, box de banheiro, portas de vidro, molas de piso, troca de roldanas, fechaduras e vedação de sacadas em Umuarama - PR.',
    heroSubtitle:
      'Sua porta, janela, sacada ou box está pesado ou enroscando? Fazemos troca de roldanas, molas de piso, fechaduras e vedação em Umuarama.',
    fullDescription: [
      'Com o uso diário, é natural que roldanas, molas de piso, fechaduras e escovas de vedação precisem de regulagem ou substituição. A Vidraçaria Liderança conta com equipe própria em Umuarama para deixar seus vidros e esquadrias funcionando como novos.',
      'Atendemos manutenção de Box de Banheiro, portas comerciais e residenciais, fechamentos de sacada, janelas e renovação de vedação em coberturas de vidro.',
    ],
    abntNormCode: 'Padrão VL · Assistência Técnica',
    abntNormSummary:
      'Troca de roldanas, regulagem de molas de piso, alinhamento de folhas e vedação contra infiltração.',
    models: [
      '13.01 · Manutenção de Sistemas de Correr, Telescópicos e Roldana Aparente',
      '13.02 · Manutenção de Cortinas de Sacada (Europeia e Roldanas)',
      '13.03 · Manutenção de Portas de Giro, Pivotantes e Vai-e-Vem',
      '13.04 · Manutenção de Janelas Projetantes, Basculantes, Coberturas e Troca de Vidro',
    ],
    glassTypes: [
      'Manutenção nas Ferragens / Vedação (Sem Troca de Vidro)',
      'Manutenção + Substituição de Folha de Vidro',
    ],
    thicknessOptions: ['Vidro 8mm', 'Vidro 10mm', 'Vidro 12mm / Esquadria de Alumínio'],
    glassColors: ['Manter Vidro Atual', 'Incolor (Se houver reposição)', 'Fumê / Verde / Bronze'],
    finishLines: [
      'Kit Roldanas Blindadas de Alta Durabilidade',
      'Mola Hidráulica de Piso Nova',
      'Kit Vedação (Escovas + Silicone Neutro)',
      'Ferragens Pretas / Cromadas / Brancas',
    ],
    applications: [
      'Boxes de banheiro enroscando no trilho ou difíceis de correr',
      'Portas de vidro comerciais batendo forte ou raspando no chão',
      'Sacadas envidraçadas precisando de revisão de roldanas e escovas',
      'Coberturas de vidro e janelas com infiltração de água da chuva',
    ],
    benefits: [
      {
        title: 'Mais Segurança no Dia a Dia',
        description: 'Trocar roldanas gastas e alinhar portas evita que o vidro raspe no chão e previne acidentes.',
      },
      {
        title: 'Peças de Primeira Linha',
        description: 'Utilizamos roldanas com rolamento blindado, molas hidráulicas reforçadas e vedantes neutros.',
      },
      {
        title: 'Atendimento Mesmo em Obras de Outras Empresas',
        description: 'Consertamos e revisamos boxes, portas e sacadas em Umuarama mesmo que não tenham sido instalados por nós.',
      },
    ],
    catalogItems: [
      {
        name: 'Revisão de Box e Troca de Roldanas',
        description: 'Substituição de roldanas gastas, batedores e guias inferiores para que o box volte a correr macio e seguro.',
        applications: 'Boxes de banheiro e portas de correr',
        tag: 'Mais Solicitado',
      },
      {
        name: 'Troca e Regulagem de Mola de Piso',
        description: 'Solução para portas pivotantes que estão fechando rápido demais, vazando óleo ou desalinhadas.',
        applications: 'Lojas, clínicas, condomínios e residências',
      },
      {
        name: 'Revisão de Envidraçamento de Sacadas',
        description: 'Alinhamento das folhas de vidro, substituição de roldanas e troca das vedações contra vento e chuva.',
        applications: 'Sacadas de apartamentos em Umuarama',
      },
      {
        name: 'Vedação de Coberturas e Janelas',
        description: 'Remoção de silicone antigo ressecado e aplicação de nova vedação profissional contra goteiras.',
        applications: 'Pergolados, coberturas de vidro e esquadrias',
      },
    ],
    gallery: [
      {
        id: 'man-1',
        title: 'Troca de Roldanas e Alinhamento de Box e Portas',
        subtitle: 'Manutenção em Umuarama',
        specs: 'Deslize Leve Renovado · Peças Blindadas',
        sceneType: 'manutencao',
      },
      {
        id: 'man-2',
        title: 'Substituição de Mola Hidráulica de Piso',
        subtitle: 'Portas Comerciais e Condomínios',
        specs: 'Fechamento Suave e Silencioso',
        sceneType: 'manutencao',
      },
      {
        id: 'man-3',
        title: 'Revisão Completa de Cortina de Vidro em Sacada',
        subtitle: 'Conforto e Segurança',
        specs: 'Regulagem de Folhas e Nova Vedação',
        sceneType: 'manutencao',
      },
    ],
    faqs: [
      {
        question: 'Meu box ou porta de vidro está pesado para abrir. Vale a pena fazer manutenção?',
        answer:
          'Com certeza! Na maioria das vezes a estrutura e o vidro estão ótimos, sendo necessário apenas trocar as roldanas e fazer o alinhamento técnico para voltar a correr leve como novo.',
      },
      {
        question: 'Vocês atendem manutenção de serviços feitos por outra vidraçaria?',
        answer:
          'Sim! Nossa equipe atende toda Umuarama para manutenção de boxes, portas, janelas e sacadas independentemente de quem fez a instalação original.',
      },
      {
        question: 'A porta da minha loja está batendo forte ao fechar. O que pode ser?',
        answer:
          'Isso indica que a mola hidráulica de piso perdeu pressão ou regulagem. Fazemos a avaliação no local para regular ou substituir a mola.',
      },
    ],
    baseRatePerSqm: 240,
    sceneType: 'manutencao',
  },
  {
    slug: 'muro-de-vidro',
    indexNumber: '14',
    shortName: 'Muro de Vidro',
    h1Title: 'Muro de Vidro Sob Medida em Umuarama | Vidraçaria Liderança',
    seoTitle: 'Muro de Vidro em Umuarama e Porto Camargo | Segurança e Vista Panorâmica',
    seoDescription:
      'Muro de vidro temperado e laminado Classe 1 sob medida em Umuarama, Porto Camargo (Icaraíma - PR / Rio Paraná) e região para residências, jardins e casas de veraneio.',
    heroSubtitle:
      'Muro de vidro de segurança sob medida para residências e áreas panorâmicas em Umuarama e Porto Camargo (temperado ou laminado Classe 1 obrigatório em desnível > 1,0 m, ABNT NBR 7199:2025).',
    fullDescription: [
      'O Muro de Vidro substitui paredes fechadas por painéis em vidro de segurança — temperado ou laminado Classe 1 obrigatório sempre que houver desnível maior que 1,0 m entre pisos, conforme ABNT NBR 7199:2025 — preservando a vista de fachadas, jardins e casas de veraneio em Umuarama, Porto Camargo (distrito de Icaraíma — PR, Rio Paraná) e região.',
      'Na Vidraçaria Liderança, realizamos a venda, montagem e instalação sob medida considerando a altura da mureta, incidência de vento, opções com controle solar (ABNT NBR 16023) e portões integrados, com mureta e baldrame estruturados sob responsabilidade técnica da obra.',
    ],
    abntNormCode: 'ABNT NBR 7199:2025 · Muro de Vidro',
    abntNormSummary:
      'Vidro de segurança temperado ou laminado Classe 1 obrigatório em desníveis acima de 1,0 m (ABNT NBR 7199:2025).',
    models: [
      '14.01 · Muro Fixo com Perfil U Embutido no Baldrame / Mureta',
      '14.02 · Muro Fixo com Botões / Spigots de Aço Inox',
      '14.03 · Muro Fixo com Montantes / Pilares Verticais',
      '14.04 · Portão Social Integrado (Giro 90 graus, Pivotante ou Portinhola Baixa)',
      '14.05 · Portão Veicular Integrado em Vidro (Correr, Basculante ou Articulado)',
    ],
    glassTypes: [
      'Vidro Temperado 10mm de Alta Resistência',
      'Vidro Laminado 10mm / 12mm (Segurança Máxima)',
      'Vidro Laminado Temperado',
      'Vidro Refletivo / Fumê (Privacidade Diurna)',
    ],
    thicknessOptions: ['10mm Temperado', '10mm Laminado', '12mm Laminado Estrutural'],
    glassColors: ['Incolor', 'Fumê', 'Verde', 'Bronze', 'Refletivo Prata / Fumê'],
    finishLines: [
      'Colunas Estruturais em Alumínio Preto Fosco',
      'Colunas em Alumínio Branco / Bronze / Amadeirado',
      'Perfil U Embutido na Mureta de Concreto',
      'Torres / Botões Maciços em Aço Inox 304',
    ],
    applications: [
      'Frentes de residências contemporâneas em bairros e condomínios de Umuarama',
      'Lotes de esquina que desejam valorizar o jardim frontal e a iluminação natural',
      'Divisas internas entre área social, piscina e jardim com portões integrados',
      'Fachadas comerciais e clínicas com recuo ajardinado',
    ],
    benefits: [
      {
        title: 'Valorização Imediata da Fachada e do Jardim',
        description: 'Elimina o aspecto pesado de muros fechados, destacando o paisagismo e a arquitetura da casa.',
      },
      {
        title: 'Segurança Estrutural e Opções de Privacidade',
        description: 'Disponível em vidro incolor cristalino ou fumê/refletivo que restringe a visão de quem passa na calçada durante o dia.',
      },
      {
        title: 'Portões Sociais e Veiculares no Mesmo Alinhamento',
        description: 'Integramos portões sociais de giro/pivotante e portões veiculares em vidro mantendo a harmonia visual da frente.',
      },
    ],
    catalogItems: [
      {
        name: '14.01 · Muro Fixo com Perfil U Embutido no Baldrame / Mureta',
        description: 'Visual minimalista com os painéis encaixados diretamente no perfil estrutural sobre a mureta ou baldrame de concreto.',
        applications: 'Projetos contemporâneos limpos',
        tag: 'Minimalista',
      },
      {
        name: '14.02 · Muro Fixo com Botões / Spigots de Aço Inox',
        description: 'Fixação em aço inox 304 que deixa vão inferior para escoamento de água e fácil limpeza da mureta.',
        applications: 'Jardins elevados e áreas externas',
      },
      {
        name: '14.03 · Muro Fixo com Montantes / Pilares Verticais',
        description: 'Montantes verticais em alumínio chumbados na mureta, oferecendo máxima firmeza contra ventos fortes.',
        applications: 'Frentes residenciais amplas e lotes de esquina',
        tag: 'Mais Pedido',
      },
      {
        name: '14.04 e 14.05 · Portão Social e Portão Veicular Integrados em Vidro',
        description: 'Acesso social (giro 90° ou pivotante) e portão veicular (correr, basculante ou articulado) com estrutura reforçada.',
        applications: 'Entradas residenciais completas com alinhamento único',
      },
    ],
    gallery: [
      {
        id: 'mur-1',
        title: 'Muro de Vidro Frontal com Colunas Pretas',
        subtitle: 'Referência Residencial — Umuarama',
        specs: 'Vidro 10mm · Colunas Alumínio Preto · Vista para o Jardim',
        sceneType: 'muro-de-vidro',
      },
    ],
    faqs: [
      {
        question: 'O muro de vidro é seguro para a frente da casa?',
        answer:
          'Sim! Utilizamos vidro temperado 10mm ou laminado de segurança (que mantém os fragmentos presos à película interna mesmo sob impacto), fixados em colunas estruturais chumbadas na mureta.',
      },
      {
        question: 'Qual cor de vidro dá mais privacidade para quem passa na rua?',
        answer:
          'Os vidros Fumê e Refletivo (espelhado) oferecem ótima privacidade durante o dia sem perder a sofisticação, enquanto o Incolor valoriza ao máximo o jardim e a fachada.',
      },
      {
        question: 'A mureta de alvenaria precisa ter alguma altura mínima?',
        answer:
          'Geralmente trabalhamos com muretas entre 40cm e 80cm de altura em concreto/alvenaria firme para ancoragem segura das colunas ou perfil U, e Diego ou Jonathan avaliam o nível exato na medição técnica no local.',
      },
    ],
    baseRatePerSqm: 640,
    sceneType: 'muro-de-vidro',
  },
  {
    slug: 'revestimento-acm',
    indexNumber: '15',
    shortName: 'Revestimento em ACM',
    h1Title: 'Revestimento em ACM em Umuarama | Vidraçaria Liderança',
    seoTitle: 'Fachadas e Revestimento em ACM em Umuarama | Vidraçaria Liderança',
    seoDescription:
      'Revestimento em ACM sob medida em Umuarama e região: fachadas bandeja/cassete, VHB, encamisamento de platibandas, fachada ventilada FR, portas sociais, janelas e portões em ACM.',
    heroSubtitle:
      'Revestimento arquitetônico em Alumínio Composto (ACM) com modulação precisa em bandeja ou VHB, pintura PVDF resistente ao sol do Paraná e integração com portas, janelas e vitrines.',
    fullDescription: [
      'O Revestimento em ACM (Alumínio Composto) da Vidraçaria Liderança em Umuarama e região AMERIOS entrega fachadas comerciais e residenciais, platibandas, marquises, pilares, portas sociais e portões com planicidade impecável e acabamento contemporâneo.',
      'Cada painel é usinado sob medida em formato de bandeja ou fixação VHB sobre subestrutura de alumínio dimensionada para resistir ao sol intenso e aos ventos do Noroeste do Paraná, com juntas alinhadas e vedação estrutural em silicone neutro.',
    ],
    abntNormCode: 'Padrão VL · Fachadas em ACM',
    abntNormSummary:
      'Painéis em alumínio composto 3mm/4mm com pintura PVDF/Poliéster, núcleos FR quando aplicável, subestrutura anticorrosiva e modulação precisa.',
    models: [
      '15.01 · Fachada em ACM Sistema Bandeja / Cassete Parafusada',
      '15.02 · Revestimento em ACM com Fixação por Fita Estrutural VHB',
      '15.03 · Encamisamento de Platibandas, Marquises, Testeiras e Pilares',
      '15.04 · Fachada Ventilada em ACM e Núcleos Retardantes ao Fogo (FR / Minerais)',
      '15.05 · Porta Social em ACM (Pivotante ou Giro 90–180 graus)',
      '15.06 · Janela com Acabamento / Emolduramento em ACM',
      '15.07 · Portão Veicular e Social em ACM (Correr ou Basculante)',
    ],
    glassTypes: [
      'ACM 3mm (Poliéster — Comércio e Interiores)',
      'ACM 4mm PVDF (Alta Resistência Externa ao Sol/UV)',
      'ACM com Núcleo Retardante ao Fogo (FR / Mineral)',
      'Composição ACM + Vidro Laminado de Controle Solar',
    ],
    thicknessOptions: ['ACM 3mm (Padrão Comercial)', 'ACM 4mm PVDF (Grandes Fachadas)'],
    glassColors: ['Preto Fosco', 'Grafite / Chumbo', 'Champanhe Escovado', 'Prata Metálico', 'Amadeirado / Corten', 'Branco'],
    finishLines: [
      'Sistema Bandeja Usinada com Junta Seca + Silicone Neutro',
      'Fixação com Fita Estrutural VHB',
      'Subestrutura em Alumínio Estrutural 40x40mm',
      'Integração com Brises de Alumínio, Portas e Vitrines',
    ],
    applications: [
      'Lojas de rua térreas, salas comerciais de até 2 pavimentos, clínicas e escritórios em Umuarama',
      'Retrofit rápido de fachadas antigas sem quebra-quebra pesado de alvenaria',
      'Platibandas, marquises, testeiras, pilares e fachadas ventiladas',
      'Portas sociais pivotantes/giro, janelas emolduradas e portões veiculares em ACM',
    ],
    benefits: [
      {
        title: 'Transformação Visual Rápida e Limpa',
        description: 'Reveste alvenaria antiga ou estrutura metálica com montagem seca, renovando a apresentação do imóvel ou empresa.',
      },
      {
        title: 'Resistência ao Sol Forte do Noroeste do PR',
        description: 'Chapas com pintura PVDF mantêm a estabilidade de cor, não enferrujam e exigem apenas limpeza periódica simples.',
      },
      {
        title: 'Integração Completa ACM + Vidro em Uma Única Equipe',
        description: 'Diego e Jonathan coordenam a medição conjunta do ACM, das vitrines e das esquadrias, eliminando desalinhamentos entre fornecedores.',
      },
    ],
    catalogItems: [
      {
        name: '15.01 e 15.02 · Fachada Bandeja / Cassete Parafusada e Fixação Estrutural VHB',
        description: 'Painéis usinados com vincos e juntas precisas de 10mm a 15mm ou fixação VHB, garantindo planicidade sem ondulações.',
        applications: 'Lojas térreas, clínicas, escritórios e galerias',
        tag: 'Sistema Fachada',
      },
      {
        name: '15.03 e 15.04 · Encamisamento de Platibandas/Marquises e Fachada Ventilada FR',
        description: 'Revestimento geométrico de platibandas, marquises e pilares, além de fachadas ventiladas com núcleos retardantes ao fogo (FR).',
        applications: 'Comércios, condomínios e obras técnicas',
      },
      {
        name: '15.05 e 15.06 · Porta Social em ACM e Janela com Emolduramento em ACM',
        description: 'Portas sociais pivotantes ou de giro (90–180°) e acabamento externo/emolduramento limpo de janelas em ACM.',
        applications: 'Entradas residenciais e corporativas',
      },
      {
        name: '15.07 · Portão Veicular e Social em ACM (Correr ou Basculante)',
        description: 'Portões leves e estáveis revestidos em ACM com estrutura metálica dimensionada para abertura de correr ou basculante.',
        applications: 'Frentes residenciais e acessos de garagem',
      },
    ],
    gallery: [
      {
        id: 'acm-1',
        title: 'Fachada Comercial em ACM Grafite e Champanhe',
        subtitle: 'Referência Arquitetônica — Umuarama',
        specs: 'ACM 4mm PVDF · Junta Estrutural · Integração com Vidro',
        sceneType: 'revestimento-acm',
      },
    ],
    faqs: [
      {
        question: 'Qual a diferença entre ACM 3mm e ACM 4mm para fachadas em Umuarama?',
        answer:
          'O ACM 4mm com pintura PVDF possui chapa de alumínio mais espessa e revestimento de alta proteção contra raios UV, sendo o mais indicado para fachadas externas amplas expostas ao sol intenso do Noroeste do Paraná. O 3mm atende muito bem marquises protegidas, detalhes e ambientes internos.',
      },
      {
        question: 'Vocês fazem o revestimento em ACM junto com os vidros e portas da fachada?',
        answer:
          'Sim! Medimos e executamos tanto o revestimento em ACM quanto as vitrines, Pele de Vidro e portas em um projeto unificado, garantindo alinhamento preciso.',
      },
      {
        question: 'Preciso rebocar ou pintar a parede antiga antes de revestir com ACM?',
        answer:
          'Não precisa acabamento fino de pintura. Como o ACM é montado sobre uma subestrutura nivelada em alumínio, ele corrige pequenas irregularidades da alvenaria antiga de forma rápida e limpa.',
      },
    ],
    baseRatePerSqm: 580,
    sceneType: 'revestimento-acm',
  },
];

export const SERVICES_CATALOG: ServiceDefinition[] = RAW_SERVICES_CATALOG.map((service) => {
  const media = SPECIALTY_MEDIA_REGISTRY[service.slug];
  return {
    ...service,
    media: {
      imageUrl: media.imageUrl,
      heroImageUrl: media.heroImageUrl,
      alt: media.alt,
      provenanceLabel: media.provenanceLabel,
      illustrativeCaption: media.illustrativeCaption,
      regionalCaption: media.regionalCaption,
      fallbackToSvgSimulator: media.fallbackToSvgSimulator,
    },
  };
});

export function getServiceBySlug(slug: ServiceSlug | string): ServiceDefinition | undefined {
  return SERVICES_CATALOG.find((s) => s.slug === slug);
}
