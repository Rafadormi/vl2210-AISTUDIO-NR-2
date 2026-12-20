# Relatório de Status do Projeto — Vidraçaria Liderança (Umuarama-PR)

- **Projeto:** Catálogo Arquitetônico Digital, Simulador Interativo e Orçador Sob Medida — Vidraçaria Liderança
- **Data do Snapshot:** 20/12/2026
- **Versão de Referência:** Manual de Identidade Visual v1.0 / V1.1 · Diretriz VL v1.2 · Compliance ABNT NBR 7199:2025 · CDC · LGPD
- **Status Geral:** **100% Concluído no Escopo Funcional, Fotográfico, Jurídico-Normativo e de Alinhamento Responsivo · Validado em Build**

---

## 1. Resumo Executivo

O projeto web da **Vidraçaria Liderança (Umuarama, Porto Camargo e região — PR)** está **100% concluído e validado em produção** em todas as **15 especialidades** e **118 modelos ativos** previstos no Catálogo Oficial, mantendo rigorosamente ocultos os **2 códigos restritos (`06.17` e `09.03`)**.

Além do saneamento anterior de **24 arquivos legados/órfãos**, o projeto incorporou quatro rodadas completas de evolução estratégica:
1. **Compliance Técnico (ABNT NBR 7199:2025), Jurídico (CDC Art. 39, VIII e Art. 26) e LGPD:** dados cadastrais oficiais (`31.766.824 Jonathan Haubricht da Silva` · CNPJ `31.766.824/0001-09`), banner compacto de cookies + modal de Política de Privacidade/Preferências (`LgpdCookieConsent.tsx` + `cookieConsent.ts`), correção do telefone e `areaServed` no JSON-LD (`src/utils/seo.ts`) e atualização de todos os selos ABNT.
2. **Fluxo Dedicado para Especialidade 13 (Manutenção de Vidros):** remoção do simulador cinemático de abertura da página `13` e criação do orçador exclusivo `MaintenanceQuoteCart.tsx` com campo aberto de ambiente/observações e cidade da obra.
3. **Revisão Global de UX, SEO Local, Posicionamento Real e Identidade:** arquitetura limpa da Nota Técnica (exibida exclusivamente em **2 pontos fixos por página**: Orçador + Rodapé, com micro-legenda `<CtaMicroLegend />` nos demais CTAs), destaque comercial de corte e montagem própria de esquadrias até **12 metros** (`08`), faixa de conversão regional `RegionalConversionBanner.tsx` (Umuarama · Porto Camargo / Rio Paraná), seletor **"Cidade / Local da Obra"** nos orçadores/WhatsApp, adequação terminológica de imóvel locado (`Loja e oficina na Zona V` / `estrutura dedicada`), botão `Pré-Orçamento` no Header, selo `Assistência Técnica` no Card 13 e assinatura institucional discreta **ΛMΛRO | PΛRΛCΛ** no sub-rodapé global.
4. **Polimento Global de Espaçamento e Alinhamento Mobile/Desktop:** unificação dos eixos horizontais (`max-w-7xl` na Home e `max-w-6xl` em todas as 15 especialidades, incluindo `box-para-banheiro`), grades de mesma altura (`items-stretch`), faixa de 4 pilares realinhada em todos os breakpoints, CTAs full-width no mobile (`>= 40–44px`) e folga inferior anti-sobreposição para o botão flutuante `"Simular / Orçar"`.

---

## 2. Painel de Indicadores Reais (Atualizado)

| Indicador | Valor Atual | Situação |
| :--- | :---: | :--- |
| Especialidades oficiais ativas | **15 / 15** | ✅ 100% implementadas com rotas reais obrigatórias |
| Modelos ativos no catálogo | **118 / 118** | ✅ 100% com capa arquitetônica `4:3` e ficha técnica |
| Modelos ocultos (`ativo: false`) | **2 (`06.17`, `09.03`)** | ✅ Bloqueados fora do catálogo público, simulador e SEO |
| Hero Banners `16:9` preservados | **16 / 16** | ✅ Home + 15 especialidades intactos |
| Total de imagens ativas (`src/assets/images/`) | **221 arquivos** | ✅ 100% referenciadas em código (**0 imagens órfãs**) |
| Arquivos de código fonte (`src/` `.ts`/`.tsx`/`.css`) | **47 arquivos** | ✅ Inclui LGPD, Orçador de Manutenção e Faixa Regional |
| Total de arquivos do repositório (sem `node_modules`/`dist`) | **284 arquivos** | ✅ 47 código + 221 fotos + 2 `public/` + 6 `doc/` + 8 raiz |
| Arquivos legados/obsoletos removidos no saneamento | **24 arquivos** | ✅ Repositório limpo sem código morto |
| Conformidade TypeScript (`tsc --noEmit`) | **0 erros** | ✅ Aprovado (`lint_applet`) |
| Build de produção (`bun run build`) | **Sucesso (~2,0s)** | ✅ `index.js`: `1.607 kB` (`432 kB` gzip) · `index.css`: `66,6 kB` (`11,5 kB` gzip) |

---

## 3. Matriz de Maturidade das 15 Especialidades

| Cód. | Especialidade | Rota Real | Slug JSON | Modelos Ativos | Motor / Orçador | Cobertura Fotográfica `4:3` | Norma ABNT / Diretriz Aplicada |
| :---: | :--- | :--- | :--- | :---: | :--- | :--- | :--- |
| `01` | Box para Banheiro | `/servicos/box-para-banheiro` | `box` | 18 (`01.01`–`01.18`) | Dedicada (`max-w-6xl`) + `BoxVisualizerStudio` + `TechnicalQuoteCart` | ✅ 18/18 capas + variações principais (30 imagens) | ABNT NBR 14207 · NBR 7199:2025 |
| `02` | Vidro Temperado | `/servicos/vidro-temperado` | `vidro-temperado` | 5 (`02.01`–`02.05`) | `SpecialtyPageEngine` + `TechnicalQuoteCart` | ✅ 5/5 capas | ABNT NBR 7199:2025 |
| `03` | Espelhos Sob Medida | `/servicos/espelhos-sob-medida` | `espelhos` | 5 (`03.01`–`03.05`) | `SpecialtyPageEngine` + `TechnicalQuoteCart` | ✅ 5/5 capas | ABNT NBR 15198 |
| `04` | Fechamento de Sacada | `/servicos/fechamento-de-sacada` | `sacadas` | 6 (`04.01`–`04.06`) | Dedicada Unificada + `TechnicalQuoteCart` | ✅ 6/6 capas + 12 variações (18/18 completo) | ABNT NBR 16259 · NBR 6123 · NBR 7199:2025 |
| `05` | Guarda-Corpo de Vidro | `/servicos/guarda-corpo-de-vidro` | `guarda-corpos` | 6 (`05.01`–`05.06`) | Dedicada (Referência-Ouro) + `TechnicalQuoteCart` | ✅ 6/6 capas + 12 variações (18/18 completo) | ABNT NBR 14718 · NBR 7199:2025 (Classe 1) |
| `06` | Portas de Vidro | `/servicos/portas-de-vidro` | `portas` | 16 (`06.01`–`06.16`) | Dedicada Unificada + `TechnicalQuoteCart` | ✅ 16/16 capas + variações principais (29 imagens · `06.17` oculto) | ABNT NBR 7199:2025 · NBR 14698 · NBR 10821 |
| `07` | Janelas e Troca de Vidro | `/servicos/janelas-e-troca-de-vidro` | `janelas` | 18 (`07.01`–`07.18`) | `SpecialtyPageEngine` + `TechnicalQuoteCart` | ✅ 18/18 capas + 6 variações (`07.03`, `07.04`, `07.07`) | ABNT NBR 10821 · NBR 7199:2025 · NBR 6123 |
| `08` | Esquadrias de Alumínio | `/servicos/esquadrias-de-aluminio` | `esquadrias` | 5 (`08.01`–`08.05`) | `SpecialtyPageEngine` + `TechnicalQuoteCart` (Perfis até 12 m) | ✅ 5/5 capas + 4 variações (`08.01`, `08.03`) | ABNT NBR 10821 · NBR 6123 · NBR 7199:2025 |
| `09` | Cobertura de Vidro | `/servicos/cobertura-de-vidro` | `coberturas` | 5 (`09.01`, `09.02`, `09.04`–`09.06`) | `SpecialtyPageEngine` + `TechnicalQuoteCart` | ✅ 5/5 capas + 2 variações (`09.01` · `09.03` oculto) | ABNT NBR 7199:2025 · NBR 6123 (Classe 1) |
| `10` | Divisórias de Vidro | `/servicos/divisorias-de-vidro` | `divisorias` | 7 (`10.01`–`10.07`) | `SpecialtyPageEngine` + `TechnicalQuoteCart` | ✅ 7/7 capas + 4 variações (`10.02`, `10.05`) | ABNT NBR 7199:2025 |
| `11` | Fachadas de Vidro | `/servicos/fachadas-de-vidro` | `fachadas` | 5 (`11.01`–`11.05`) | `SpecialtyPageEngine` + `TechnicalQuoteCart` | ✅ 5/5 capas + 4 variações (`11.01`, `11.02`) | ABNT NBR 7199:2025 · NBR 6123 |
| `12` | Vitrines Comerciais | `/servicos/vitrines-comerciais` | `vitrines` | 6 (`12.01`–`12.06`) | `SpecialtyPageEngine` + `TechnicalQuoteCart` | ✅ 6/6 capas + 4 variações (`12.01`, `12.02`) | ABNT NBR 7199:2025 |
| `13` | Manutenção de Vidros | `/servicos/manutencao-de-vidros` | `manutencao` | 4 (`13.01`–`13.04`) | `SpecialtyPageEngine` (sem simulador) + `MaintenanceQuoteCart` | ✅ 4/4 capas + 4 variações (`13.01`, `13.02`) | ABNT PR 1010 · NBR 7199:2025 |
| `14` | Muro de Vidro | `/servicos/muro-de-vidro` | `muro-de-vidro` | 5 (`14.01`–`14.05`) | `SpecialtyPageEngine` + `TechnicalQuoteCart` | ✅ 5/5 capas + 4 variações (`14.01`, `14.04`) | ABNT NBR 7199:2025 · NBR 6123 |
| `15` | Revestimento em ACM | `/servicos/revestimento-acm` | `acm` | 7 (`15.01`–`15.07`) | `SpecialtyPageEngine` + `TechnicalQuoteCart` | ✅ 7/7 capas + 4 variações (`15.01`, `15.05`) | Normas ABNT e regulatórias aplicáveis |

---

## 4. Histórico de Saneamento & Limpeza de Legados Executada

Todos os **24 artefatos** abaixo foram verificados com **zero referências ativas em produção** antes da remoção:

### 4.1 Documentos e Protótipos Históricos Removidos (6 arquivos)
- `doc/referencias-aistudio/DESIGN_96510c24.md` — Notas antigas superadas pelo Manual V1.1.
- `doc/referencias-aistudio/Paste_December_18__2026_-_12_46AM_a58bb7fc` — Rascunho bruto de especificação.
- `doc/referencias-aistudio/code_b25697a0.html` — Protótipo HTML estático inicial.
- `doc/referencias-aistudio/image_78436b7d.png` — Captura de referência descartada.
- `doc/referencias-aistudio/vidra_aria_lideran_a_df877837.tsx` — Componente monolítico de protótipo inicial.
- `doc/PLANO_MESTRE_E_CHECKLIST.md` — Plano intermediário de handoff (Fases 5–13), 100% concluído e substituído pela suíte documental oficial em `doc/`.

### 4.2 Código Morto, Laboratório e Configurações Obsoletas Removidos (4 arquivos)
- `src/components/ServicePageTemplate.tsx` (605 linhas) — Template legado substituído por `SpecialtyPageEngine.tsx` e páginas dedicadas.
- `src/pages/HomeStudioTest.tsx` + ramificação `/test-home` em `src/App.tsx` — Página experimental restrita a desenvolvimento.
- `tailwind.config.ts` — Configuração legada do Tailwind v3 substituída pelo `@tailwindcss/vite` v4.
- `favicon.ico` (raiz) — Cópia idêntica duplicada de `public/favicon.ico`.

### 4.3 Fotografias Órfãs e Reprovadas Removidas (14 arquivos)
- **2 imagens reprovadas em auditoria visual:** `vitrine_comercial_umuarama_1795653044558.jpg` e `manutencao_vidros_umuarama_1795653044582.jpg`.
- **7 rascunhos antigos de Heroes substituídos pelos 16 Heroes oficiais:** `hero_box_banheiro_1797542786212.jpg`, `hero_fechamento_sacada_1797542788080.jpg`, `hero_home_umuarama_1797542787160.jpg`, `hero_muro_vidro_1797542787158.jpg`, `hero_portas_vidro_1797542785939.jpg`, `hero_portas_vidro_1797549243941.jpg`, `hero_revestimento_acm_1797542787170.jpg`.
- **5 miniaturas antigas de especialidades substituídas por galerias dedicadas:** `box_banheiro_umuarama_1795653031234.jpg`, `divisorias_vidro_umuarama_1795653041281.jpg`, `fachada_vidro_umuarama_1795653043701.jpg`, `fechamento_sacada_umuarama_1795653034821.jpg`, `portas_vidro_umuarama_1795653037657.jpg`.

---

## 5. Conformidade com Governança (Manual V1.1 · Diretriz VL v1.2 · CDC · LGPD)

- [x] **Paleta Azul Institucional V1.0:** `#123B60`, `#45B8E8`, `#343D46`, `#ADB8C2`, `#F5F8FA`, `#FFFFFF` sem tons vermelhos na UI.
- [x] **Compliance ABNT NBR 7199:2025, CDC e LGPD:** Razão social, CNPJ, horários, política de privacidade, preferências de cookies e selos ABNT conferidos em todas as 15 especialidades.
- [x] **Regra dos 2 Pontos Fixos da Nota Técnica:** `<TechnicalDirectiveNotice />` exclusivamente no Orçador e no Rodapé global; demais CTAs com `<CtaMicroLegend />` de 1 linha.
- [x] **Jornada Pública Simplificada + Fluxo Dedicado de Manutenção:** Fluxo direto **Catálogo → Simulador (opcional, omitido em Manutenção 13) → Carrinho / Orçamento (com Cidade/Local da Obra) → WhatsApp oficial**, sem `"Triagem Interna VL-"`.
- [x] **Travas Comerciais, Cadastrais e Normativas:** Sem `"sede própria"`, sem `"estrutura própria"`, sem `"visita gratuita"`, sem marcas de extrusor nos textos públicos, sem `"Automática"` em `12.02`, sem promessa de motorização em `07.17`/`13.04`, e sem selos `"Imagem ilustrativa"` sobre fotografias.
- [x] **Alinhamento & Responsividade Validados:** Rails unificados (`max-w-7xl` Home / `max-w-6xl` 15 especialidades), alvos de toque `>= 40–44px`, cards equalizados e sub-rodapé **ΛMΛRO | PΛRΛCΛ** com folga segura contra elementos flutuantes.
- [x] **SEO & JSON-LD Sincronizados:** Telefone oficial `+55-44-98415-2049`, Razão Social e cobertura regional (Umuarama · Porto Camargo / Icaraíma — PR · Noroeste do PR) unificados em `src/utils/seo.ts`, `index.html` e `src/domain/companyData.ts`.

---

## 6. Backlog Técnico Remanescente para Próxima Fase de Otimização

Os itens abaixo **não impedem operação nem publicação**, estando priorizados em [`doc/PLANO_MELHORIAS_DESIGN_UX_UI.md`](PLANO_MELHORIAS_DESIGN_UX_UI.md) e [`doc/ARQUITETURA_DO_SISTEMA.md`](ARQUITETURA_DO_SISTEMA.md):

1. **Peso de ativos binários e bundle único:** `src/assets/images/` soma `153,46 MB` em JPGs de alta resolução (conversíveis para ~25 MB em WebP), `public/favicon.ico` e `logo-lideranca_f409e4ad.png` pesam `801 KB` cada, e o bundle JS principal tem `1.607 kB` (`432 kB` gzip) por ausência de *code splitting* (`React.lazy`).
2. **Carga duplicada de fontes e tokens residuais:** 6 famílias Google Fonts importadas simultaneamente em `index.html` e `src/index.css`, e `@theme` ainda carrega tokens escuros legados (`#151515` / `#EAEAEA`).
3. **Refinamentos de SEO técnico e roteamento:** `<link rel="canonical">` dinâmico por rota em `src/utils/seo.ts`, `<link rel="icon">` explícito em `index.html` e tela dedicada 404.
4. **Dependências herdadas sem importação ativa:** `motion`, `@google/genai`, `dotenv` e `express` constam em `package.json`, mas não são utilizados pelo cliente SPA.
5. **Complementos fotográficos opcionais (não bloqueantes):** variações extras (`var2`/`var3`) para `02.01`, `02.02`, `03.01`, `03.03`, `07.14` e `09.04`, além da substituição gradual por obras próprias executadas em Umuarama e Porto Camargo.
