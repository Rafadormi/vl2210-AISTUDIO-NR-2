export const COMPANY_INFO = {
  name: 'Vidraçaria Liderança',
  legalName: '31.766.824 Jonathan Haubricht da Silva',
  cnpj: '31.766.824/0001-09',
  email: 'vidracarialiderancajd@gmail.com',
  businessHours: 'Segunda a Sexta: 08:00 às 18:00',
  tagline: 'Transparência que Transforma.',
  foundedYear: 2018,
  regionServed: 'Atendimento em Umuarama, Porto Camargo (Icaraíma) e região',
  historyMetric: 'Atuando desde 2018',
  qualityStandard: 'Rigoroso Padrão VL de Qualidade e Segurança',
  whatsapp: {
    displayPhone: '(44) 98415-2049',
    number: '5544984152049',
    label: 'Atendimento e Orçamentos no WhatsApp',
  },
  address: {
    street: 'Av. Rio Grande do Norte, 5543',
    neighborhood: 'Zona V',
    city: 'Umuarama',
    state: 'PR',
    zipCode: '87504-060',
    full: 'Av. Rio Grande do Norte, 5543 - Zona V, Umuarama - PR, CEP 87504-060',
    googleMapsQuery: 'Av.+Rio+Grande+do+Norte,+5543+-+Zona+V,+Umuarama+-+PR,+87504-060',
  },
  contacts: {
    geral: {
      name: 'Central WhatsApp Liderança',
      displayPhone: '(44) 98415-2049',
      whatsappNumber: '5544984152049',
      role: 'Central de Orçamentos e Atendimento',
    },
    diego: {
      name: 'Diego',
      displayPhone: '(44) 98415-2049',
      whatsappNumber: '5544984152049',
      role: 'Consultor de Projetos',
    },
    jonathan: {
      name: 'Jonathan',
      displayPhone: '(44) 98456-4529',
      whatsappNumber: '5544984152049',
      role: 'Consultor Técnico',
    },
  },
  social: {
    instagramHandle: '@vidracarialideranca',
    instagramUrl: 'https://www.instagram.com/vidracarialideranca',
  },
  logoHorizontal: '/assets/aistudio/logo-lideranca_f409e4ad.png',
  illustrativeDisclaimer: 'Soluções personalizadas sob medida com avaliação técnica em Umuarama.',
};

export const OFFICIAL_TECHNICAL_NOTE_VL =
  '* Nota Técnica · Diretriz VL (ABNT NBR 7199:2025 · CDC Art. 39, VIII): Consulte a disponibilidade e as configurações compatíveis com seu ambiente. Medidas, ferragens, materiais e desempenho são definidos na avaliação do projeto, e todo e qualquer pedido só será efetivado após medição técnica in loco, com o local devidamente preparado, nivelado e estruturado. Nossas soluções seguem rigorosamente as normas técnicas vigentes da ABNT — incluindo a ABNT NBR 7199:2025 — e o disposto no art. 39, VIII do Código de Defesa do Consumidor. Garantia estritamente conforme a legislação vigente (CDC, art. 26). A Vidraçaria Liderança atua exclusivamente na venda, montagem e instalação sob medida, não se responsabilizando por projetos arquitetônicos, estruturais, alvenaria, impermeabilização ou engenharia, os quais devem contar com responsável técnico próprio (ART/RRT). Imagens meramente ilustrativas.';

export const CTA_MICRO_LEGEND_VL =
  '* Pré-orçamento estimativo · Efetivação somente após medição técnica in loco (ver diretrizes técnicas no rodapé).';

export const TECHNICAL_DIRECTIVE_VL = OFFICIAL_TECHNICAL_NOTE_VL;

export const ILLUSTRATIVE_IMAGES_NOTE =
  'As imagens representam modelos de referência para instalações sob medida. Tonalidades, perfis e ferragens variam conforme disponibilidade e especificação final do projeto.';

export const SPECIALTY_ABNT_NORMS: Partial<Record<string, string>> = {
  'box-para-banheiro': 'ABNT NBR 14207 · NBR 7199:2025',
  'vidro-temperado': 'ABNT NBR 7199:2025',
  'espelhos-sob-medida': 'ABNT NBR 15198',
  'fechamento-de-sacada': 'ABNT NBR 16259 · NBR 6123 · NBR 7199:2025',
  'guarda-corpo-de-vidro': 'ABNT NBR 14718 · NBR 7199:2025',
  'portas-de-vidro': 'ABNT NBR 7199:2025 · NBR 14698 · NBR 10821',
  'janelas-e-troca-de-vidro': 'ABNT NBR 10821 · NBR 7199:2025 · NBR 6123',
  'esquadrias-de-aluminio': 'ABNT NBR 10821 · NBR 6123 · NBR 7199:2025',
  'cobertura-de-vidro': 'ABNT NBR 7199:2025 · NBR 6123',
  'divisorias-de-vidro': 'ABNT NBR 7199:2025',
  'fachadas-de-vidro': 'ABNT NBR 7199:2025 · NBR 6123',
  'vitrines-comerciais': 'ABNT NBR 7199:2025',
  'manutencao-de-vidros': 'ABNT PR 1010 · NBR 7199:2025',
  'muro-de-vidro': 'ABNT NBR 7199:2025 · NBR 6123',
  'revestimento-acm': 'Normas ABNT e regulatórias aplicáveis',
};

export const SPECIALTY_EXTRA_FOOTNOTES: Partial<Record<string, string>> = {
  'vidro-temperado':
    'Vidro aramado não é classificado como vidro de segurança na ABNT NBR 7199:2025.',
  'espelhos-sob-medida':
    'A instalação de espelhos segue a ABNT NBR 15198, utilizando exclusivamente adesivos e silicones de cura neutra adequados para preservar a camada refletiva contra manchas e oxidação.',
  'fechamento-de-sacada':
    'Dimensionamento sujeito à carga de vento local e regras do condomínio, exigindo autorização prévia e laudo/ART ou RRT estrutural emitida por profissional responsável pelo imóvel.',
  'guarda-corpo-de-vidro':
    'Altura mínima de 1,10 m e uso obrigatório de vidro laminado de segurança Classe 1 em desníveis conforme ABNT NBR 14718 e ABNT NBR 7199:2025; a resistência estrutural da laje ou mureta de fixação deve contar com validação técnica (ART/RRT) própria da obra.',
  'portas-de-vidro':
    'Vidro de segurança obrigatório em portas e áreas adjacentes laterais até 600 mm da borda da porta (e abaixo de 1,10 m do piso em fachadas e janelas), conforme ABNT NBR 7199:2025 e ABNT NBR 14698.',
  'janelas-e-troca-de-vidro':
    'Janelas projetantes (maxim-ar e basculantes) em pavimentos elevados devem respeitar limitador de abertura de até 250 mm conforme critérios de segurança da ABNT NBR 10821.',
  'esquadrias-de-aluminio':
    'Corte e montagem própria sob medida em Umuarama com perfis industriais de até 12 metros (25 mm e 32–42 mm), atendendo ABNT NBR 10821, NBR 6123 e NBR 7199:2025.',
  'cobertura-de-vidro':
    'Vidro laminado de segurança Classe 1 obrigatório na face inferior de coberturas conforme ABNT NBR 7199:2025; a estrutura portante (pergolado, alvenaria ou metálica) requer dimensionamento e responsabilidade técnica (ART/RRT) próprios.',
  'divisorias-de-vidro':
    'Divisórias envidraçadas oferecem redução sonora variável conforme a espessura do vidro e vedações, não garantindo isolamento acústico total (100%).',
  'fachadas-de-vidro':
    'Soluções com colagem estrutural, pele de vidro ou fachadas especiais exigem projeto executivo, cálculo à ação do vento (ABNT NBR 6123) e responsável técnico próprio (ART/RRT) contratado pela obra.',
  'vitrines-comerciais':
    'Vidro de segurança obrigatório em portas e painéis posicionados abaixo de 600 mm do piso acabado conforme ABNT NBR 7199:2025.',
  'manutencao-de-vidros':
    'Recomenda-se manutenção preventiva periódica de roldanas, guias e molas (ABNT PR 1010); diagnósticos dependem de vistoria presencial das ferragens e da estrutura existente.',
  'muro-de-vidro':
    'Utiliza vidro de segurança (temperado ou laminado Classe 1 obrigatório quando houver desnível maior que 1,0 m entre pisos, conforme ABNT NBR 7199:2025). Baldrame, mureta e pilares devem estar devidamente estruturados pelo cliente ou responsável técnico da obra.',
  'revestimento-acm':
    'Projeto estrutural e sistema de fixação de fachada exigem responsável técnico próprio (ART/RRT), observando núcleos FR quando exigido.',
};
