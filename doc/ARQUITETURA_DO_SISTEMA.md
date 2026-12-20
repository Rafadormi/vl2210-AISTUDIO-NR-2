# Documento de Arquitetura do Sistema — Vidraçaria Liderança (Umuarama-PR)

Este documento descreve a **arquitetura técnica completa** da aplicação web da **Vidraçaria Liderança** (`31.766.824 Jonathan Haubricht da Silva` · CNPJ `31.766.824/0001-09`), mapeando todas as camadas, responsabilidades, fronteiras de dados, compliance (**ABNT NBR 7199:2025 · CDC · LGPD**) e **todo o caminho de ponta a ponta (End-to-End)** desde a entrada do visitante no navegador até o disparo do pré-orçamento estruturado no WhatsApp.

---

## 1. Visão Arquitetural & Stack

A aplicação é uma **Single Page Application (SPA) estática client-side** construída com foco em apresentação arquitetônica, simulação cinemática interativa no navegador, conformidade normativa/jurídica e conversão regional assistida (**Umuarama, Porto Camargo / Icaraíma — PR e região**) sem dependência obrigatória de servidor backend.

| Camada | Tecnologia | Função Arquitetural |
| :--- | :--- | :--- |
| **Runtime UI** | React 19 + TypeScript (`strict` via `tsc --noEmit`) | Componentização declarativa e tipagem estrita do domínio |
| **Bundler / Dev** | Vite 8 (`@vitejs/plugin-react`) | Empacotamento estático, resolução de assets com hash e dev server porta 3000 |
| **Estilização** | Tailwind CSS 4 (`@tailwindcss/vite`) | Design system utilitário com tokens CSS da Paleta Azul V1.0 e rails responsivos unificados (`max-w-7xl` Home · `max-w-6xl` Especialidades) |
| **Movimento & Interação** | Framer Motion + GSAP (`ScrollTrigger`) + Lucide Icons | Transições de página/modal, efeitos 3D no scroll e iconografia funcional |
| **Persistência Local** | `localStorage` (Context API + utilitário LGPD) | Carrinho de orçamento multi-itens (`vl_umuarama_quote_cart_v1`) e preferências de consentimento LGPD (`cookieConsent.ts`) |
| **SEO Dinâmico** | DOM Meta Updater + Schema.org JSON-LD (`src/utils/seo.ts`) | Sincronização de `<title>`, OpenGraph, Twitter Cards e `@graph` estruturado (`HomeAndConstructionBusiness`, `Service`, `FAQPage`) |
| **Compliance & Privacidade** | `LgpdCookieConsent.tsx` + `TechnicalDirectiveNotice.tsx` | Gestão LGPD (banner compacto + Política de Privacidade + Preferências) e Regra dos 2 Pontos Fixos da Nota Técnica (ABNT + CDC) |
| **Saída de Conversão** | WhatsApp Deep Link (`https://wa.me/...`) + Webhook n8n opcional | Envio estruturado do projeto (com código oficial e Cidade / Local da Obra) para atendimento comercial |

---

## 2. Diagrama Geral da Arquitetura em Camadas

```text
┌────────────────────────────────────────────────────────────────────────────────┐
│ 1. ENTRADA & BOOTSTRAP WEB                                                     │
│    index.html (SEO base + JSON-LD inicial + Google Fonts + #root)              │
│       └──▶ src/main.tsx (StrictMode + createRoot + index.css)                  │
│               └──▶ src/App.tsx                                                 │
│                       ├── QuoteCartProvider (estado global + localStorage)     │
│                       └── AppRouter (window.history.pushState / popstate)      │
└───────────────────────────────────────┬────────────────────────────────────────┘
                                        │
                                        ▼
┌────────────────────────────────────────────────────────────────────────────────┐
│ 2. CASCA INSTITUCIONAL PERSISTENTE (LAYOUT SHELL)                              │
│    ├── Header.tsx (Logo · Mega-menu 15 especialidades · /simulador ·           │
│    │               Pré-Orçamento)                                              │
│    ├── <main> + Framer Motion AnimatePresence (troca de rota ativa)            │
│    ├── Footer.tsx (Dados cadastrais CNPJ · 15 links · Ponto Fixo #2 da Nota    │
│    │               Técnica · Links LGPD · Sub-rodapé ΛMΛRO | PΛRΛCΛ)           │
│    ├── FloatingWhatsApp.tsx (Atalho flutuante "Simular / Orçar")               │
│    └── LgpdCookieConsent.tsx (Banner compacto LGPD + Modais Privacidade/Prefs) │
└───────────────────────────────────────┬────────────────────────────────────────┘
                                        │
             ┌──────────────────────────┼──────────────────────────┐
             ▼                          ▼                          ▼
┌─────────────────────────┐ ┌─────────────────────────┐ ┌──────────────────────┐
│ 3A. PÁGINA INICIAL      │ │ 3B. 15 PÁGINAS DE       │ │ 3C. SIMULADOR        │
│ src/pages/HomePage.tsx  │ │     ESPECIALIDADES      │ │ SimuladorPage.tsx    │
│ (Rail max-w-7xl)        │ │ (Rail max-w-6xl)        │ │ • Rota /simulador    │
│ • Hero + 4 pilares      │ │ ├─ 4 Dedicadas:         │ │ • Seletor livre das  │
│ • Busca + filtros       │ │ │  01 Box (Studio)      │ │   especialidades     │
│   (Casa / Empresas /    │ │ │  04 Sacada (18 fotos) │ │ • Reaproveita os     │
│    Fachadas, Coberturas │ │ │  05 Guarda-Corpo (*)  │ │   mesmos visuais     │
│    & Segurança)         │ │ │  06 Portas (16 sist.) │ │   (zero duplicação)  │
│ • Vitrine 15 cards      │ │ └─ 11 via Motor Único:  │ │ • Envia direto ao    │
│ • OpeningEffectsShowcase│ │    SpecialtyPageEngine  │ │   carrinho/orçamento │
│ • Portfólio regional    │ │    (02, 03 e 07 a 15)   │ └──────────────────────┘
│ • RegionalConversionBan.│ │    * 13 Manutenção usa  │
│ • TechnicalQuoteCart    │ │      MaintenanceQuoteC. │
│   (Ponto Fixo #1 Nota)  │ │      sem simulador      │
└─────────────────────────┘ └───────────┬─────────────┘
                                        │
                                        ▼
┌────────────────────────────────────────────────────────────────────────────────┐
│ 4. COMPONENTES DE INTERAÇÃO, CONVERSÃO & VISUALIZAÇÃO (REAPROVEITADOS)         │
│    ├── ModelVariationCarouselModal.tsx (Painel lateral direito · 4000ms)       │
│    ├── SpecialtyVisualizers.tsx + BoxVisualizerStudio.tsx (Simulador SVG)      │
│    ├── ModelTechnicalPreviewSvg.tsx (Fallback técnico SVG 4:3)                 │
│    ├── TechnicalQuoteCart.tsx (Orçador multi-itens + Cidade + Ponto Fixo #1)   │
│    ├── MaintenanceQuoteCart.tsx (Orçador exclusivo de Manutenção 13)           │
│    ├── RegionalConversionBanner.tsx (Conversão Umuarama · Porto Camargo/PR)    │
│    ├── TechnicalDirectiveNotice.tsx (+ CtaMicroLegend 1 linha fora dos 2 pts)  │
│    └── useMobileScrollTrigger.ts (GSAP ScrollTrigger para entrada dos cards)   │
└───────────────────────────────────────┬────────────────────────────────────────┘
                                        │
                                        ▼
┌────────────────────────────────────────────────────────────────────────────────┐
│ 5. CAMADA DE DOMÍNIO & REGISTROS (SINGLE SOURCE OF TRUTH)                      │
│    ├── companyData.ts       → CNPJ, Endereço, WhatsApp, normas ABNT, Diretriz  │
│    ├── catalogData.ts       → 15 especialidades, rotas, FAQs, selos ABNT       │
│    ├── specialtyConfigs.ts  → 118+ fichas técnicas, acabamentos, mecânica      │
│    ├── specialtyMedia.ts    → 16 Hero Banners 16:9 + ordem editorial Home      │
│    ├── modelMediaRegistry.ts→ Capas 4:3 e variações (02, 03 e 07 a 15)         │
│    ├── abntValidator.ts     → Validação de dimensões, avisos e faixa base      │
│    └── types.ts             → Contratos TypeScript de todo o domínio           │
└───────────────────────────────────────┬────────────────────────────────────────┘
                                        │
                                        ▼
┌────────────────────────────────────────────────────────────────────────────────┐
│ 6. UTILITÁRIOS & INTEGRAÇÕES DE SAÍDA                                          │
│    ├── src/utils/seo.ts             → Meta tags + JSON-LD (Umuarama/P.Camargo) │
│    ├── src/utils/cookieConsent.ts   → Estado LGPD + eventos de modal           │
│    ├── src/utils/whatsappPayload.ts → Formatação do pedido + Cidade + wa.me    │
│    └── localStorage / WhatsApp / Webhook n8n (opcional)                        │
└────────────────────────────────────────────────────────────────────────────────┘
```

---

## 3. Todo o Caminho Ponta a Ponta (Fluxos Completos)

### 3.1 Caminho 1 — Inicialização, Roteamento SPA, LGPD e SEO
1. **Carregamento do Documento (`index.html`):** Define `lang="pt-BR"`, metadados OpenGraph/Twitter, JSON-LD base (`HomeAndConstructionBusiness`), fontes Google e o ponto de montagem `#root`.
2. **Montagem React (`src/main.tsx` → `src/App.tsx`):** Carrega `src/index.css` (Tailwind v4 + tokens `--color-vl-*`), envolve toda a árvore com `<QuoteCartProvider>` e monta a casca institucional (`Header`, `<main>`, `Footer`, `FloatingWhatsApp` e `LgpdCookieConsent`).
3. **Resolução de Rota (`AppRouter` em `src/App.tsx`):**
   - Lê `window.location.pathname` no estado inicial (`/` ou `/inicio` normalizados para `/`).
   - Desativa `window.history.scrollRestoration` (`manual`) para controle previsível do scroll nas transições.
   - Escuta `popstate` (botões Voltar/Avançar do navegador).
   - `handleNavigate(route)`:
     - Se a rota contém âncora da Home (`/#...` ou `/inicio#...`), navega para `/` se necessário e aplica `scrollIntoView({ behavior: 'smooth' })` no elemento alvo.
     - Caso contrário, atualiza a URL via `window.history.pushState({}, '', normalizedRoute)`, atualiza `currentRoute` e retorna suavemente ao topo.
   - `switch (currentRoute)` resolve exatamente as **15 rotas reais `/servicos/*`**, `/simulador` e fallback para `<HomePage />`.
4. **Atualização de SEO e JSON-LD (`src/utils/seo.ts`):**
   - Toda página dispara `applyPageSeo(...)` no `useEffect` de montagem.
   - Atualiza `document.title`, `meta[name="description"]`, `og:*`, `twitter:*` e reescreve `#schema-jsonld` com `@graph` contendo `HomeAndConstructionBusiness` (com `legalName`, `telephone: '+55-44-98415-2049'`, `email` e `areaServed` incluindo Umuarama - PR, Porto Camargo / Icaraíma - PR / Rio Paraná e Região Noroeste do Paraná), `Service` e `FAQPage`.
5. **Consentimento LGPD (`src/utils/cookieConsent.ts` + `src/components/LgpdCookieConsent.tsx`):**
   - Verifica `localStorage` na inicialização; se pendente, exibe banner compacto (`sm:max-w-[360px]`) sem obstruir a leitura.
   - Os links **"Política de Privacidade (LGPD)"** e **"Preferências de Cookies"** no rodapé disparam eventos customizados que abrem os respectivos modais em qualquer rota.

### 3.2 Caminho 2 — Arquitetura Híbrida das 15 Especialidades (Rail `max-w-6xl` Unificado)
As 15 especialidades em `src/pages/services/<slug>/index.tsx` seguem dois formatos de implementação com **identidade visual, rail `max-w-6xl` e comportamento unificados**:

- **4 Páginas Dedicadas Especializadas** (bundles de mídia próprios e controle fino de domínio):
  - `01 · Box para Banheiro` (`box-para-banheiro/index.tsx` + `BoxVisualizerStudio.tsx`) — 18 modelos, 30 fotos locais, todas as faixas unificadas em `max-w-6xl`.
  - `04 · Fechamento de Sacada` (`fechamento-de-sacada/index.tsx`) — 6 modelos × 3 fotos = 18 fotos locais completas.
  - `05 · Guarda-Corpo de Vidro` (`guarda-corpo-de-vidro/index.tsx`) — **Referência-Ouro** editorial (6 modelos × 3 fotos = 18 fotos locais completas, destaque vidro laminado de segurança Classe 1).
  - `06 · Portas de Vidro` (`portas-de-vidro/index.tsx`) — 16 sistemas ativos (`06.01`–`06.16`), 29 fotos locais, `06.17` bloqueado.
- **11 Páginas Orientadas a Dados pelo Motor Único (`SpecialtyPageEngine.tsx`):**
  - Cada arquivo `src/pages/services/<slug>/index.tsx` das especialidades `02`, `03` e `07`–`15` é um *thin wrapper* de 13 linhas que delega a renderização completa para `<SpecialtyPageEngine slug="..." onNavigate={onNavigate} />`.
  - **Exceção Inteligente da Especialidade `13 · Manutenção de Vidros`:** o motor omite a seção do simulador cinemático (`SpecialtyKinematicSimulator`) e renderiza o orçador especializado `<MaintenanceQuoteCart />` no lugar de `<TechnicalQuoteCart />`.

**Fluxo das Faixas no Motor Unificado (`SpecialtyPageEngine.tsx`):**
```text
[1. Breadcrumb limpo (← Catálogo Geral / Especialidade)]
        │
[2. Hero 16:9 preservado (gradiente #123B60 + H1 branco + subtítulo #45B8E8 + CtaMicroLegend)]
        │
[3. Lista vertical de Cards Horizontais 4:3 empilhados (space-y-5 sm:space-y-6)]
    ├── Filtra HIDDEN_MODEL_CODES ('06.17', '09.03')
    ├── Resolve capa 4:3 via getModelMediaBundle(model.code)
    ├── Fallback resiliente via ModelTechnicalPreviewSvg
    ├── Barra de ação unificada (border-t + min-h-[40px] + CTA #45B8E8 → #123B60)
    ├── Entrada 3D/scroll via useServiceScrollTrigger (GSAP)
    └── Clique no card ─▶ Abre ModelVariationCarouselModal (slide-over da direita)
        │
[4. Simulador Cinemático Compacto Sob Demanda (omitido em 13 · Manutenção)]
        │
[5. Orçador na Página — Ponto Fixo #1 da Nota Técnica]
    ├── Especialidades 01–12, 14–15 ─▶ TechnicalQuoteCart (medidas, vidro, cor, cidade)
    └── Especialidade 13 (Manutenção) ─▶ MaintenanceQuoteCart (serviço, ambiente/observação livre, cidade)
        │
[6. Faixa de Processo em 3 Passos ("Seu projeto começa com uma conversa.")]
        │
[7. Faixa de Conversão Regional (RegionalConversionBanner — Umuarama · Porto Camargo · PR)]
        │
[8. Botão discreto "Voltar ao topo" (páginas longas)]
        │
[9. Rodapé Institucional Global (Footer.tsx) — Ponto Fixo #2 da Nota Técnica + LGPD + ΛMΛRO | PΛRΛCΛ]
```

### 3.3 Caminho 3 — Resolução de Mídias e Blindagem de Modelos Ocultos
```text
Solicitação de imagem da especialidade / modelo
   ├── Hero 16:9 da página ──▶ src/domain/specialtyMedia.ts (SPECIALTY_MEDIA_REGISTRY / HOME_HERO_MEDIA)
   │                            └── 16 arquivos hero_*.jpg importados estaticamente pelo Vite
   │
   └── Fotos 4:3 de modelos:
        ├── Se 01, 04, 05 ou 06 ──▶ Bundles estáticos dentro da própria página dedicada
        └── Se 02, 03 ou 07–15  ──▶ src/domain/modelMediaRegistry.ts (MODEL_MEDIA_REGISTRY)
                                     ├── coverUrl + coverAlt (capa principal 4:3)
                                     ├── extraSlides[] (var2 + var3 para modelos principais ⭐)
                                     └── Se modelo tiver só coverUrl:
                                          Slide 1 = Capa 4:3
                                          Slide 2 = Simulador cinemático interativo (quando aplicável)
                                          Slide 3 = Ficha técnica ABNT + mecânica (F/M)
```
- **Regra de Bloqueio de Códigos Ocultos:** `HIDDEN_MODEL_CODES = new Set(['06.17', '09.03'])` atua no motor compartilhado e nas páginas dedicadas; ambos os códigos também estão excluídos do `MODEL_MEDIA_REGISTRY`, do `SimuladorPage`, do `Header`, do `Footer` e do `catalogData` público.

### 3.4 Caminho 4 — Painel Deslizante, Carrossel 4s e Simulador Híbrido
1. Ao clicar em qualquer card de modelo, `activeCarouselModel` recebe o `CarouselModelItem` montado com até 3 slides.
2. `ModelVariationCarouselModal.tsx` desliza da direita travando o scroll do `body`, aceitando fechamento por `← Voltar`, tecla `Esc` ou clique no backdrop.
3. O carrossel executa auto-avanço de `4000ms` com barra de progresso `#45B8E8`, pausa por hover (desktop), pausa por toque/arraste horizontal (`touch-action: pan-y`), botão explícito `⏸ Pausar / ▶ Auto` (`>= 40px`), setas e 3 miniaturas clicáveis.
4. O botão explícito **`Ver explicação técnica`** expande detalhes de mecânica (`F` = Fixo, `M` = Móvel, vão livre), norma ABNT e Diretriz VL.
5. O simulador adota **arquitetura híbrida sem duplicação**:
   - **Modo compacto:** embutido nas páginas de especialidade (`SpecialtyVisualizers.tsx` / `BoxVisualizerStudio.tsx`), exceto `13 · Manutenção`.
   - **Modo tela cheia:** rota `/simulador` (`SimuladorPage.tsx`), permitindo alternar livremente entre especialidades, testar acabamentos e enviar a configuração diretamente ao `QuoteCartContext`.

### 3.5 Caminho 5 — Fluxo de Orçamento (Padrão e Manutenção), Validação ABNT e Envio ao WhatsApp
```text
[Botão "Solicitar orçamento*" no Card / Modal / Simulador]
        │  preselectServiceModel(slug, modelName) + scroll para #orcador-*
        ▼
┌───────────────────────────────────────┬────────────────────────────────────────┐
│ Fluxo A — Projetos Sob Medida         │ Fluxo B — Manutenção (Especialidade 13)│
│ TechnicalQuoteCart.tsx                │ MaintenanceQuoteCart.tsx               │
│ • Largura, altura, vidro, cor, qtd    │ • Tipo de manutenção (13.01–13.04)     │
│ • Cidade / Local da Obra              │ • Ambiente / Observação livre          │
│ • Validação src/domain/abntValidator  │ • Cidade / Local da Obra               │
│ • Nota Técnica (Ponto Fixo #1)        │ • Nota Técnica (Ponto Fixo #1)         │
└───────────────────┬───────────────────┴────────────────────┬───────────────────┘
                    │                                        │
                    ▼                                        ▼
[QuoteCartContext.tsx — localStorage (`vl_umuarama_quote_cart_v1`) + Contador no Header ("Pré-Orçamento (N)")]
        │
        ▼
[Finalização — submitQuoteWithProtocol()]
        │  • buildWhatsappN8nPayload() monta mensagem natural com itens + Cidade / Local da Obra (sem protocolo VL- público)
        │  • buildWhatsappUrl() gera link https://wa.me/5544984152049?text=...
        │  • (Opcional) Dispara POST JSON para webhook n8n se configurado
        ▼
[Atendimento Comercial WhatsApp — Vidraçaria Liderança (44) 98415-2049]
```

---

## 4. Análise Crítica da Arquitetura (Pontos Fortes & Dívidas Técnicas)

### 4.1 Pontos Fortes Consolidados
- **Single Source of Truth de Domínio e Compliance:** Dados cadastrais (`companyData.ts`), catálogo (`catalogData.ts`), especificações (`specialtyConfigs.ts`), mídias (`modelMediaRegistry.ts`) e política LGPD (`cookieConsent.ts`) são centralizados e desacoplados da camada visual.
- **Arquitetura Limpa de Notas Técnicas:** Regra dos 2 pontos fixos (`TechnicalDirectiveNotice`) + micro-legenda (`CtaMicroLegend`) elimina repetições visuais mantendo 100% de rigor jurídico (ABNT + CDC).
- **Fluxo Sob Medida para Manutenção:** `MaintenanceQuoteCart.tsx` adapta a jornada às particularidades reais de assistência técnica sem forçar medidas irreais ou simulação de abertura.
- **Alinhamento Responsivo Unificado:** Rails consistentes (`max-w-7xl` na Home / `max-w-6xl` nas 15 especialidades), grids `items-stretch` e alvos de toque confortáveis em mobile e desktop.
- **SEO Local Consistente:** Telefone `+55-44-98415-2049`, Razão Social e cobertura **Umuarama + Porto Camargo (Icaraíma — PR / Rio Paraná)** unificados em `seo.ts`, `index.html` e `companyData.ts`.

### 4.2 Dívidas Técnicas & Riscos Arquiteturais Remanescentes
| Severidade | Diagnóstico Arquitetural | Evidência no Código | Impacto |
| :---: | :--- | :--- | :--- |
| **Alta** | **Bundle monolítico sem Code Splitting** | `src/App.tsx` importa estaticamente todas as 15 páginas + `SimuladorPage` (`index.js` = `1.607 kB` / `432 kB` gzip) | Aumento do tempo de parse inicial (TBT/LCP) em redes 4G móveis |
| **Alta** | **Peso total de ativos JPG + PNG/ICO não otimizados** | `src/assets/images/` = `153,46 MB` (221 JPGs) + `logo-lideranca` (`801 KB`) + `favicon.ico` (`801 KB`) | Consumo elevado de banda no primeiro carregamento e deploy |
| **Média** | **Dualidade de motores nas páginas de serviço** | 4 páginas dedicadas (`01`, `04`, `05`, `06`) vs. 11 páginas via `SpecialtyPageEngine` | Alterações globais de UI precisam ser mantidas em 5 arquivos |
| **Média** | **Dupla biblioteca de animação** | `framer-motion` + `gsap` (`ScrollTrigger`) coexistem no bundle | Sobreposição de responsabilidade e custo adicional de JS |
| **Média** | **Roteamento manual sem fallback 404 explícito e sem `<link rel="canonical">`** | `App.tsx` redireciona qualquer URL desconhecida silenciosamente para `<HomePage />`; `seo.ts` não injeta `canonical` | Risco de *soft-404* e sinais canônicos incompletos em SEO |
| **Baixa** | **Dependências herdadas sem uso no cliente** | `motion`, `@google/genai`, `dotenv`, `express` em `package.json` | Aumento desnecessário de `node_modules` e superfície de auditoria |
| **Baixa** | **Referência residual a "gold" no multiplicador interno** | `src/domain/abntValidator.ts` (`fl.includes('gold')`) | Invisível ao usuário, recomendável alinhar com nomenclatura genérica VL |

---

## 5. Fronteira Arquitetural para Evolução Futura (Portal Interno / SaaS VL)

A arquitetura preserva separação limpa entre o **Site Público** e um futuro **Sistema Interno / SaaS de Engenharia e OS**:
- **Site Público (este repositório):** Catálogo arquitetônico, simulação visual educacional, captação estruturada de itens de interesse (com Cidade / Local da Obra) e encaminhamento ao WhatsApp/webhook. Não expõe protocolo interno `VL-`, não calcula folgas fabris definitivas e não substitui medição *in loco*.
- **Futuro SaaS / Portal Interno (módulo separado):** Receberá o payload JSON já suportado por `QuoteCartContext` (via webhook/API) para abrir Triagem Técnica Interna `VL-`, registrar medidas em milímetros, emitir OS, gerenciar ART/RRT e acompanhar corte, montagem e instalação.
