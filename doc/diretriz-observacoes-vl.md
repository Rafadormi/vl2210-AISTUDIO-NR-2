# Diretriz de Observações Técnicas, Compliance (ABNT · CDC · LGPD) e Fotografia Regionalizada — Vidraçaria Liderança (Umuarama-PR)

Documento de referência única (**v1.2 — Dezembro/2026**) para geração de textos, páginas, orçamentos, conformidade legal e imagens do site da **Vidraçaria Liderança** (`31.766.824 Jonathan Haubricht da Silva` · CNPJ `31.766.824/0001-09`). Substitui versões anteriores que exigiam o selo `"Imagem ilustrativa"` sobre fotos, caixas de alerta com `border-l-4`, repetição do bloco completo de nota técnica em seções intermediárias ou fluxo público de triagem `VL-`.

---

## 1. Regras Comerciais, Cadastrais e de Escopo (Obrigatórias)
1. **Atuação da empresa:** A Vidraçaria Liderança atua exclusivamente na **venda, montagem e instalação sob medida** (com corte e montagem própria de esquadrias de alumínio com perfis industriais de até 12 metros). Não assume responsabilidade por projetos arquitetônicos, estruturais, alvenaria, impermeabilização ou engenharia (como cálculo de laje, baldrame, viga ou ancoragem), que devem contar com responsável técnico próprio (**ART/RRT**).
2. **Efetivação somente após medição:** Todo pedido e definição final de medidas, ferragens, vidros, materiais e desempenho ocorre na avaliação técnica e só é efetivado após **medição presencial *in loco***, com o local devidamente preparado, nivelado e estruturado.
3. **Sem promessas automáticas ou termos imprecisos:**
   - Não inventar prazos fixos, preços fechados, marcas fixas de extrusor (ex.: Gold/Suprema), garantia genérica não aprovada ou `"visita gratuita"` irrestrita. Usar **"Medição e instalação"** e garantia conforme a legislação vigente (**CDC, art. 26**).
   - O imóvel da Zona V em Umuarama é locado: **nunca usar `"Sede própria"` ou `"estrutura própria"`**; utilizar **"Loja e oficina na Zona V em Umuarama - PR"** e **"estrutura dedicada para corte e montagem"**.
   - Evitar termos que sugiram responsabilidade estrutural pela VL (ex.: substituir `"Guarda-corpo estrutural"` por `"Guarda-corpo em vidro laminado de segurança Classe 1"`).
   - Em textos de conforto/vedação, usar linguagem calibrada (ex.: `"ajudam a proteger contra chuva, vento e ruídos externos"`, `"Mais Conforto contra Vento e Chuva"`, `"vedação sob medida"`, `"Assistência Técnica"`).
4. **Pendências de catálogo (JSON Edição Final — 11/12/2026):**
   - `06.17` (*Portas Automáticas*) e `09.03` (*Cobertura Retrátil Motorizada*): **ocultos** no site público (`ativo: false`).
   - `12.02` (*Vitrine com Porta Integrada*): **sem** a palavra `"Automática"`.
   - `07.17` e `13.04`: **não prometer** motorização ou revisão de motores enquanto pendentes de confirmação.
5. **Jornada pública e área de atuação:**
   - Fluxo público: **Catálogo → Simulador (opcional, exceto Manutenção 13 que utiliza orçador dedicado) → Orçamento direto (WhatsApp com código oficial e Cidade / Local da Obra)**. Não exibir etapas de "Triagem Interna VL-" nem geração de protocolo no site público (reservado ao sistema interno / futuro SaaS).
   - Cobertura regional oficial: **Umuarama - PR**, **Porto Camargo (distrito de Icaraíma - PR / Rio Paraná)** e região Noroeste do Paraná.
6. **Compliance LGPD e Assinatura Institucional:**
   - Banner compacto de consentimento de cookies (`LgpdCookieConsent.tsx`), modal de **Preferências de Cookies** e **Política de Privacidade (LGPD)** acessíveis no rodapé global.
   - Sub-rodapé global com assinatura discreta da consultoria técnica/digital (**ΛMΛRO | PΛRΛCΛ** · `(16) 99637-2399`).

---

## 2. Arquitetura Limpa de Exibição das Notas Técnicas (Regra dos 2 Pontos Fixos)
Para eliminar poluição visual e repetição excessiva do bloco normativo na mesma tela, todas as páginas do site seguem estritamente a **Regra dos 2 Pontos Fixos**:

- **Nas fotos e cards:** Não exibir selos, faixas ou legendas `"Imagem ilustrativa"` sobre fotografias.
- **Nos botões com asterisco fora do Orçador e do Rodapé (Hero e faixas promocionais):** Exibir apenas a micro-legenda discreta de 1 linha (`<CtaMicroLegend />`):
  > `* Pré-orçamento estimativo · Efetivação somente após medição técnica in loco (ver diretrizes técnicas no rodapé).`
- **Bloco completo da Nota Técnica (`<TechnicalDirectiveNotice />`) — APENAS em 2 locais fixos por página:**
  1. **Dentro do Orçador Inteligente** (`TechnicalQuoteCart.tsx` / `MaintenanceQuoteCart.tsx`), imediatamente acima do botão final de envio;
  2. **Uma única vez no Rodapé institucional global** (`Footer.tsx`), logo acima do botão final do rodapé.

### Texto Oficial Único (`OFFICIAL_TECHNICAL_NOTE_VL` em `src/domain/companyData.ts`)
> `* Nota Técnica · Diretriz VL (ABNT NBR 7199:2025 · CDC Art. 39, VIII): Consulte a disponibilidade e as configurações compatíveis com seu ambiente. Medidas, ferragens, materiais e desempenho são definidos na avaliação do projeto, e todo e qualquer pedido só será efetivado após medição técnica in loco, com o local devidamente preparado, nivelado e estruturado. Nossas soluções seguem rigorosamente as normas técnicas vigentes da ABNT — incluindo a ABNT NBR 7199:2025 — e o disposto no art. 39, VIII do Código de Defesa do Consumidor. Garantia estritamente conforme a legislação vigente (CDC, art. 26). A Vidraçaria Liderança atua exclusivamente na venda, montagem e instalação sob medida, não se responsabilizando por projetos arquitetônicos, estruturais, alvenaria, impermeabilização ou engenharia, os quais devem contar com responsável técnico próprio (ART/RRT). Imagens meramente ilustrativas.`

*(Quando exibido em página de especialidade, acrescenta-se automaticamente a linha `** Especificidade Técnica ([Norma ABNT]): ...` definida em `SPECIALTY_EXTRA_FOOTNOTES`.)*

---

## 3. Normas ABNT e Travas Técnicas por Especialidade

| Cód. | Especialidade | Normas ABNT de Referência | Especificidade Técnica (`SPECIALTY_EXTRA_FOOTNOTES`) | Trava Técnica e Ergonômica em Fotos / Simulações |
| :--- | :--- | :--- | :--- | :--- |
| `01` | Box para Banheiro | ABNT NBR 14207 · NBR 7199:2025 | — | Porta de giro abrindo para o lado livre, sem colidir com vaso sanitário ou bancada; roldanas e trilho superior bem apoiados e nivelados. |
| `02` | Vidro Temperado | ABNT NBR 7199:2025 | Vidro aramado não é classificado como vidro de segurança na ABNT NBR 7199:2025. | Fixações mecânicas e bordas lapidadas coerentes com vidro temperado de segurança. |
| `03` | Espelhos Sob Medida | ABNT NBR 15198 | Instalação conforme ABNT NBR 15198 utilizando exclusivamente adesivos e silicones de cura neutra contra manchas e oxidação. | Reflexo mostrando apenas parede neutra e iluminação difusa, sem câmera ou distorção. |
| `04` | Fechamento de Sacada | ABNT NBR 16259 · NBR 6123 · NBR 7199:2025 | Dimensionamento sujeito à carga de vento local e regras do condomínio, exigindo autorização prévia e laudo/ART ou RRT estrutural. | Painéis da cortina europeia recolhendo **sempre para o lado interno** da varanda, nunca para fora no vazio. |
| `05` | Guarda-Corpo de Vidro | ABNT NBR 14718 · NBR 7199:2025 | Altura mínima de 1,10 m e uso obrigatório de **vidro laminado de segurança Classe 1** em desníveis; laje/mureta exige ART/RRT própria. | Especificar sempre **vidro laminado Classe 1** (não temperado simples). Em `05.03`/`05.04`, fixações (spigots/standoff) bem ancoradas. Em `05.06`, trava elevada voltada para o lado seguro. |
| `06` | Portas de Vidro | ABNT NBR 7199:2025 · NBR 14698 · NBR 10821 | Vidro de segurança obrigatório em portas e áreas adjacentes laterais até 600 mm da borda (e abaixo de 1,10 m do piso em fachadas/janelas). | **Roldanas aparentes (`06.07`) e trilhos/ferragens de correr fotografados pela perspectiva interna**. Portas de giro/pivotantes (`06.09`–`06.11`) abrindo **para dentro**, recolhendo junto à parede livre. |
| `07` | Janelas e Troca de Vidro | ABNT NBR 10821 · NBR 7199:2025 · NBR 6123 | Janelas projetantes (maxim-ar e basculantes) em pavimentos elevados devem respeitar limitador de abertura de até 250 mm (ABNT NBR 10821). | Sentido de abertura coerente e peitoril/vedação plausíveis; sem prometer motorização em `07.17`. |
| `08` | Esquadrias de Alumínio | ABNT NBR 10821 · NBR 6123 · NBR 7199:2025 | Corte e montagem própria sob medida em Umuarama com perfis industriais de até 12 metros (`25 mm` e `32–42 mm`), sem marcas fixas de extrusor. | Perfis e travessas proporcionais ao vão; vedações e drenagem coerentes. |
| `09` | Cobertura de Vidro | ABNT NBR 7199:2025 · NBR 6123 | **Vidro laminado de segurança Classe 1** obrigatório na face inferior de coberturas; estrutura portante requer ART/RRT própria. | Inclinação/caimento visível para escoamento em calha; `09.03` (motorizada) oculto. |
| `10` | Divisórias de Vidro | ABNT NBR 7199:2025 | Sistemas envidraçados oferecem redução sonora variável; não prometer isolamento acústico total (100%). | Fixação piso-teto alinhada; no `10.05` (HSW), sem trilho no piso e recolhimento interno. |
| `11` | Fachadas de Vidro | ABNT NBR 7199:2025 · NBR 6123 | Colagem estrutural, pele de vidro e fachadas especiais exigem projeto executivo, cálculo à ação do vento (NBR 6123) e ART/RRT própria. | **Apenas loja térrea simples ou prédio comercial de no máximo 2 andares** (compatível com Umuarama-PR). |
| `12` | Vitrines Comerciais | ABNT NBR 7199:2025 | Vidro de segurança obrigatório em portas e painéis posicionados abaixo de 600 mm do piso acabado. Sem opção `"Automática"` em `12.02`. | Loja térrea simples de rua, interior limpo/vazio (sem letreiros ou textos distorcidos inventados). |
| `13` | Manutenção de Vidros | ABNT PR 1010 · NBR 7199:2025 | Manutenção preventiva periódica recomendada (ABNT PR 1010); diagnósticos dependem de vistoria presencial; sem revisão de motores em `13.04`. | Cena limpa mostrando ferragem/trilho alinhado, sem vidro quebrado ou ferramentas espalhadas. Página sem simulador de abertura, usando orçador dedicado de manutenção. |
| `14` | Muro de Vidro | ABNT NBR 7199:2025 · NBR 6123 | Vidro de segurança (temperado ou laminado Classe 1 obrigatório quando desnível > 1,0 m entre pisos). Baldrame, mureta e pilares estruturados pela obra. | Residência térrea frontal sobre mureta baixa/concreto claro e calçada cinza (sem parecer sacada). |
| `15` | Revestimento em ACM | Normas ABNT e regulatórias aplicáveis (núcleos FR quando exigido) | Projeto estrutural e sistema de fixação de fachada exigem responsável técnico próprio (ART/RRT), observando núcleos FR quando exigido. | **Apenas loja térrea simples ou fachada comercial de no máximo 2 andares**, juntas limpas e sem letreiros. |

*Nota: A revisão `NBR 7199:2025` é padronizada em todo o documento para uniformidade editorial e compliance; `NBR 14207` aplica-se especificamente a `01 · Box para Banheiro`.*

---

## 4. Diretriz de Fotografia Regionalizada & Variáveis de Cena (Umuarama / PR)

### A. Arquitetura e Vegetação (Obrigatório)
- **Fachadas comerciais (`11`, `12`, `15` e portas comerciais):** **Nunca** gerar torres corporativas, arranha-céus ou prédios de alto padrão com mais de 2 andares. Usar apenas **loja térrea simples de rua** ou **sobrado comercial de no máximo 2 andares**, realista para Umuarama-PR.
- **Residências:** Casas térreas ou sobrados de padrão médio, casas geminadas, edículas e varandas gourmet com churrasqueira de alvenaria, porcelanato claro/cinza, platibanda reta ou telhado embutido, muro baixo e calçada de concreto cinza.
- **Vegetação do Noroeste do Paraná:** Gramado aparado simples, arbustos tropicais/subtropicais comuns em jardim residencial (moreia, dracena, espada-de-são-jorge, samambaia, pequeno ipê ou palmeira discreta) e arborização urbana baixa ao fundo.

### B. Variáveis de Acabamento (Alternar entre cards/slides para evitar repetição)
- **Alumínio / Esquadrias:** Preto fosco · Grafite fosco (`#343D46`) · Branco eletrostático · Anodizado natural / prata fosco · Bronze escuro (ocasional).
- **Vidros:** Incolor / extra-clear · Fumê · Verde · Bronze · Reflecta / controle solar discreto (sempre laminado Classe 1 em `05` e na face inferior de `09`).
- **Paredes / Revestimentos:** Branco gelo / off-white · Cinza claro / concreto mineral · Bege areia / palha suave · Fendi / cinza médio · Textura ou reboco mineral simples.

### C. Clima e Iluminação (Alternar conforme o ambiente)
- **Dia Neutro / Nublado Claro:** Luz difusa e fiel para áreas técnicas, ferragens, box e banheiros.
- **Manhã Clara / Sol Ameno:** Sombras suaves e nitidez natural para fachadas, portas de correr e varandas.
- **Fim de Tarde / Pôr do Sol Discreto:** Luz dourada lateral suave e realista (sem filtro exagerado) para áreas gourmet, sacadas, muros de vidro e fachadas térreas.

### D. Higiene Visual e Nomenclatura de Arquivos
- **Higiene:** Zero pessoas, zero carros poluindo a cena, zero logotipos ou textos, zero tons vermelhos, zero bordas/mockups e zero selo `"Imagem ilustrativa"`.
- **Nomenclatura sequencial por modelo e slide (1, 2, 3):**
  - Exemplos: `guarda_05_01_1.jpg` (ou `.webp`), `guarda_05_01_2.jpg`, `guarda_05_01_3.jpg` · `porta_06_01_1.jpg`, `porta_06_07_1.jpg` (sempre usando o código oficial do JSON Edição Final).