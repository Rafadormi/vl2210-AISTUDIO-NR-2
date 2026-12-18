# Diretriz de Observações Técnicas, Normas ABNT e Fotografia Regionalizada — Vidraçaria Liderança (Umuarama-PR)

Documento de referência única (v1.1) para geração de textos, páginas, orçamentos e imagens do site da Vidraçaria Liderança. Substitui versões anteriores que exigiam o selo `"Imagem ilustrativa"` sobre fotos, caixas de alerta com `border-l-4` ou fluxo público de triagem `VL-`.

---

## 1. Regras Comerciais e de Escopo (Obrigatórias)
1. **Atuação da empresa:** A Vidraçaria Liderança atua exclusivamente na **venda e instalação sob medida**. Não assume responsabilidade por projetos arquitetônicos, estruturais ou de engenharia (como cálculo de laje, alvenaria, baldrame, viga ou ancoragem), que devem contar com responsável técnico próprio (**ART/RRT**).
2. **Efetivação somente após medição:** Todo pedido e definição final de medidas, ferragens, vidros, materiais e desempenho ocorre na avaliação técnica e só é efetivado após **medição presencial *in loco***.
3. **Sem promessas automáticas:** Não inventar prazos fixos, preços fechados, marcas fixas de extrusor (ex.: Gold/Suprema), garantia genérica não aprovada ou `"visita gratuita"` irrestrita. Usar o termo **"Medição e instalação"**.
4. **Pendências de catálogo (JSON Edição Final — 11/12/2026):**
   - `06.17` (*Portas Automáticas*) e `09.03` (*Cobertura Retrátil Motorizada*): **ocultos** no site público (`ativo: false`).
   - `12.02` (*Vitrine com Porta Integrada*): **sem** a palavra `"Automática"`.
   - `07.17` e `13.04`: **não prometer** motorização ou revisão de motores enquanto pendentes de confirmação.
5. **Jornada pública:** **Catálogo → Simulador (opcional) → Orçamento direto (WhatsApp com código oficial)**. Não exibir etapas de "Triagem Interna VL-" nem geração de protocolo no site público (reservado ao sistema interno / futuro SaaS).

---

## 2. Formato de Exibição das Notas Técnicas (`*`, `**`, `***`)
- **Nas fotos e cards:** Não exibir selos, faixas ou legendas `"Imagem ilustrativa"` sobre fotografias.
- **Nos botões:** Usar apenas asterisco discreto (ex.: `Solicitar orçamento*`).
- **No rodapé da seção/página:** Fonte pequena comercial (`text-[10px] leading-snug text-[#64748B] border-t border-gray-200 pt-4 mt-8 max-w-6xl mx-auto`):
  - `* Nota Técnica · Diretriz VL ([Normas da Tabela Abaixo]): Consulte a disponibilidade e as configurações compatíveis com seu ambiente. Medidas, ferragens, materiais e desempenho são definidos na avaliação técnica, e todo pedido só é efetivado após medição in loco. A Vidraçaria Liderança atua exclusivamente na venda e instalação sob medida, não se responsabilizando por projetos arquitetônicos, estruturais ou de engenharia, que devem contar com responsável técnico próprio (ART/RRT).`
  - `** As imagens representam modelos de referência para instalações sob medida. Tonalidades, perfis e ferragens variam conforme disponibilidade e especificação final do projeto.`
  - `***` Nota complementar da especialidade (ver tabela abaixo).

---

## 3. Normas ABNT e Travas Técnicas por Especialidade

| Cód. | Especialidade | Normas ABNT de Referência | Nota `***` Específica (quando aplicável) | Trava Técnica e Ergonômica em Fotos / Simulações |
| :--- | :--- | :--- | :--- | :--- |
| `01` | Box para Banheiro | ABNT NBR 14207 · NBR 7199:2025 | — | Porta de giro abrindo para o lado livre, sem colidir com vaso sanitário ou bancada; roldanas e trilho superior bem apoiados e nivelados. |
| `02` | Vidro Temperado | ABNT NBR 7199:2025 | Vidro aramado não é classificado como vidro de segurança na NBR 7199:2025. | Fixações mecânicas e bordas lapidadas coerentes com vidro temperado de segurança. |
| `03` | Espelhos Sob Medida | ABNT NBR 15198 | Instalação com adesivos neutros e fixação adequada para evitar oxidação. | Reflexo mostrando apenas parede neutra e iluminação difusa, sem câmera ou distorção. |
| `04` | Fechamento de Sacada | ABNT NBR 16259 · NBR 6123 · NBR 7199:2025 | Dimensionamento sujeito à carga de vento local e regras do condomínio. | Painéis da cortina europeia recolhendo **sempre para o lado interno** da varanda, nunca para fora no vazio. |
| `05` | Guarda-Corpo de Vidro | ABNT NBR 14718 · NBR 7199:2025 | Altura mínima de 1,10 m e **vidro laminado de segurança** obrigatório em desníveis; laje/ancoragem exige ART/RRT própria. | Especificar sempre **vidro laminado** (não temperado simples). Em `05.03`/`05.04`, fixações (spigots/standoff) bem ancoradas. Em `05.06`, trava elevada voltada para o lado seguro e sem abrir sobre o vazio da escada. |
| `06` | Portas de Vidro | ABNT NBR 7199:2025 · NBR 10821 (quando esquadria) | Vidro de segurança obrigatório em portas e faixas laterais até 600 mm. | **Roldanas aparentes (`06.07`) e trilhos/ferragens de correr fotografados pela perspectiva interna** (lado protegido de chuva e invasão). Portas de giro/pivotantes (`06.09`–`06.11`) abrindo **para dentro**, recolhendo junto à parede livre. Trilho inferior nivelado/embutido com transpasse correto (fixo externo, móvel interno). |
| `07` | Janelas e Troca de Vidro | ABNT NBR 10821 · NBR 7199:2025 · NBR 6123 | Em `07.17`, acionamento manual/motorizado pendente de confirmação da equipe antes de detalhar motor. | Sentido de abertura coerente e peitoril/vedação plausíveis; sem prometer motorização em `07.17`. |
| `08` | Esquadrias de Alumínio | ABNT NBR 10821 · NBR 6123 | Esquadrias de alumínio sob medida conforme projeto (sem marcas fixas de extrusor). | Perfis e travessas proporcionais ao vão; vedações e drenagem coerentes. |
| `09` | Cobertura de Vidro | ABNT NBR 7199:2025 · NBR 6123 | **Vidro laminado de segurança** obrigatório na face inferior de coberturas. | Inclinação/caimento visível para escoamento em calha; `09.03` (motorizada) oculto. |
| `10` | Divisórias de Vidro | ABNT NBR 7199:2025 | Sistemas envidraçados oferecem redução sonora variável; não prometer isolamento acústico total (100%). | Fixação piso-teto alinhada; no `10.05` (HSW), sem trilho no piso e recolhimento interno. |
| `11` | Fachadas de Vidro | ABNT NBR 7199:2025 · NBR 6123 | Cálculo estrutural e projeto executivo exigem responsável técnico próprio (ART/RRT). | **Apenas loja térrea simples ou prédio comercial de no máximo 2 andares** (compatível com Umuarama-PR). |
| `12` | Vitrines Comerciais | ABNT NBR 7199:2025 | Vidro de segurança obrigatório em portas e faixas até 600 mm. Sem opção `"Automática"` em `12.02`. | Loja térrea simples de rua, interior limpo/vazio (sem letreiros ou textos distorcidos inventados). |
| `13` | Manutenção de Vidros | ABNT PR 1010 · NBR 7199:2025 | Manutenção preventiva periódica recomendada; em `13.04`, não prometer revisão de motores. | Cena limpa mostrando ferragem/trilho alinhado, sem vidro quebrado ou ferramentas espalhadas. |
| `14` | Muro de Vidro | ABNT NBR 7199:2025 · NBR 6123 | Baldrame, mureta e pilares devem estar estruturados pelo cliente/responsável técnico. | Residência térrea frontal sobre mureta baixa/concreto claro e calçada cinza (sem parecer sacada). |
| `15` | Revestimento em ACM | Normas ABNT e regulatórias aplicáveis (núcleos FR quando exigido) | Projeto estrutural e fixação de fachada exigem responsável técnico próprio (ART/RRT). | **Apenas loja térrea simples ou fachada comercial de no máximo 2 andares**, juntas limpas e sem letreiros. |

*Nota: A revisão `NBR 7199:2025` é padronizada em todo o documento para uniformidade editorial; `NBR 14207` aplica-se especificamente a `01 · Box para Banheiro`.*

---

## 4. Diretriz de Fotografia Regionalizada & Variáveis de Cena (Umuarama / PR)

### A. Arquitetura e Vegetação (Obrigatório)
- **Fachadas comerciais (`11`, `12`, `15` e portas comerciais):** **Nunca** gerar torres corporativas, arranha-céus ou prédios de alto padrão com mais de 2 andares. Usar apenas **loja térrea simples de rua** ou **sobrado comercial de no máximo 2 andares**, realista para Umuarama-PR.
- **Residências:** Casas térreas ou sobrados de padrão médio, casas geminadas, edículas e varandas gourmet com churrasqueira de alvenaria, porcelanato claro/cinza, platibanda reta ou telhado embutido, muro baixo e calçada de concreto cinza.
- **Vegetação do Noroeste do Paraná:** Gramado aparado simples, arbustos tropicais/subtropicais comuns em jardim residencial (moreia, dracena, espada-de-são-jorge, samambaia, pequeno ipê ou palmeira discreta) e arborização urbana baixa ao fundo.

### B. Variáveis de Acabamento (Alternar entre cards/slides para evitar repetição)
- **Alumínio / Esquadrias:** Preto fosco · Grafite fosco (`#343D46`) · Branco eletrostático · Anodizado natural / prata fosco · Bronze escuro (ocasional).
- **Vidros:** Incolor / extra-clear · Fumê · Verde · Bronze · Reflecta / controle solar discreto (sempre laminado em `05` e na face inferior de `09`).
- **Paredes / Revestimentos:** Branco gelo / off-white · Cinza claro / concreto mineral · Bege areia / palha suave · Fendi / cinza médio · Textura ou reboco mineral simples.

### C. Clima e Iluminação (Alternar conforme o ambiente)
- **Dia Neutro / Nublado Claro:** Luz difusa e fiel para áreas técnicas, ferragens, box e banheiros.
- **Manhã Clara / Sol Ameno:** Sombras suaves e nitidez natural para fachadas, portas de correr e varandas.
- **Fim de Tarde / Pôr do Sol Discreto:** Luz dourada lateral suave e realista (sem filtro exagerado) para áreas gourmet, sacadas, muros de vidro e fachadas térreas.

### D. Higiene Visual e Nomenclatura de Arquivos
- **Higiene:** Zero pessoas, zero carros poluindo a cena, zero logotipos ou textos, zero tons vermelhos, zero bordas/mockups e zero selo `"Imagem ilustrativa"`.
- **Nomenclatura sequencial por modelo e slide (1, 2, 3):**
  - Exemplos: `guarda_05_01_1.jpg` (ou `.webp`), `guarda_05_01_2.jpg`, `guarda_05_01_3.jpg` · `porta_06_01_1.jpg`, `porta_06_07_1.jpg` (sempre usando o código oficial do JSON Edição Final).