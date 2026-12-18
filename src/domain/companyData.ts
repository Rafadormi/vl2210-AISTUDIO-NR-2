export const COMPANY_INFO = {
  name: 'Vidraçaria Liderança',
  tagline: 'Transparência que Transforma.',
  foundedYear: 2018,
  regionServed: 'Atendimento em Umuarama e região',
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
    full: 'Av. Rio Grande do Norte, 5543 - Zona V, Umuarama - PR, 87504-060',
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
  catalogCsvPath: '/assets/aistudio/Cat_logo_Completo_de_Servi_os_e_Produtos_de_Vidro_e_Alum_nio_-_Table_1_6e5e088f.csv',
  illustrativeDisclaimer: 'Projetos personalizados sob medida com avaliação técnica em Umuarama.',
};

export const TECHNICAL_DIRECTIVE_VL =
  'Medidas, ferragens e materiais são definidos na avaliação técnica. Todo pedido só é efetivado após medição in loco. Instalações em conformidade com as normas ABNT NBR 7199 e NBR 14207. A Vidraçaria Liderança atua exclusivamente na venda e instalação sob medida, não se responsabilizando por projetos estruturais ou de engenharia, que devem contar com responsável técnico (ART/RRT) próprio.';

export const ILLUSTRATIVE_IMAGES_NOTE =
  'Imagens meramente ilustrativas. Tonalidades, perfis e ferragens variam conforme disponibilidade e especificação final do projeto.';

export const SPECIALTY_EXTRA_FOOTNOTES: Partial<Record<string, string>> = {
  'fechamento-de-sacada':
    'Fechamentos de sacadas em edifícios exigem autorização prévia do condomínio e laudo/ART ou RRT estrutural emitido por engenheiro ou arquiteto responsável pelo imóvel.',
  'janelas-e-troca-de-vidro':
    'Janelas projetantes (maxim-ar e basculantes) em pavimentos elevados devem respeitar limitador de abertura de até 250 mm conforme critérios de segurança da ABNT NBR 10821.',
  'portas-de-vidro':
    'O fornecimento contempla exclusivamente vidros, trilhos e ferragens mecânicas; sistemas de automação (motores/sensores) não integram o escopo. Modelos fora de linha (como Dual Door) são substituídos por sistemas vigentes equivalentes.',
  'box-para-banheiro':
    'Recomenda-se manutenção preventiva anual de roldanas, guias e vedações em conformidade com a ABNT NBR 14207 para preservar a segurança do conjunto.',
  'guarda-corpo-de-vidro':
    'Guarda-corpos em vidro laminado seguem requisitos da ABNT NBR 14718; a resistência estrutural da laje ou mureta de fixação deve contar com validação técnica (ART/RRT) própria da obra.',
  'cobertura-de-vidro':
    'Coberturas utilizam exclusivamente vidro laminado de segurança; a estrutura portante (pergolado, alvenaria ou metálica) requer dimensionamento e responsabilidade técnica (ART/RRT) próprios.',
  'espelhos-sob-medida':
    'A instalação de espelhos segue a ABNT NBR 15198, utilizando exclusivamente adesivos e silicones de cura neutra adequados para preservar a camada refletiva contra manchas e oxidação.',
  'divisorias-de-vidro':
    'Divisórias de vidro promovem atenuação sonora conforme a espessura do vidro, juntas e vedações de piso/forro, não garantindo isolamento acústico total (100%) devido a frestas funcionais de portas e características construtivas do ambiente.',
  'vitrines-comerciais':
    'Em vitrines comerciais e áreas de circulação de público, painéis de vidro posicionados abaixo de 600 mm do piso acabado exigem vidro de segurança (temperado ou laminado) conforme ABNT NBR 7199.',
  'manutencao-de-vidros':
    'Serviços de regulagem, troca de roldanas, molas e manutenção preventiva seguem orientações técnicas da ABNT PR 1010 e dependem de diagnóstico presencial das ferragens e da estrutura existente.',
};
