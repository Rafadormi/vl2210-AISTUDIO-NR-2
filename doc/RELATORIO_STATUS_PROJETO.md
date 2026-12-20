# Relatório de Status do Projeto — Vidraçaria Liderança (Umuarama-PR)

- **Projeto:** Catálogo Arquitetônico Digital, Simulador Interativo e Orçador Sob Medida — Vidraçaria Liderança
- **Data do Snapshot:** 19/12/2026
- **Versão de Referência:** Manual de Identidade Visual v1.0 / V1.1 · Catálogo Edição Final · Diretriz VL
- **Status Geral:** **100% Concluído no Escopo Funcional e Fotográfico · Saneado e Validado em Build**

---

## 1. Resumo Executivo

O projeto web da **Vidraçaria Liderança (Umuarama-PR)** atingiu **100% de conclusão operacional** em todas as **15 especialidades** e **118 modelos ativos** previstos no Catálogo Oficial, mantendo rigorosamente ocultos os **2 códigos restritos (`06.17` e `09.03`)**.

Na etapa atual de saneamento e governança, foram removidos **24 arquivos obsoletos/legados** (protótipos históricos, plano temporário de handoff já finalizado, código morto, configuração legada de Tailwind v3, favicon duplicado e 14 fotografias órfãs ou reprovadas), deixando o repositório com **0 imagens órfãs**, **0 módulos mortos**, **0 erros TypeScript (`tsc --noEmit`)** e **build de produção (`vite build` / `bun run build`) íntegro**.

---

## 2. Painel de Indicadores Reais (Pós-Saneamento)

| Indicador | Valor Atual | Situação |
| :--- | :---: | :--- |
| Especialidades oficiais ativas | **15 / 15** | ✅ 100% implementadas com rotas reais obrigatórias |
| Modelos ativos no catálogo | **118 / 118** | ✅ 100% com capa arquitetônica `4:3` e ficha técnica |
| Modelos ocultos (`ativo: false`) | **2 (`06.17`, `09.03`)** | ✅ Bloqueados fora do catálogo público, simulador e SEO |
| Hero Banners `16:9` preservados | **16 / 16** | ✅ Home + 15 especialidades intactos |
| Total de imagens ativas (`src/assets/images/`) | **221 arquivos** | ✅ 100% referenciadas em código (**0 imagens órfãs**) |
| Arquivos de código fonte (`src/` `.ts`/`.tsx`/`.css`) | **43 arquivos** | ✅ Limpo após remoção de código morto |
| Arquivos legados/obsoletos removidos | **24 arquivos** | ✅ Saneamento concluído sem impacto em produção |
| Conformidade TypeScript (`tsc --noEmit`) | **0 erros** | ✅ Aprovado |
| Build de produção (`bun run build`) | **Sucesso** | ✅ Bundle gerado em ~4,3s (com alertas de otimização catalogados) |

---

## 3. Matriz de Maturidade das 15 Especialidades

| Cód. | Especialidade | Rota Real | Slug JSON | Modelos Ativos | Motor de Página | Cobertura Fotográfica `4:3` | Norma ABNT / Diretriz Aplicada |
| :---: | :--- | :--- | :--- | :---: | :--- | :--- | :--- |
| `01` | Box para Banheiro | `/servicos/box-para-banheiro` | `box` | 18 (`01.01`–`01.18`) | Dedicada + `BoxVisualizerStudio` | ✅ 18/18 capas + variações principais (30 imagens) | ABNT NBR 14207 · NBR 7199:2025 |
| `02` | Vidro Temperado | `/servicos/vidro-temperado` | `vidro-temperado` | 5 (`02.01`–`02.05`) | `SpecialtyPageEngine` | ✅ 5/5 capas | ABNT NBR 7199:2025 |
| `03` | Espelhos Sob Medida | `/servicos/espelhos-sob-medida` | `espelhos` | 5 (`03.01`–`03.05`) | `SpecialtyPageEngine` | ✅ 5/5 capas | ABNT NBR 15198 |
| `04` | Fechamento de Sacada | `/servicos/fechamento-de-sacada` | `sacadas` | 6 (`04.01`–`04.06`) | Dedicada Unificada | ✅ 6/6 capas + 12 variações (18/18 completo) | ABNT NBR 16259 · NBR 6123 · NBR 7199:2025 |
| `05` | Guarda-Corpo de Vidro | `/servicos/guarda-corpo-de-vidro` | `guarda-corpos` | 6 (`05.01`–`05.06`) | Dedicada (Referência-Ouro) | ✅ 6/6 capas + 12 variações (18/18 completo) | ABNT NBR 14718 · NBR 7199:2025 |
| `06` | Portas de Vidro | `/servicos/portas-de-vidro` | `portas` | 16 (`06.01`–`06.16`) | Dedicada Unificada | ✅ 16/16 capas + variações principais (29 imagens · `06.17` oculto) | ABNT NBR 7199:2025 · NBR 10821 |
| `07` | Janelas e Troca de Vidro | `/servicos/janelas-e-troca-de-vidro` | `janelas` | 18 (`07.01`–`07.18`) | `SpecialtyPageEngine` | ✅ 18/18 capas + 6 variações (`07.03`, `07.04`, `07.07`) | ABNT NBR 10821 · NBR 7199:2025 · NBR 6123 |
| `08` | Esquadrias de Alumínio | `/servicos/esquadrias-de-aluminio` | `esquadrias` | 5 (`08.01`–`08.05`) | `SpecialtyPageEngine` | ✅ 5/5 capas + 4 variações (`08.01`, `08.03`) | ABNT NBR 10821 · NBR 6123 |
| `09` | Cobertura de Vidro | `/servicos/cobertura-de-vidro` | `coberturas` | 5 (`09.01`, `09.02`, `09.04`–`09.06`) | `SpecialtyPageEngine` | ✅ 5/5 capas + 2 variações (`09.01` · `09.03` oculto) | ABNT NBR 7199:2025 · NBR 6123 |
| `10` | Divisórias de Vidro | `/servicos/divisorias-de-vidro` | `divisorias` | 7 (`10.01`–`10.07`) | `SpecialtyPageEngine` | ✅ 7/7 capas + 4 variações (`10.02`, `10.05`) | ABNT NBR 7199:2025 |
| `11` | Fachadas de Vidro | `/servicos/fachadas-de-vidro` | `fachadas` | 5 (`11.01`–`11.05`) | `SpecialtyPageEngine` | ✅ 5/5 capas + 4 variações (`11.01`, `11.02`) | ABNT NBR 7199:2025 · NBR 6123 |
| `12` | Vitrines Comerciais | `/servicos/vitrines-comerciais` | `vitrines` | 6 (`12.01`–`12.06`) | `SpecialtyPageEngine` | ✅ 6/6 capas + 4 variações (`12.01`, `12.02`) | ABNT NBR 7199:2025 |
| `13` | Manutenção de Vidros | `/servicos/manutencao-de-vidros` | `manutencao` | 4 (`13.01`–`13.04`) | `SpecialtyPageEngine` | ✅ 4/4 capas + 4 variações (`13.01`, `13.02`) | ABNT PR 1010 · NBR 7199:2025 |
| `14` | Muro de Vidro | `/servicos/muro-de-vidro` | `muro-de-vidro` | 5 (`14.01`–`14.05`) | `SpecialtyPageEngine` | ✅ 5/5 capas + 4 variações (`14.01`, `14.04`) | ABNT NBR 7199:2025 · NBR 6123 |
| `15` | Revestimento em ACM | `/servicos/revestimento-acm` | `acm` | 7 (`15.01`–`15.07`) | `SpecialtyPageEngine` | ✅ 7/7 capas + 4 variações (`15.01`, `15.05`) | Normas ABNT e regulatórias aplicáveis |

---

## 4. Auditoria de Saneamento & Limpeza de Legados Executada

Todos os artefatos abaixo foram verificados com **zero referências ativas em produção** antes da remoção:

### 4.1 Documentos e Protótipos Históricos Removidos (6 arquivos)
- `doc/referencias-aistudio/DESIGN_96510c24.md` — Notas antigas de concepção inicial superadas pelo Manual V1.1.
- `doc/referencias-aistudio/Paste_December_18__2026_-_12_46AM_a58bb7fc` — Rascunho bruto de conversa/especificação.
- `doc/referencias-aistudio/code_b25697a0.html` — Protótipo HTML estático inicial.
- `doc/referencias-aistudio/image_78436b7d.png` — Captura de referência descartada.
- `doc/referencias-aistudio/vidra_aria_lideran_a_df877837.tsx` — Componente monolítico de protótipo inicial.
- `doc/PLANO_MESTRE_E_CHECKLIST.md` — Plano intermediário de handoff (Fases 5–13), 100% concluído e substituído pela suíte documental oficial em `doc/`.

### 4.2 Código Morto, Laboratório e Configurações Obsoletas Removidos (4 arquivos)
- `src/components/ServicePageTemplate.tsx` (605 linhas) — Template legado completamente substituído por `SpecialtyPageEngine.tsx` e páginas dedicadas.
- `src/pages/HomeStudioTest.tsx` + ramificação `/test-home` em `src/App.tsx` — Página experimental de laboratório restrita a ambiente de desenvolvimento.
- `tailwind.config.ts` — Configuração legada do Tailwind v3 (não utilizada pelo `@tailwindcss/vite` v4 e contendo tokens escuros residuais `#151515` / `#EAEAEA`).
- `favicon.ico` (raiz) — Cópia idêntica duplicada de `public/favicon.ico`.

### 4.3 Fotografias Órfãs e Reprovadas Removidas (14 arquivos)
- **2 imagens reprovadas em auditoria visual:** `vitrine_comercial_umuarama_1795653044558.jpg` (textos distorcidos em fachada) e `manutencao_vidros_umuarama_1795653044582.jpg` (uniforme com texto distorcido e roldanas irreais).
- **7 rascunhos antigos de Heroes substituídos pelos 16 Heroes oficiais:** `hero_box_banheiro_1797542786212.jpg`, `hero_fechamento_sacada_1797542788080.jpg`, `hero_home_umuarama_1797542787160.jpg`, `hero_muro_vidro_1797542787158.jpg`, `hero_portas_vidro_1797542785939.jpg`, `hero_portas_vidro_1797549243941.jpg`, `hero_revestimento_acm_1797542787170.jpg`.
- **5 miniaturas antigas de especialidades já substituídas por galerias dedicadas:** `box_banheiro_umuarama_1795653031234.jpg`, `divisorias_vidro_umuarama_1795653041281.jpg`, `fachada_vidro_umuarama_1795653043701.jpg`, `fechamento_sacada_umuarama_1795653034821.jpg`, `portas_vidro_umuarama_1795653037657.jpg`.

---

## 5. Conformidade com Governança (Manual V1.1 & Diretriz VL)

- [x] **Paleta Azul Institucional V1.0:** `#123B60`, `#45B8E8`, `#343D46`, `#ADB8C2`, `#F5F8FA`, `#FFFFFF` sem tons vermelhos na UI.
- [x] **Jornada Pública Simplificada:** Fluxo direto **Catálogo → Simulador (opcional) → Carrinho / Orçamento → WhatsApp oficial**, sem exibição pública de `"Triagem Interna VL-"`.
- [x] **Travas Comerciais e Normativas:** Sem `"visita gratuita"`, sem marcas de extrusor nos textos públicos, sem `"Automática"` em `12.02`, sem promessa de motorização em `07.17` e `13.04`, e sem selos `"Imagem ilustrativa"` sobre fotografias.
- [x] **Rodapé Técnico Unificado (`TechnicalDirectiveNotice.tsx`):** Notas `*`, `**` e `***` em fonte comercial `10px` com norma ABNT específica de cada especialidade.
- [x] **Preservação Documental Normativa:** `doc/diretriz-observacoes-vl.md` e a planilha oficial `doc/Cat_logo_Completo_de_Servi_os_e_Produtos_de_Vidro_e_Alum_nio_-_Table_1_6e5e088f.csv` permanecem preservadas como fontes normativas de verdade.

---

## 6. Pontos de Atenção Identificados para a Próxima Fase (Backlog Técnico)

Os itens abaixo **não impedem operação nem publicação**, mas foram diagnosticados na auditoria e estão detalhados com priorização P0/P1/P2 em [`doc/PLANO_MELHORIAS_DESIGN_UX_UI.md`](PLANO_MELHORIAS_DESIGN_UX_UI.md) e [`doc/ARQUITETURA_DO_SISTEMA.md`](ARQUITETURA_DO_SISTEMA.md):

1. **Divergência de telefone no JSON-LD dinâmico (`src/utils/seo.ts`):** linha 41 ainda contém `+55-44-99800-8515` fixo em vez de derivar do `COMPANY_INFO.whatsapp.number` (`+55-44-98415-2049`), enquanto `index.html` e `companyData.ts` já estão corretos.
2. **Peso de ativos binários e bundle único:** `src/assets/images/` soma ~153 MB em JPGs de alta resolução (que podem cair para ~25 MB em WebP), `public/favicon.ico` e `logo-lideranca_f409e4ad.png` pesam ~801 KB cada, e o bundle JS principal tem `1.586 kB` (`427 kB` gzip) por ausência de *code splitting* (`React.lazy`).
3. **Carga duplicada de fontes e tokens residuais:** 6 famílias Google Fonts são importadas simultaneamente em `index.html` e `src/index.css`, e `@theme` ainda carrega tokens escuros (`#151515` / `#EAEAEA`).
4. **Dependências herdadas sem importação ativa:** `motion`, `@google/genai`, `dotenv` e `express` constam em `package.json`, mas não são utilizados pelo cliente SPA.
5. **Complementos fotográficos opcionais (não bloqueantes):** variações extras (`var2`/`var3`) para `02.01`, `02.02`, `03.01`, `03.03`, `07.14` e `09.04`, caso desejadas em ciclos futuros.
