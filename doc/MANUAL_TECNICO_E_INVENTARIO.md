# Manual Técnico & Inventário Completo do Projeto — Vidraçaria Liderança (Umuarama-PR)

Este manual consolida as instruções operacionais de desenvolvimento, padrões de governança técnica e compliance (**ABNT NBR 7199:2025 · CDC · LGPD**), a **Relação Oficial de Nomes** (especialidades, rotas, slugs, componentes e variáveis) e o **Inventário Integral do Repositório por Pasta, Subpasta e Arquivo** atualizado em **20/12/2026** (**284 arquivos totais no projeto**: `47` arquivos de código em `src/`, `221` fotografias ativas com **0 imagens órfãs**, `2` ativos em `public/`, `6` documentos oficiais em `doc/` e `8` arquivos na raiz).

---

## 1. Ambiente de Desenvolvimento & Comandos Oficiais

### 1.1 Pré-requisitos
- **Node.js** 20+ ou **Bun** 1.2+ (lockfile oficial: `bun.lock`)
- Navegador moderno (Chrome, Edge, Safari ou Firefox)

### 1.2 Scripts (`package.json`)
| Comando | Equivalente `npm` | Função |
| :--- | :--- | :--- |
| `bun install` | `npm install` | Instala dependências do projeto |
| `bun run dev` | `npm run dev` | Sobe servidor Vite em `http://localhost:3000` (`--host=0.0.0.0`) |
| `bun run lint` | `npm run lint` | Executa checagem estrita de tipos (`tsc --noEmit`) |
| `bun run build` | `npm run build` | Gera o build otimizado de produção em `dist/` |
| `bun run preview` | `npm run preview` | Serve localmente o build gerado em `dist/` |
| `bun run clean` | `npm run clean` | Remove artefatos gerados (`dist/`) |

---

## 2. Governança, Convenções & Guias Operacionais

### 2.1 Regras Inegociáveis do Projeto (Manual V1.1 & Diretriz VL v1.2)
1. **Paleta Oficial V1.0:** `#123B60` (Azul Profundo), `#45B8E8` (Azul Vidro), `#343D46` (Grafite), `#ADB8C2` (Cinza Técnico), `#F5F8FA` (Fundo Suave) e `#FFFFFF` (Branco). **Proibido:** tons vermelhos na UI, caixas `border-l-4` pesadas, pílulas decorativas sobre cards e selos `"Imagem ilustrativa"` sobre fotografias.
2. **Preservação dos 16 Heroes `16:9`:** Nunca remover ou sobrescrever os 16 arquivos `hero_*.jpg` mapeados em `src/domain/specialtyMedia.ts`.
3. **Blindagem de Códigos Ocultos (`ativo: false`):** `06.17` (Portas Automáticas) e `09.03` (Cobertura Retrátil Motorizada) devem permanecer ocultos em catálogo, simulador, menu, rodapé, carrinho e SEO.
4. **Rotas Reais Imutáveis:** Nunca alterar os caminhos `/servicos/*` existentes em `src/App.tsx` e `src/domain/catalogData.ts`. Os slugs curtos do JSON (`box`, `sacadas`, `acm`, etc.) funcionam apenas como referência de dados.
5. **Dados Cadastrais e Terminologia (Single Source of Truth):** Razão social (`31.766.824 Jonathan Haubricht da Silva`), CNPJ (`31.766.824/0001-09`), e-mail, WhatsApp `(44) 98415-2049`, endereço locado (`Loja e oficina na Zona V em Umuarama - PR`, sem `"sede própria"` ou `"estrutura própria"`), horários e normas ABNT são mantidos exclusivamente em `src/domain/companyData.ts`.
6. **Regra dos 2 Pontos Fixos da Nota Técnica:** `<TechnicalDirectiveNotice />` aparece **apenas** no Orçador (`TechnicalQuoteCart` / `MaintenanceQuoteCart`) e no Rodapé global (`Footer.tsx`). Demais CTAs com asterisco exibem apenas `<CtaMicroLegend />` (1 linha).
7. **Jornada Pública Limpa & Especialidade 13 Dedicada:** Não exibir `"Triagem Interna VL-"` nem protocolos `VL-` no site público ou na mensagem de WhatsApp. A Especialidade `13 · Manutenção de Vidros` não renderiza simulador de abertura e utiliza o orçador exclusivo `MaintenanceQuoteCart.tsx`.
8. **LGPD e Assinatura Institucional:** Preservar `LgpdCookieConsent.tsx` (`cookieConsent.ts`), os links `"Política de Privacidade (LGPD)"` e `"Preferências de Cookies"` e o sub-rodapé discreto da consultoria **ΛMΛRO | PΛRΛCΛ** (`(16) 99637-2399`) em `Footer.tsx`.
9. **Alinhamento Responsivo:** Manter `max-w-7xl` nas seções da Home (incluindo `RegionalConversionBanner`) e `max-w-6xl` em todas as seções das 15 páginas de especialidades, com alvos de toque `>= 40–44px` no mobile.

### 2.2 Como Adicionar ou Substituir Fotos de Modelos (Fluxo em 1 Arquivo)
Para as 11 especialidades geridas pelo motor compartilhado (`02`, `03` e `07`–`15`):
1. Salve a imagem `4:3` (preferencialmente WebP otimizado ou JPG limpo sem texto distorcido) em `src/assets/images/` seguindo o padrão:
   - Capa: `<prefixo>_<codigo>_capa.<ext>` (ex.: `acm_1501_capa.webp`)
   - Variações do carrossel: `<prefixo>_<codigo>_var2.<ext>` e `<prefixo>_<codigo>_var3.<ext>`
2. Importe e registre no dicionário `MODEL_MEDIA_REGISTRY` em `src/domain/modelMediaRegistry.ts` informando `coverUrl`, `coverAlt` e (opcionalmente) `extraSlides`.
3. Para as 4 especialidades dedicadas (`01`, `04`, `05`, `06`), registre o import diretamente no bundle da respectiva página em `src/pages/services/<slug>/index.tsx`.
4. Valide sempre com `bun run lint && bun run build`.

### 2.3 Como Atualizar Normas ABNT, Textos da Diretriz VL ou LGPD
- Dados oficiais e textos normativos: `COMPANY_INFO`, `OFFICIAL_TECHNICAL_NOTE_VL`, `CTA_MICRO_LEGEND_VL`, `SPECIALTY_ABNT_NORMS` e `SPECIALTY_EXTRA_FOOTNOTES` em `src/domain/companyData.ts`
- Componentes de exibição normativa: `TechnicalDirectiveNotice` e `CtaMicroLegend` em `src/components/TechnicalDirectiveNotice.tsx`
- Consentimento LGPD e Política de Privacidade: `src/utils/cookieConsent.ts` e `src/components/LgpdCookieConsent.tsx`

---

## 3. Relação Oficial de Nomes (Especialidades · Rotas · Slugs · Componentes · Normas)

| Cód. | Nome Oficial da Especialidade | Rota Real (URL) | Slug JSON (Alias) | Arquivo da Página | Componente Exportado | Prefixo de Mídia | Norma ABNT Oficial |
| :---: | :--- | :--- | :--- | :--- | :--- | :---: | :--- |
| `00` | Home / Catálogo Geral | `/` (ou `/inicio`) | `home` | `src/pages/HomePage.tsx` | `HomePage` | `hero_home_*` | ABNT NBR 7199:2025 · CDC · LGPD |
| `—` | Simulador Interativo | `/simulador` | `simulador` | `src/pages/SimuladorPage.tsx` | `SimuladorPage` | — | Normas das especialidades simuláveis |
| `01` | Box para Banheiro | `/servicos/box-para-banheiro` | `box` | `src/pages/services/box-para-banheiro/index.tsx` | `BoxParaBanheiroPage` | `box_01*` | ABNT NBR 14207 · NBR 7199:2025 |
| `02` | Vidro Temperado | `/servicos/vidro-temperado` | `vidro-temperado` | `src/pages/services/vidro-temperado/index.tsx` | `VidroTemperadoPage` | `vt_02*` | ABNT NBR 7199:2025 |
| `03` | Espelhos Sob Medida | `/servicos/espelhos-sob-medida` | `espelhos` | `src/pages/services/espelhos-sob-medida/index.tsx` | `EspelhosSobMedidaPage` | `espelho_03*` | ABNT NBR 15198 |
| `04` | Fechamento de Sacada | `/servicos/fechamento-de-sacada` | `sacadas` | `src/pages/services/fechamento-de-sacada/index.tsx` | `FechamentoDeSacadaPage` | `sacada_0*` | ABNT NBR 16259 · NBR 6123 · NBR 7199:2025 |
| `05` | Guarda-Corpo de Vidro | `/servicos/guarda-corpo-de-vidro` | `guarda-corpos` | `src/pages/services/guarda-corpo-de-vidro/index.tsx` | `GuardaCorpoDeVidroPage` | `guarda_05*` | ABNT NBR 14718 · NBR 7199:2025 |
| `06` | Portas de Vidro | `/servicos/portas-de-vidro` | `portas` | `src/pages/services/portas-de-vidro/index.tsx` | `PortasDeVidroPage` | `porta_06*` | ABNT NBR 7199:2025 · NBR 14698 · NBR 10821 |
| `07` | Janelas e Troca de Vidro | `/servicos/janelas-e-troca-de-vidro` | `janelas` | `src/pages/services/janelas-e-troca-de-vidro/index.tsx` | `JanelasETrocaDeVidroPage` | `jan_07*` | ABNT NBR 10821 · NBR 7199:2025 · NBR 6123 |
| `08` | Esquadrias de Alumínio | `/servicos/esquadrias-de-aluminio` | `esquadrias` | `src/pages/services/esquadrias-de-aluminio/index.tsx` | `EsquadriasDeAluminioPage` | `esq_08*` | ABNT NBR 10821 · NBR 6123 · NBR 7199:2025 |
| `09` | Cobertura de Vidro | `/servicos/cobertura-de-vidro` | `coberturas` | `src/pages/services/cobertura-de-vidro/index.tsx` | `CoberturaDeVidroPage` | `cob_09*` | ABNT NBR 7199:2025 · NBR 6123 |
| `10` | Divisórias de Vidro | `/servicos/divisorias-de-vidro` | `divisorias` | `src/pages/services/divisorias-de-vidro/index.tsx` | `DivisoriasDeVidroPage` | `div_10*` | ABNT NBR 7199:2025 |
| `11` | Fachadas de Vidro | `/servicos/fachadas-de-vidro` | `fachadas` | `src/pages/services/fachadas-de-vidro/index.tsx` | `FachadasDeVidroPage` | `fac_11*` | ABNT NBR 7199:2025 · NBR 6123 |
| `12` | Vitrines Comerciais | `/servicos/vitrines-comerciais` | `vitrines` | `src/pages/services/vitrines-comerciais/index.tsx` | `VitrinesComerciaisPage` | `vit_12*` | ABNT NBR 7199:2025 |
| `13` | Manutenção de Vidros | `/servicos/manutencao-de-vidros` | `manutencao` | `src/pages/services/manutencao-de-vidros/index.tsx` | `ManutencaoDeVidrosPage` | `man_13*` | ABNT PR 1010 · NBR 7199:2025 |
| `14` | Muro de Vidro | `/servicos/muro-de-vidro` | `muro-de-vidro` | `src/pages/services/muro-de-vidro/index.tsx` | `MuroDeVidroPage` | `muro_14*` | ABNT NBR 7199:2025 · NBR 6123 |
| `15` | Revestimento em ACM | `/servicos/revestimento-acm` | `acm` | `src/pages/services/revestimento-acm/index.tsx` | `RevestimentoAcmPage` | `acm_15*` | Normas ABNT e regulatórias aplicáveis |

---

## 4. Inventário Completo por Pasta, Subpasta e Arquivos (Código, Configs, Docs e Públicos)

### 4.1 Raiz do Repositório (`/` — 8 arquivos)
| Arquivo | Tipo | Tamanho | Linhas | Função / Responsabilidade |
| :--- | :---: | :---: | :---: | :--- |
| `.gitignore` | Config | 0,1 KB | — | Regras de exclusão Git (`node_modules`, `dist`, `.env`, etc.) |
| `README.md` | Doc | ~5 KB | — | Portal principal do repositório com índice de toda a documentação |
| `bun.lock` | Lockfile | 70,6 KB | — | Árvore travada de dependências (Bun) |
| `index.html` | HTML | 2,8 KB | 61 | Documento raiz SPA, meta tags SEO/OG, JSON-LD inicial e Google Fonts |
| `metadata.json` | JSON | 0,4 KB | 7 | Metadados oficiais da aplicação (nome e descrição) |
| `package.json` | JSON | 0,9 KB | 39 | Scripts (`dev`, `build`, `lint`, `preview`) e manifesto de pacotes |
| `tsconfig.json` | JSON | 0,6 KB | 29 | Configuração do compilador TypeScript (`tsc --noEmit`) |
| `vite.config.ts` | TS | 0,7 KB | 23 | Configuração Vite 8 + React plugin + `@tailwindcss/vite` |

### 4.2 Pasta `doc/` (6 Arquivos de Documentação Oficial e Fontes Normativas)
| Arquivo | Tipo | Função / Responsabilidade |
| :--- | :---: | :--- |
| `doc/RELATORIO_STATUS_PROJETO.md` | Markdown | Relatório executivo de status, KPIs atualizados, matriz das 15 especialidades, compliance e saneamento |
| `doc/ARQUITETURA_DO_SISTEMA.md` | Markdown | Documento de arquitetura completa com diagrama em camadas e caminho ponta a ponta (inclui LGPD, Manutenção e Conversão Regional) |
| `doc/PLANO_MELHORIAS_DESIGN_UX_UI.md` | Markdown | Auditoria de Design/UX/UI (6 pilares), entregas consolidadas e matriz priorizada P0/P1/P2 |
| `doc/MANUAL_TECNICO_E_INVENTARIO.md` | Markdown | Este manual operacional com relação nominal e inventário integral de todos os 284 arquivos do projeto |
| `doc/diretriz-observacoes-vl.md` | Markdown | Fonte normativa oficial v1.2 da Diretriz VL, compliance ABNT/CDC/LGPD e Regra dos 2 Pontos Fixos |
| `doc/Cat_logo_Completo_de_Servi_os_e_Produtos_de_Vidro_e_Alum_nio_-_Table_1_6e5e088f.csv` | CSV | Planilha-mãe oficial do catálogo de 120 códigos (`118` ativos + `2` ocultos) (preservado) |

### 4.3 Pasta `public/` e Subpasta `public/assets/aistudio/` (2 arquivos)
| Caminho Completo | Tipo | Tamanho | Função / Responsabilidade |
| :--- | :---: | :---: | :--- |
| `public/favicon.ico` | ICO | 801,1 KB | Ícone do navegador (candidato P0 à otimização `< 15 KB`) |
| `public/assets/aistudio/logo-lideranca_f409e4ad.png` | PNG | 801,1 KB | Logotipo oficial horizontal utilizado em Header, Footer, OG Image e JSON-LD |

### 4.4 Pasta `src/` (Núcleo da Aplicação — 3 arquivos)
| Caminho Completo | Linhas | Tamanho | Símbolos Principais / Função |
| :--- | :---: | :---: | :--- |
| `src/main.tsx` | 6 | 0,2 KB | Bootstrap React (`createRoot` em `#root`) |
| `src/App.tsx` | 185 | 7,6 KB | `App`, `AppRouter` — Roteamento SPA das 15 especialidades + Home + `/simulador` + casca institucional (`Header`, `Footer`, `FloatingWhatsApp`, `LgpdCookieConsent`) |
| `src/index.css` | 81 | 1,9 KB | `@import "tailwindcss"`, tokens `--color-vl-*`, utilitários tipográficos e `@keyframes kenburns` |

### 4.5 Subpasta `src/components/` (14 Componentes Compartilhados)
| Arquivo | Linhas | Tamanho | Símbolos Exportados / Responsabilidade |
| :--- | :---: | :---: | :--- |
| `ArchitecturalIllustration.tsx` | 600 | 24,2 KB | `ArchitecturalIllustration` — Ilustrações arquitetônicas SVG interativas para Home e Box |
| `FloatingWhatsApp.tsx` | 37 | 1,3 KB | `FloatingWhatsApp` — Botão flutuante fixo `"Simular / Orçar"` com ajuste responsivo mobile/desktop |
| `Footer.tsx` | 207 | 9,6 KB | `Footer` — Rodapé institucional com CNPJ/Razão Social, endereço, contatos, links das 15 especialidades, Ponto Fixo #2 da Nota Técnica, links LGPD e sub-rodapé discreto **ΛMΛRO \| PΛRΛCΛ** |
| `Header.tsx` | 306 | 12,5 KB | `Header` — Barra fixa superior com logo aprimorado, mega-menu desktop das 15 especialidades, menu mobile e botão `"Pré-Orçamento"` |
| `LgpdCookieConsent.tsx` | 480 | 21,9 KB | `LgpdCookieConsent` — Banner compacto LGPD (`sm:max-w-[360px]`), modal de Preferências de Cookies e modal de Política de Privacidade |
| `MaintenanceQuoteCart.tsx` | 714 | 30,9 KB | `MaintenanceQuoteCart` — Orçador dedicado exclusivo da Especialidade `13 · Manutenção de Vidros` com ambiente/observação livre, Cidade / Local da Obra e Ponto Fixo #1 da Nota Técnica |
| `ModelTechnicalPreviewSvg.tsx` | 751 | 41,1 KB | `ModelTechnicalPreviewSvg`, `ModelTechnicalCode` — Fallback técnico vetorial `4:3` por código |
| `ModelVariationCarouselModal.tsx` | 677 | 30,1 KB | `ModelVariationCarouselModal`, `CarouselModelItem`, `ModelVariationSlide` — Painel deslizante direito com carrossel `4000ms` `#45B8E8`, pausa explícita e explicação técnica expansível |
| `OpeningEffectsShowcase.tsx` | 401 | 17,7 KB | `OpeningEffectsShowcase` — Vitrine interativa de mecânicas de abertura na Home com seletores alinhados e responsivos |
| `RegionalConversionBanner.tsx` | 137 | 5,7 KB | `RegionalConversionBanner` — Faixa regional de conversão (Umuarama, Porto Camargo / Icaraíma — PR / Rio Paraná e região) com rail configurável (`max-w-7xl` / `max-w-6xl`) |
| `SpecialtyPageEngine.tsx` | 887 | 38,3 KB | `SpecialtyPageEngine` — Motor editorial unificado (`max-w-6xl`) para as 11 especialidades (`02`, `03` e `07`–`15`), omitindo simulador e acionando `MaintenanceQuoteCart` em `13 · Manutenção` |
| `SpecialtyVisualizers.tsx` | 1.477 | 67,1 KB | `SpecialtyKinematicSimulator` — Simulador cinemático parametrizado (modo compacto e tela cheia) |
| `TechnicalDirectiveNotice.tsx` | 83 | 2,2 KB | `TechnicalDirectiveNotice`, `CtaMicroLegend` — Nota Técnica oficial (2 pontos fixos) e micro-legenda discreta de 1 linha |
| `TechnicalQuoteCart.tsx` | 826 | 35,5 KB | `TechnicalQuoteCart` — Orçador multi-itens com validação ABNT, seletor **"Cidade / Local da Obra"**, Ponto Fixo #1 da Nota Técnica e envio WhatsApp |

### 4.6 Subpasta `src/context/` (1 Contexto Global)
| Arquivo | Linhas | Tamanho | Símbolos Exportados / Responsabilidade |
| :--- | :---: | :---: | :--- |
| `QuoteCartContext.tsx` | 212 | 6,2 KB | `QuoteCartProvider`, `useQuoteCart` — Estado global do carrinho, pré-seleção de modelo, `localStorage` e disparo WhatsApp/webhook |

### 4.7 Subpasta `src/domain/` (7 Módulos de Domínio)
| Arquivo | Linhas | Tamanho | Símbolos Exportados / Responsabilidade |
| :--- | :---: | :---: | :--- |
| `abntValidator.ts` | 137 | 4,8 KB | `validateAbntConfiguration`, `calculateEstimatedRange` — Regras dimensionais orientativas e faixa de referência |
| `catalogData.ts` | 2.038 | 102,3 KB | `SERVICES_CATALOG`, `getServiceBySlug` — Catálogo das 15 especialidades, selos ABNT atualizados, metadados, modelos e FAQs |
| `companyData.ts` | 113 | 7,1 KB | `COMPANY_INFO`, `OFFICIAL_TECHNICAL_NOTE_VL`, `CTA_MICRO_LEGEND_VL`, `TECHNICAL_DIRECTIVE_VL`, `ILLUSTRATIVE_IMAGES_NOTE`, `SPECIALTY_ABNT_NORMS`, `SPECIALTY_EXTRA_FOOTNOTES` — Fonte única cadastral e normativa |
| `modelMediaRegistry.ts` | 902 | 45,3 KB | `MODEL_MEDIA_REGISTRY`, `getModelMediaBundle` — Registro central de capas `4:3` e variações das especialidades `02`, `03` e `07`–`15` |
| `specialtyConfigs.ts` | 4.101 | 209,6 KB | `SPECIALTY_PAGE_CONFIGS`, `SpecialtyModelCard` — Fichas técnicas, acabamentos, variantes de simulador e posicionamento real (ex.: esquadrias até 12 m) |
| `specialtyMedia.ts` | 299 | 14,4 KB | `HOME_HERO_MEDIA`, `SPECIALTY_MEDIA_REGISTRY`, `getSpecialtyMedia`, `EDITORIAL_FEATURED_ORDER` — Registro dos 16 Heroes `16:9` e ordem editorial |
| `types.ts` | 182 | 4,1 KB | `ServiceSlug`, `QuoteCartItem`, `ProtocolRecord`, `ConsultantOption`, `FAQItem`, `AbntValidationResult`, etc. |

### 4.8 Subpastas `src/hooks/` e `src/utils/` (4 Módulos Auxiliares)
| Caminho Completo | Linhas | Tamanho | Símbolos Exportados / Responsabilidade |
| :--- | :---: | :---: | :--- |
| `src/hooks/useMobileScrollTrigger.ts` | 115 | 3,4 KB | `useServiceScrollTrigger` — Hook GSAP ScrollTrigger para revelação 3D dos cards respeitando `prefers-reduced-motion` |
| `src/utils/cookieConsent.ts` | 95 | 2,7 KB | `getStoredCookieConsent`, `saveCookieConsent`, `openCookiePreferencesModal`, `openPrivacyPolicyModal` — Persistência LGPD e barramento de eventos dos modais |
| `src/utils/seo.ts` | 103 | 3,1 KB | `applyPageSeo` — Atualização dinâmica de `<title>`, meta tags OG/Twitter e `@graph` JSON-LD com telefone `+55-44-98415-2049`, Razão Social e `areaServed` regional |
| `src/utils/whatsappPayload.ts` | 68 | 2,4 KB | `buildWhatsappN8nPayload`, `buildWhatsappUrl`, `generateProtocolNumber` — Formatação do pedido com Cidade / Local da Obra e link `wa.me` |

### 4.9 Subpasta `src/pages/` e Subpastas `src/pages/services/*` (18 Arquivos de Página)
| Caminho Completo | Linhas | Tamanho | Tipo / Papel |
| :--- | :---: | :---: | :--- |
| `src/pages/HomePage.tsx` | 834 | 38,8 KB | Página Inicial (`/` — rail `max-w-7xl`): Hero + 4 pilares alinhados, busca/filtros (`Fachadas, Coberturas & Segurança`), vitrine 15 especialidades, showcase, portfólio regional, `RegionalConversionBanner` e `TechnicalQuoteCart` |
| `src/pages/SimuladorPage.tsx` | 641 | 28,6 KB | Rota `/simulador`: Estúdio interativo em tela cheia com seletor livre das especialidades |
| `src/pages/services/box-para-banheiro/index.tsx` | 1.557 | 67,5 KB | `01 · Box para Banheiro` — Página dedicada unificada em `max-w-6xl` (18 modelos + 30 fotos locais) |
| `src/pages/services/box-para-banheiro/BoxVisualizerStudio.tsx` | 1.689 | 62,5 KB | Estúdio visual cinemático dedicado de Box para Banheiro (usado em `01` e `/simulador`) |
| `src/pages/services/vidro-temperado/index.tsx` | 13 | 0,4 KB | `02 · Vidro Temperado` — Wrapper `SpecialtyPageEngine` |
| `src/pages/services/espelhos-sob-medida/index.tsx` | 13 | 0,4 KB | `03 · Espelhos Sob Medida` — Wrapper `SpecialtyPageEngine` |
| `src/pages/services/fechamento-de-sacada/index.tsx` | 1.023 | 47,1 KB | `04 · Fechamento de Sacada` — Página dedicada `max-w-6xl` (6 modelos × 3 fotos = 18 fotos locais) |
| `src/pages/services/guarda-corpo-de-vidro/index.tsx` | 1.042 | 48,5 KB | `05 · Guarda-Corpo de Vidro` — Página dedicada Referência-Ouro `max-w-6xl` (6 modelos × 3 fotos = 18 fotos locais) |
| `src/pages/services/portas-de-vidro/index.tsx` | 1.029 | 44,8 KB | `06 · Portas de Vidro` — Página dedicada `max-w-6xl` (16 modelos ativos `06.01`–`06.16`, 29 fotos locais) |
| `src/pages/services/janelas-e-troca-de-vidro/index.tsx` | 13 | 0,4 KB | `07 · Janelas e Troca de Vidro` — Wrapper `SpecialtyPageEngine` |
| `src/pages/services/esquadrias-de-aluminio/index.tsx` | 13 | 0,4 KB | `08 · Esquadrias de Alumínio` — Wrapper `SpecialtyPageEngine` (corte e montagem até 12 m) |
| `src/pages/services/cobertura-de-vidro/index.tsx` | 13 | 0,4 KB | `09 · Cobertura de Vidro` — Wrapper `SpecialtyPageEngine` (`09.03` oculto) |
| `src/pages/services/divisorias-de-vidro/index.tsx` | 13 | 0,4 KB | `10 · Divisórias de Vidro` — Wrapper `SpecialtyPageEngine` |
| `src/pages/services/fachadas-de-vidro/index.tsx` | 13 | 0,4 KB | `11 · Fachadas de Vidro` — Wrapper `SpecialtyPageEngine` |
| `src/pages/services/vitrines-comerciais/index.tsx` | 13 | 0,4 KB | `12 · Vitrines Comerciais` — Wrapper `SpecialtyPageEngine` |
| `src/pages/services/manutencao-de-vidros/index.tsx` | 13 | 0,4 KB | `13 · Manutenção de Vidros` — Wrapper `SpecialtyPageEngine` (sem simulador + `MaintenanceQuoteCart`) |
| `src/pages/services/muro-de-vidro/index.tsx` | 13 | 0,4 KB | `14 · Muro de Vidro` — Wrapper `SpecialtyPageEngine` |
| `src/pages/services/revestimento-acm/index.tsx` | 13 | 0,4 KB | `15 · Revestimento em ACM` — Wrapper `SpecialtyPageEngine` |

---

## 5. Inventário Completo do Acervo Fotográfico (`src/assets/images/` — 221 Arquivos Ativos)

> **Auditoria de Integridade:** 100% dos **221 arquivos** desta pasta estão ativamente importados em código (**0 imagens órfãs**). Peso total bruto em disco: **~153,46 MB** (conversão recomendada para WebP documentada em `doc/PLANO_MELHORIAS_DESIGN_UX_UI.md`).

### 00 · Hero Banners 16:9 (Preservados) (16 arquivos · 12.33 MB)

| Arquivo (`src/assets/images/`) | Relação Nominal (Identificador TS) | Tamanho | Consumido em |
| :--- | :--- | :---: | :--- |
| `hero_acm_1797554004292.jpg` | `heroAcmImg` | 726 KB | `src/domain/specialtyMedia.ts` |
| `hero_box_banheiro_1797554003788.jpg` | `heroBoxBanheiroImg` | 637 KB | `src/domain/specialtyMedia.ts` |
| `hero_cobertura_1797549245031.jpg` | `heroCoberturaImg` | 1073 KB | `src/domain/specialtyMedia.ts` |
| `hero_divisorias_1797555239311.jpg` | `heroDivisoriasImg` | 585 KB | `src/domain/specialtyMedia.ts` |
| `hero_espelhos_1797555243534.jpg` | `heroEspelhosImg` | 591 KB | `src/domain/specialtyMedia.ts` |
| `hero_esquadrias_1797549246675.jpg` | `heroEsquadriasImg` | 869 KB | `src/domain/specialtyMedia.ts` |
| `hero_fachadas_1797554007459.jpg` | `heroFachadasImg` | 696 KB | `src/domain/specialtyMedia.ts` |
| `hero_guarda_corpo_1797549243927.jpg` | `heroGuardaCorpoImg` | 946 KB | `src/domain/specialtyMedia.ts` |
| `hero_home_1797554004831.jpg` | `heroHomeImg` | 896 KB | `src/domain/specialtyMedia.ts` |
| `hero_janelas_1797549244035.jpg` | `heroJanelasImg` | 989 KB | `src/domain/specialtyMedia.ts` |
| `hero_manutencao_1797555242608.jpg` | `heroManutencaoImg` | 532 KB | `src/domain/specialtyMedia.ts` |
| `hero_muros_1797554007103.jpg` | `heroMurosImg` | 845 KB | `src/domain/specialtyMedia.ts` |
| `hero_portas_vidro.jpg` | `heroPortasVidroImg` | 998 KB | `src/domain/specialtyMedia.ts` |
| `hero_sacada_1797554005798.jpg` | `heroSacadaImg` | 731 KB | `src/domain/specialtyMedia.ts` |
| `hero_vidro_temperado_1797549243312.jpg` | `heroVidroTemperadoImg` | 752 KB | `src/domain/specialtyMedia.ts` |
| `hero_vitrines_1797555240886.jpg` | `heroVitrinesImg` | 757 KB | `src/domain/specialtyMedia.ts` |

### 01 · Box para Banheiro (30 arquivos · 19.12 MB)

| Arquivo (`src/assets/images/`) | Relação Nominal (Identificador TS) | Tamanho | Consumido em |
| :--- | :--- | :---: | :--- |
| `box_01_01_1_1797620139235.jpg` | `box0101Capa` | 645 KB | `src/pages/services/box-para-banheiro/index.tsx` |
| `box_01_02_1_1797620141658.jpg` | `box0106Capa` | 673 KB | `src/pages/services/box-para-banheiro/index.tsx` |
| `box_01_03_1_1797620140127.jpg` | `box0112Capa` | 631 KB | `src/pages/services/box-para-banheiro/index.tsx` |
| `box_01_06_1_1797620139697.jpg` | `box0105Capa` | 621 KB | `src/pages/services/box-para-banheiro/index.tsx` |
| `box_01_08_1_1797620141395.jpg` | `box0117Capa` | 613 KB | `src/pages/services/box-para-banheiro/index.tsx` |
| `box_01_14_1_1797620142713.jpg` | `box0115Capa` | 722 KB | `src/pages/services/box-para-banheiro/index.tsx` |
| `box_0101_var2_1797621441193.jpg` | `box0101Var2` | 594 KB | `src/pages/services/box-para-banheiro/index.tsx` |
| `box_0101_var3_1797621442143.jpg` | `box0101Var3` | 747 KB | `src/pages/services/box-para-banheiro/index.tsx` |
| `box_0102_capa_1797621387053.jpg` | `box0102Capa` | 606 KB | `src/pages/services/box-para-banheiro/index.tsx` |
| `box_0103_capa_1797621387411.jpg` | `box0103Capa` | 659 KB | `src/pages/services/box-para-banheiro/index.tsx` |
| `box_0104_capa_1797621387719.jpg` | `box0104Capa` | 720 KB | `src/pages/services/box-para-banheiro/index.tsx` |
| `box_0105_var2_1797621443787.jpg` | `box0105Var2` | 729 KB | `src/pages/services/box-para-banheiro/index.tsx` |
| `box_0105_var3_1797621443160.jpg` | `box0105Var3` | 579 KB | `src/pages/services/box-para-banheiro/index.tsx` |
| `box_0106_var2_1797621444586.jpg` | `box0106Var2` | 637 KB | `src/pages/services/box-para-banheiro/index.tsx` |
| `box_0106_var3_1797621445046.jpg` | `box0106Var3` | 617 KB | `src/pages/services/box-para-banheiro/index.tsx` |
| `box_0107_capa_1797621389869.jpg` | `box0107Capa` | 708 KB | `src/pages/services/box-para-banheiro/index.tsx` |
| `box_0108_capa_1797621390914.jpg` | `box0108Capa` | 568 KB | `src/pages/services/box-para-banheiro/index.tsx` |
| `box_0109_capa_1797621389074.jpg` | `box0109Capa` | 578 KB | `src/pages/services/box-para-banheiro/index.tsx` |
| `box_0110_capa_1797621409937.jpg` | `box0110Capa` | 688 KB | `src/pages/services/box-para-banheiro/index.tsx` |
| `box_0111_capa_1797621411061.jpg` | `box0111Capa` | 626 KB | `src/pages/services/box-para-banheiro/index.tsx` |
| `box_0112_var2_1797621487680.jpg` | `box0112Var2` | 647 KB | `src/pages/services/box-para-banheiro/index.tsx` |
| `box_0112_var3_1797621485364.jpg` | `box0112Var3` | 630 KB | `src/pages/services/box-para-banheiro/index.tsx` |
| `box_0113_capa_1797621411259.jpg` | `box0113Capa` | 646 KB | `src/pages/services/box-para-banheiro/index.tsx` |
| `box_0114_capa_1797621412550.jpg` | `box0114Capa` | 732 KB | `src/pages/services/box-para-banheiro/index.tsx` |
| `box_0115_var2_1797621485859.jpg` | `box0115Var2` | 671 KB | `src/pages/services/box-para-banheiro/index.tsx` |
| `box_0115_var3_1797621487023.jpg` | `box0115Var3` | 630 KB | `src/pages/services/box-para-banheiro/index.tsx` |
| `box_0116_capa_1797621412150.jpg` | `box0116Capa` | 665 KB | `src/pages/services/box-para-banheiro/index.tsx` |
| `box_0117_var2_1797621462701.jpg` | `box0117Var2` | 746 KB | `src/pages/services/box-para-banheiro/index.tsx` |
| `box_0117_var3_1797621486322.jpg` | `box0117Var3` | 629 KB | `src/pages/services/box-para-banheiro/index.tsx` |
| `box_0118_capa_1797621413363.jpg` | `box0118Capa` | 618 KB | `src/pages/services/box-para-banheiro/index.tsx` |

### 02 · Vidro Temperado (5 arquivos · 3.71 MB)

| Arquivo (`src/assets/images/`) | Relação Nominal (Identificador TS) | Tamanho | Consumido em |
| :--- | :--- | :---: | :--- |
| `vidro_temperado_umuarama_1795653032962.jpg` | `vidroTemperadoImg, vt0205Ref` | 969 KB | `src/domain/specialtyMedia.ts`, `src/domain/modelMediaRegistry.ts` |
| `vt_0201_capa_1797622483005.jpg` | `vt0201Capa` | 679 KB | `src/domain/modelMediaRegistry.ts` |
| `vt_0202_capa_1797622484450.jpg` | `vt0202Capa` | 847 KB | `src/domain/modelMediaRegistry.ts` |
| `vt_0203_capa_1797622484762.jpg` | `vt0203Capa` | 584 KB | `src/domain/modelMediaRegistry.ts` |
| `vt_0204_capa_1797622484712.jpg` | `vt0204Capa` | 715 KB | `src/domain/modelMediaRegistry.ts` |

### 03 · Espelhos Sob Medida (5 arquivos · 3.61 MB)

| Arquivo (`src/assets/images/`) | Relação Nominal (Identificador TS) | Tamanho | Consumido em |
| :--- | :--- | :---: | :--- |
| `espelho_0301_capa_1797642067039.jpg` | `espelho0301Capa` | 641 KB | `src/domain/modelMediaRegistry.ts` |
| `espelho_0302_capa_1797642068101.jpg` | `espelho0302Capa` | 782 KB | `src/domain/modelMediaRegistry.ts` |
| `espelho_0304_capa_1797642070704.jpg` | `espelho0304Capa` | 647 KB | `src/domain/modelMediaRegistry.ts` |
| `espelho_0305_capa_1797642071310.jpg` | `espelho0305Capa` | 740 KB | `src/domain/modelMediaRegistry.ts` |
| `espelho_led_umuarama_1795653033556.jpg` | `espelho0303LedRef` | 886 KB | `src/domain/modelMediaRegistry.ts` |

### 04 · Fechamento de Sacada (18 arquivos · 13.93 MB)

| Arquivo (`src/assets/images/`) | Relação Nominal (Identificador TS) | Tamanho | Consumido em |
| :--- | :--- | :---: | :--- |
| `sacada_01_recolhimento_1797566947091.jpg` | `sacada01RecolhimentoImg` | 890 KB | `src/pages/services/fechamento-de-sacada/index.tsx` |
| `sacada_01_unilateral_1797556497049.jpg` | `sacadaUnilateralImg` | 789 KB | `src/pages/services/fechamento-de-sacada/index.tsx` |
| `sacada_01_ventilacao_1797566947907.jpg` | `sacada01VentilacaoImg` | 737 KB | `src/pages/services/fechamento-de-sacada/index.tsx` |
| `sacada_02_bilateral_1797556501570.jpg` | `sacadaBilateralImg` | 781 KB | `src/pages/services/fechamento-de-sacada/index.tsx` |
| `sacada_02_empilhamento_duplo_1797566951009.jpg` | `sacada02EmpilhamentoDuploImg` | 789 KB | `src/pages/services/fechamento-de-sacada/index.tsx` |
| `sacada_02_varanda_gourmet_1797566948608.jpg` | `sacada02VarandaGourmetImg` | 787 KB | `src/pages/services/fechamento-de-sacada/index.tsx` |
| `sacada_03_curva_u_1797567669730.jpg` | `sacada03CurvaUImg` | 855 KB | `src/pages/services/fechamento-de-sacada/index.tsx` |
| `sacada_03_em_l_1797556501214.jpg` | `sacadaEmLImg` | 783 KB | `src/pages/services/fechamento-de-sacada/index.tsx` |
| `sacada_03_quina_aberta_1797567670614.jpg` | `sacada03QuinaAbertaImg` | 855 KB | `src/pages/services/fechamento-de-sacada/index.tsx` |
| `sacada_04_area_gourmet_1797566948521.jpg` | `sacada04AreaGourmetImg` | 900 KB | `src/pages/services/fechamento-de-sacada/index.tsx` |
| `sacada_04_detalhe_trilho_1797566951438.jpg` | `sacada04DetalheTrilhoImg` | 689 KB | `src/pages/services/fechamento-de-sacada/index.tsx` |
| `sacada_04_multitrilhos_1797556500962.jpg` | `sacadaMultitrilhosImg` | 872 KB | `src/pages/services/fechamento-de-sacada/index.tsx` |
| `sacada_05_roldana_aparente_1797567672584.jpg` | `sacada05RoldanaAparenteImg` | 645 KB | `src/pages/services/fechamento-de-sacada/index.tsx` |
| `sacada_05_roldanas_1797556501928.jpg` | `sacadaRoldanasImg` | 663 KB | `src/pages/services/fechamento-de-sacada/index.tsx` |
| `sacada_05_trilho_embutido_1797567672561.jpg` | `sacada05TrilhoEmbutidoImg` | 781 KB | `src/pages/services/fechamento-de-sacada/index.tsx` |
| `sacada_06_cobertura_ampla_1797567675712.jpg` | `sacada06CoberturaAmplaImg` | 852 KB | `src/pages/services/fechamento-de-sacada/index.tsx` |
| `sacada_06_controle_solar_1797567673665.jpg` | `sacada06ControleSolarImg` | 860 KB | `src/pages/services/fechamento-de-sacada/index.tsx` |
| `sacada_06_pe_direito_1797556502193.jpg` | `sacadaPeDireitoImg` | 737 KB | `src/pages/services/fechamento-de-sacada/index.tsx` |

### 05 · Guarda-Corpo de Vidro (19 arquivos · 15.39 MB)

| Arquivo (`src/assets/images/`) | Relação Nominal (Identificador TS) | Tamanho | Consumido em |
| :--- | :--- | :---: | :--- |
| `guarda_05_01_1_1797619098582.jpg` | `guarda0501Img` | 778 KB | `src/pages/services/guarda-corpo-de-vidro/index.tsx` |
| `guarda_05_01_2_1797619317422.jpg` | `guarda0501Img2` | 672 KB | `src/pages/services/guarda-corpo-de-vidro/index.tsx` |
| `guarda_05_01_3_1797619319935.jpg` | `guarda0501Img3` | 840 KB | `src/pages/services/guarda-corpo-de-vidro/index.tsx` |
| `guarda_05_02_1_1797619099509.jpg` | `guarda0502Img` | 874 KB | `src/pages/services/guarda-corpo-de-vidro/index.tsx` |
| `guarda_05_02_2_1797619321123.jpg` | `guarda0502Img2` | 1001 KB | `src/pages/services/guarda-corpo-de-vidro/index.tsx` |
| `guarda_05_02_3_1797619321629.jpg` | `guarda0502Img3` | 794 KB | `src/pages/services/guarda-corpo-de-vidro/index.tsx` |
| `guarda_05_03_1_1797619100280.jpg` | `guarda0503Img` | 926 KB | `src/pages/services/guarda-corpo-de-vidro/index.tsx` |
| `guarda_05_03_2_1797619321223.jpg` | `guarda0503Img2` | 939 KB | `src/pages/services/guarda-corpo-de-vidro/index.tsx` |
| `guarda_05_03_3_1797619321651.jpg` | `guarda0503Img3` | 901 KB | `src/pages/services/guarda-corpo-de-vidro/index.tsx` |
| `guarda_05_04_1_1797619100555.jpg` | `guarda0504Img` | 599 KB | `src/pages/services/guarda-corpo-de-vidro/index.tsx` |
| `guarda_05_04_2_1797619555073.jpg` | `guarda0504Img2` | 677 KB | `src/pages/services/guarda-corpo-de-vidro/index.tsx` |
| `guarda_05_04_3_1797619553255.jpg` | `guarda0504Img3` | 719 KB | `src/pages/services/guarda-corpo-de-vidro/index.tsx` |
| `guarda_05_05_1_1797619102234.jpg` | `guarda0505Img` | 883 KB | `src/pages/services/guarda-corpo-de-vidro/index.tsx` |
| `guarda_05_05_2_1797619554810.jpg` | `guarda0505Img2` | 870 KB | `src/pages/services/guarda-corpo-de-vidro/index.tsx` |
| `guarda_05_05_3_1797619555801.jpg` | `guarda0505Img3` | 934 KB | `src/pages/services/guarda-corpo-de-vidro/index.tsx` |
| `guarda_05_06_1_1797619100971.jpg` | `guarda0506Img` | 609 KB | `src/pages/services/guarda-corpo-de-vidro/index.tsx` |
| `guarda_05_06_2_1797619556965.jpg` | `guarda0506Img2` | 906 KB | `src/pages/services/guarda-corpo-de-vidro/index.tsx` |
| `guarda_05_06_3_1797619556428.jpg` | `guarda0506Img3` | 885 KB | `src/pages/services/guarda-corpo-de-vidro/index.tsx` |
| `guarda_corpo_umuarama_1795653035585.jpg` | `guardaCorpoImg` | 952 KB | `src/domain/specialtyMedia.ts` |

### 06 · Portas de Vidro (29 arquivos · 21.82 MB)

| Arquivo (`src/assets/images/`) | Relação Nominal (Identificador TS) | Tamanho | Consumido em |
| :--- | :--- | :---: | :--- |
| `porta_01_correr_1797557343814.jpg` | `portaCorrerBaseImg` | 822 KB | `src/pages/services/portas-de-vidro/index.tsx` |
| `porta_01_varanda_integrada_1797611604110.jpg` | `porta01VarandaImg` | 848 KB | `src/pages/services/portas-de-vidro/index.tsx` |
| `porta_02_pivotante_1797557344935.jpg` | `portaPivotanteBaseImg` | 736 KB | `src/pages/services/portas-de-vidro/index.tsx` |
| `porta_03_4folhas_central_1797611605753.jpg` | `porta034FolhasImg` | 945 KB | `src/pages/services/portas-de-vidro/index.tsx` |
| `porta_03_giro_1797557346530.jpg` | `portaGiroBaseImg` | 599 KB | `src/pages/services/portas-de-vidro/index.tsx` |
| `porta_04_rolldoor_1797557346388.jpg` | `portaRolldoorBaseImg` | 851 KB | `src/pages/services/portas-de-vidro/index.tsx` |
| `porta_05_esquadria_1797557345998.jpg` | `portaEsquadriaBaseImg` | 862 KB | `src/pages/services/portas-de-vidro/index.tsx` |
| `porta_06_ferragens_1797557347295.jpg` | `portaFerragensImg` | 599 KB | `src/pages/services/portas-de-vidro/index.tsx` |
| `porta_0602_capa_1797621239913.jpg` | `porta0602CapaImg` | 809 KB | `src/pages/services/portas-de-vidro/index.tsx` |
| `porta_0603_var3_1797621268416.jpg` | `porta0603Var3Img` | 747 KB | `src/pages/services/portas-de-vidro/index.tsx` |
| `porta_0604_var2_1797621269550.jpg` | `porta0604Var2Img` | 871 KB | `src/pages/services/portas-de-vidro/index.tsx` |
| `porta_0604_var3_1797621271183.jpg` | `porta0604Var3Img` | 719 KB | `src/pages/services/portas-de-vidro/index.tsx` |
| `porta_0605_capa_1797621243296.jpg` | `porta0605CapaImg` | 797 KB | `src/pages/services/portas-de-vidro/index.tsx` |
| `porta_0606_capa_1797621243324.jpg` | `porta0606CapaImg` | 590 KB | `src/pages/services/portas-de-vidro/index.tsx` |
| `porta_0607_var3_1797621286933.jpg` | `porta0607Var3Img` | 699 KB | `src/pages/services/portas-de-vidro/index.tsx` |
| `porta_0608_capa_1797621243169.jpg` | `porta0608CapaImg` | 784 KB | `src/pages/services/portas-de-vidro/index.tsx` |
| `porta_0609_var3_1797621287440.jpg` | `porta0609Var3Img` | 693 KB | `src/pages/services/portas-de-vidro/index.tsx` |
| `porta_0610_capa_1797621243860.jpg` | `porta0610CapaImg` | 651 KB | `src/pages/services/portas-de-vidro/index.tsx` |
| `porta_0611_var3_1797621289155.jpg` | `porta0611Var3Img` | 715 KB | `src/pages/services/portas-de-vidro/index.tsx` |
| `porta_0612_capa_1797621244994.jpg` | `porta0612CapaImg` | 601 KB | `src/pages/services/portas-de-vidro/index.tsx` |
| `porta_0613_capa_1797621265978.jpg` | `porta0613CapaImg` | 737 KB | `src/pages/services/portas-de-vidro/index.tsx` |
| `porta_0614_var2_1797621289020.jpg` | `porta0614Var2Img` | 852 KB | `src/pages/services/portas-de-vidro/index.tsx` |
| `porta_0614_var3_1797621289048.jpg` | `porta0614Var3Img` | 732 KB | `src/pages/services/portas-de-vidro/index.tsx` |
| `porta_0615_capa_1797621267867.jpg` | `porta0615CapaImg` | 875 KB | `src/pages/services/portas-de-vidro/index.tsx` |
| `porta_0616_capa_1797621267933.jpg` | `porta0616CapaImg` | 858 KB | `src/pages/services/portas-de-vidro/index.tsx` |
| `porta_07_roll_door_inox_1797611604752.jpg` | `porta07RollDoorInoxImg` | 646 KB | `src/pages/services/portas-de-vidro/index.tsx` |
| `porta_09_giro_bandeira_1797611606075.jpg` | `porta09GiroBandeiraImg` | 817 KB | `src/pages/services/portas-de-vidro/index.tsx` |
| `porta_10_pivotante_entrada_1797611605968.jpg` | `porta10PivotanteEntradaImg` | 982 KB | `src/pages/services/portas-de-vidro/index.tsx` |
| `porta_12_camarao_gourmet_1797611606287.jpg` | `porta12CamaraoGourmetImg` | 905 KB | `src/pages/services/portas-de-vidro/index.tsx` |

### 07 · Janelas e Troca de Vidro (25 arquivos · 7.15 MB)

| Arquivo (`src/assets/images/`) | Relação Nominal (Identificador TS) | Tamanho | Consumido em |
| :--- | :--- | :---: | :--- |
| `jan_0701_capa.jpg` | `jan0701Capa` | 136 KB | `src/domain/modelMediaRegistry.ts` |
| `jan_0702_capa.jpg` | `jan0702Capa` | 176 KB | `src/domain/modelMediaRegistry.ts` |
| `jan_0703_capa.jpg` | `jan0703Capa` | 129 KB | `src/domain/modelMediaRegistry.ts` |
| `jan_0703_var2.jpg` | `jan0703Var2` | 171 KB | `src/domain/modelMediaRegistry.ts` |
| `jan_0703_var3.jpg` | `jan0703Var3` | 95 KB | `src/domain/modelMediaRegistry.ts` |
| `jan_0704_capa.jpg` | `jan0704Capa` | 142 KB | `src/domain/modelMediaRegistry.ts` |
| `jan_0704_var2.jpg` | `jan0704Var2` | 151 KB | `src/domain/modelMediaRegistry.ts` |
| `jan_0704_var3.jpg` | `jan0704Var3` | 120 KB | `src/domain/modelMediaRegistry.ts` |
| `jan_0705_capa.jpg` | `jan0705Capa` | 164 KB | `src/domain/modelMediaRegistry.ts` |
| `jan_0706_capa.jpg` | `jan0706Capa` | 125 KB | `src/domain/modelMediaRegistry.ts` |
| `jan_0707_capa.jpg` | `jan0707Capa` | 135 KB | `src/domain/modelMediaRegistry.ts` |
| `jan_0707_var2.jpg` | `jan0707Var2` | 111 KB | `src/domain/modelMediaRegistry.ts` |
| `jan_0707_var3.jpg` | `jan0707Var3` | 91 KB | `src/domain/modelMediaRegistry.ts` |
| `jan_0708_capa.jpg` | `jan0708Capa` | 109 KB | `src/domain/modelMediaRegistry.ts` |
| `jan_0709_capa.jpg` | `jan0709Capa` | 101 KB | `src/domain/modelMediaRegistry.ts` |
| `jan_0710_capa.jpg` | `jan0710Capa` | 111 KB | `src/domain/modelMediaRegistry.ts` |
| `jan_0711_capa.jpg` | `jan0711Capa` | 99 KB | `src/domain/modelMediaRegistry.ts` |
| `jan_0712_capa.jpg` | `jan0712Capa` | 141 KB | `src/domain/modelMediaRegistry.ts` |
| `jan_0713_capa_1797721042482.jpg` | `jan0713Capa` | 777 KB | `src/domain/modelMediaRegistry.ts` |
| `jan_0714_capa.jpg` | `jan0714Capa` | 161 KB | `src/domain/modelMediaRegistry.ts` |
| `jan_0715_capa_1797721042823.jpg` | `jan0715Capa` | 788 KB | `src/domain/modelMediaRegistry.ts` |
| `jan_0716_capa_1797721045054.jpg` | `jan0716Capa` | 772 KB | `src/domain/modelMediaRegistry.ts` |
| `jan_0717_capa_1797721045889.jpg` | `jan0717Capa` | 690 KB | `src/domain/modelMediaRegistry.ts` |
| `jan_0718_capa_1797721047659.jpg` | `jan0718Capa` | 873 KB | `src/domain/modelMediaRegistry.ts` |
| `janelas_vidro_umuarama_1795653038212.jpg` | `janelasVidroImg` | 957 KB | `src/domain/specialtyMedia.ts` |

### 08 · Esquadrias de Alumínio (9 arquivos · 6.47 MB)

| Arquivo (`src/assets/images/`) | Relação Nominal (Identificador TS) | Tamanho | Consumido em |
| :--- | :--- | :---: | :--- |
| `esq_0801_capa.jpg` | `esq0801Capa` | 120 KB | `src/domain/modelMediaRegistry.ts` |
| `esq_0801_var2_1797726795769.jpg` | `esq0801Var2` | 821 KB | `src/domain/modelMediaRegistry.ts` |
| `esq_0801_var3_1797726796789.jpg` | `esq0801Var3` | 774 KB | `src/domain/modelMediaRegistry.ts` |
| `esq_0802_capa_1797721047395.jpg` | `esq0802Capa` | 818 KB | `src/domain/modelMediaRegistry.ts` |
| `esq_0803_capa_1797726797641.jpg` | `esq0803Capa` | 928 KB | `src/domain/modelMediaRegistry.ts` |
| `esq_0803_var2_1797726799403.jpg` | `esq0803Var2` | 852 KB | `src/domain/modelMediaRegistry.ts` |
| `esq_0803_var3_1797726799766.jpg` | `esq0803Var3` | 637 KB | `src/domain/modelMediaRegistry.ts` |
| `esq_0804_capa_1797726802206.jpg` | `esq0804Capa` | 743 KB | `src/domain/modelMediaRegistry.ts` |
| `esquadrias_aluminio_umuarama_1795653039739.jpg` | `esquadriasAluminioImg, esq0805Ref` | 931 KB | `src/domain/specialtyMedia.ts`, `src/domain/modelMediaRegistry.ts` |

### 09 · Cobertura de Vidro (7 arquivos · 5.83 MB)

| Arquivo (`src/assets/images/`) | Relação Nominal (Identificador TS) | Tamanho | Consumido em |
| :--- | :--- | :---: | :--- |
| `cob_0901_var2_1797729978983.jpg` | `cob0901Var2` | 806 KB | `src/domain/modelMediaRegistry.ts` |
| `cob_0901_var3_1797729979968.jpg` | `cob0901Var3` | 712 KB | `src/domain/modelMediaRegistry.ts` |
| `cob_0902_capa_1797729980510.jpg` | `cob0902Capa` | 841 KB | `src/domain/modelMediaRegistry.ts` |
| `cob_0904_capa_1797729983230.jpg` | `cob0904Capa` | 881 KB | `src/domain/modelMediaRegistry.ts` |
| `cob_0905_capa_1797729985320.jpg` | `cob0905Capa` | 736 KB | `src/domain/modelMediaRegistry.ts` |
| `cob_0906_capa_1797729986555.jpg` | `cob0906Capa` | 912 KB | `src/domain/modelMediaRegistry.ts` |
| `cobertura_vidro_umuarama_1795653039448.jpg` | `coberturaVidroImg, cob0901Ref` | 1081 KB | `src/domain/specialtyMedia.ts`, `src/domain/modelMediaRegistry.ts` |

### 10 · Divisórias de Vidro (11 arquivos · 7.29 MB)

| Arquivo (`src/assets/images/`) | Relação Nominal (Identificador TS) | Tamanho | Consumido em |
| :--- | :--- | :---: | :--- |
| `div_1001_capa_1797731000677.jpg` | `div1001Capa` | 664 KB | `src/domain/modelMediaRegistry.ts` |
| `div_1002_capa_1797731001250.jpg` | `div1002Capa` | 696 KB | `src/domain/modelMediaRegistry.ts` |
| `div_1002_var2_1797731271355.jpg` | `div1002Var2` | 722 KB | `src/domain/modelMediaRegistry.ts` |
| `div_1002_var3_1797731273039.jpg` | `div1002Var3` | 611 KB | `src/domain/modelMediaRegistry.ts` |
| `div_1003_capa_1797731002499.jpg` | `div1003Capa` | 647 KB | `src/domain/modelMediaRegistry.ts` |
| `div_1004_capa_1797731005158.jpg` | `div1004Capa` | 664 KB | `src/domain/modelMediaRegistry.ts` |
| `div_1005_capa_1797731005770.jpg` | `div1005Capa` | 638 KB | `src/domain/modelMediaRegistry.ts` |
| `div_1005_var2_1797731273275.jpg` | `div1005Var2` | 716 KB | `src/domain/modelMediaRegistry.ts` |
| `div_1005_var3_1797731275122.jpg` | `div1005Var3` | 589 KB | `src/domain/modelMediaRegistry.ts` |
| `div_1006_capa_1797731006795.jpg` | `div1006Capa` | 718 KB | `src/domain/modelMediaRegistry.ts` |
| `div_1007_capa_1797731271363.jpg` | `div1007Capa` | 803 KB | `src/domain/modelMediaRegistry.ts` |

### 11 · Fachadas de Vidro (9 arquivos · 7.11 MB)

| Arquivo (`src/assets/images/`) | Relação Nominal (Identificador TS) | Tamanho | Consumido em |
| :--- | :--- | :---: | :--- |
| `fac_1101_capa_1797731788131.jpg` | `fac1101Capa` | 961 KB | `src/domain/modelMediaRegistry.ts` |
| `fac_1101_var2_1797732018411.jpg` | `fac1101Var2` | 783 KB | `src/domain/modelMediaRegistry.ts` |
| `fac_1101_var3_1797732020632.jpg` | `fac1101Var3` | 651 KB | `src/domain/modelMediaRegistry.ts` |
| `fac_1102_capa_1797731789922.jpg` | `fac1102Capa` | 857 KB | `src/domain/modelMediaRegistry.ts` |
| `fac_1102_var2_1797732020967.jpg` | `fac1102Var2` | 829 KB | `src/domain/modelMediaRegistry.ts` |
| `fac_1102_var3_1797732021238.jpg` | `fac1102Var3` | 578 KB | `src/domain/modelMediaRegistry.ts` |
| `fac_1103_capa_1797731790149.jpg` | `fac1103Capa` | 819 KB | `src/domain/modelMediaRegistry.ts` |
| `fac_1104_capa_1797731789383.jpg` | `fac1104Capa` | 842 KB | `src/domain/modelMediaRegistry.ts` |
| `fac_1105_capa_1797731790450.jpg` | `fac1105Capa` | 965 KB | `src/domain/modelMediaRegistry.ts` |

### 12 · Vitrines Comerciais (10 arquivos · 7.54 MB)

| Arquivo (`src/assets/images/`) | Relação Nominal (Identificador TS) | Tamanho | Consumido em |
| :--- | :--- | :---: | :--- |
| `vit_1201_capa_1797733348139.jpg` | `vit1201Capa` | 828 KB | `src/domain/modelMediaRegistry.ts` |
| `vit_1201_var2_1797733700363.jpg` | `vit1201Var2` | 662 KB | `src/domain/modelMediaRegistry.ts` |
| `vit_1201_var3_1797733701962.jpg` | `vit1201Var3` | 604 KB | `src/domain/modelMediaRegistry.ts` |
| `vit_1202_capa_1797733350204.jpg` | `vit1202Capa` | 758 KB | `src/domain/modelMediaRegistry.ts` |
| `vit_1202_var2_1797733702743.jpg` | `vit1202Var2` | 782 KB | `src/domain/modelMediaRegistry.ts` |
| `vit_1202_var3_1797733703851.jpg` | `vit1202Var3` | 717 KB | `src/domain/modelMediaRegistry.ts` |
| `vit_1203_capa_1797733350497.jpg` | `vit1203Capa` | 844 KB | `src/domain/modelMediaRegistry.ts` |
| `vit_1204_capa_1797733352677.jpg` | `vit1204Capa` | 873 KB | `src/domain/modelMediaRegistry.ts` |
| `vit_1205_capa_1797733352976.jpg` | `vit1205Capa` | 933 KB | `src/domain/modelMediaRegistry.ts` |
| `vit_1206_capa_1797733354243.jpg` | `vit1206Capa` | 719 KB | `src/domain/modelMediaRegistry.ts` |

### 13 · Manutenção de Vidros (8 arquivos · 5.67 MB)

| Arquivo (`src/assets/images/`) | Relação Nominal (Identificador TS) | Tamanho | Consumido em |
| :--- | :--- | :---: | :--- |
| `man_1301_capa_1797735025975.jpg` | `man1301Capa` | 544 KB | `src/domain/modelMediaRegistry.ts` |
| `man_1301_var2_1797735025852.jpg` | `man1301Var2` | 624 KB | `src/domain/modelMediaRegistry.ts` |
| `man_1301_var3_1797735026795.jpg` | `man1301Var3` | 852 KB | `src/domain/modelMediaRegistry.ts` |
| `man_1302_capa_1797735029139.jpg` | `man1302Capa` | 939 KB | `src/domain/modelMediaRegistry.ts` |
| `man_1302_var2_1797735341964.jpg` | `man1302Var2` | 692 KB | `src/domain/modelMediaRegistry.ts` |
| `man_1302_var3_1797735342542.jpg` | `man1302Var3` | 646 KB | `src/domain/modelMediaRegistry.ts` |
| `man_1303_capa_1797735028269.jpg` | `man1303Capa` | 664 KB | `src/domain/modelMediaRegistry.ts` |
| `man_1304_capa_1797735028622.jpg` | `man1304Capa` | 844 KB | `src/domain/modelMediaRegistry.ts` |

### 14 · Muro de Vidro (9 arquivos · 7.90 MB)

| Arquivo (`src/assets/images/`) | Relação Nominal (Identificador TS) | Tamanho | Consumido em |
| :--- | :--- | :---: | :--- |
| `muro_1401_capa_1797735687124.jpg` | `muro1401Capa` | 939 KB | `src/domain/modelMediaRegistry.ts` |
| `muro_1401_var2_1797735687533.jpg` | `muro1401Var2` | 892 KB | `src/domain/modelMediaRegistry.ts` |
| `muro_1401_var3_1797735688365.jpg` | `muro1401Var3` | 843 KB | `src/domain/modelMediaRegistry.ts` |
| `muro_1402_capa_1797735689880.jpg` | `muro1402Capa` | 1077 KB | `src/domain/modelMediaRegistry.ts` |
| `muro_1404_capa_1797735690458.jpg` | `muro1404Capa` | 977 KB | `src/domain/modelMediaRegistry.ts` |
| `muro_1404_var2_1797736347007.jpg` | `muro1404Var2` | 843 KB | `src/domain/modelMediaRegistry.ts` |
| `muro_1404_var3_1797736346059.jpg` | `muro1404Var3` | 629 KB | `src/domain/modelMediaRegistry.ts` |
| `muro_1405_capa_1797735692188.jpg` | `muro1405Capa` | 908 KB | `src/domain/modelMediaRegistry.ts` |
| `muro_vidro_umuarama_1795653080332.jpg` | `muro1403Ref` | 986 KB | `src/domain/modelMediaRegistry.ts` |

### 15 · Revestimento em ACM (11 arquivos · 8.60 MB)

| Arquivo (`src/assets/images/`) | Relação Nominal (Identificador TS) | Tamanho | Consumido em |
| :--- | :--- | :---: | :--- |
| `acm_1501_var2_1797736962366.jpg` | `acm1501Var2` | 807 KB | `src/domain/modelMediaRegistry.ts` |
| `acm_1501_var3_1797736964554.jpg` | `acm1501Var3` | 695 KB | `src/domain/modelMediaRegistry.ts` |
| `acm_1502_capa_1797736574312.jpg` | `acm1502Capa` | 726 KB | `src/domain/modelMediaRegistry.ts` |
| `acm_1503_capa_1797736575227.jpg` | `acm1503Capa` | 771 KB | `src/domain/modelMediaRegistry.ts` |
| `acm_1504_capa_1797736576685.jpg` | `acm1504Capa` | 834 KB | `src/domain/modelMediaRegistry.ts` |
| `acm_1505_capa_1797736578389.jpg` | `acm1505Capa` | 977 KB | `src/domain/modelMediaRegistry.ts` |
| `acm_1505_var2_1797736965011.jpg` | `acm1505Var2` | 821 KB | `src/domain/modelMediaRegistry.ts` |
| `acm_1505_var3_1797736965039.jpg` | `acm1505Var3` | 662 KB | `src/domain/modelMediaRegistry.ts` |
| `acm_1506_capa_1797736578837.jpg` | `acm1506Capa` | 826 KB | `src/domain/modelMediaRegistry.ts` |
| `acm_1507_capa_1797736579771.jpg` | `acm1507Capa` | 853 KB | `src/domain/modelMediaRegistry.ts` |
| `revestimento_acm_umuarama_1795653079530.jpg` | `acm1501Ref` | 830 KB | `src/domain/modelMediaRegistry.ts` |

