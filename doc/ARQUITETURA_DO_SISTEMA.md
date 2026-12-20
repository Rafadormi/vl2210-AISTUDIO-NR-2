# Documento de Arquitetura do Sistema — Vidraçaria Liderança (Umuarama-PR)

Este documento descreve a **arquitetura técnica completa** da aplicação web da **Vidraçaria Liderança**, mapeando todas as camadas, responsabilidades, fronteiras de dados e **todo o caminho de ponta a ponta (End-to-End)** desde a entrada do visitante no navegador até o disparo do orçamento técnico no WhatsApp.

---

## 1. Visão Arquitetural & Stack

A aplicação é uma **Single Page Application (SPA) estática client-side** construída com foco em apresentação arquitetônica, simulação cinemática interativa no navegador e conversão assistida por orçamento multi-itens sem dependência obrigatória de servidor backend.

| Camada | Tecnologia | Função Arquitetural |
| :--- | :--- | :--- |
| **Runtime UI** | React 19 + TypeScript 7 (`strict` via `tsc --noEmit`) | Componentização declarativa e tipagem estrita do domínio |
| **Bundler / Dev** | Vite 8 (`@vitejs/plugin-react`) | Empacotamento estático, resolução de assets com hash e dev server porta 3000 |
| **Estilização** | Tailwind CSS 4 (`@tailwindcss/vite`) | Design system utilitário com tokens CSS da Paleta Azul V1.0 |
| **Movimento & Interação** | Framer Motion + GSAP (`ScrollTrigger`) + Lucide Icons | Transições de página/modal, efeitos 3D no scroll e iconografia funcional |
| **Persistência** | `localStorage` (Context API) | Carrinho de orçamento multi-itens (`vl_umuarama_quote_cart_v1`) |
| **SEO Dinâmico** | DOM Meta Updater + Schema.org JSON-LD (`src/utils/seo.ts`) | Sincronização de `<title>`, OpenGraph, Twitter Cards e `@graph` estruturado |
| **Saída de Conversão** | WhatsApp Deep Link (`https://wa.me/...`) + Webhook n8n opcional | Envio estruturado do projeto sob medida para atendimento comercial |

---

## 2. Diagrama Geral da Arquitetura em Camadas

```text
┌──────────────────────────────────────────────────────────────────────────────┐
│ 1. ENTRADA & BOOTSTRAP WEB                                                   │
│    index.html (SEO base + JSON-LD inicial + Google Fonts + #root)            │
│       └──▶ src/main.tsx (StrictMode + createRoot + index.css)                │
│               └──▶ src/App.tsx                                               │
│                       ├── QuoteCartProvider (estado global + localStorage)   │
│                       └── AppRouter (window.history.pushState / popstate)    │
└───────────────────────────────────────┬──────────────────────────────────────┘
                                        │
                                        ▼
┌──────────────────────────────────────────────────────────────────────────────┐
│ 2. CASCA INSTITUCIONAL PERSISTENTE (LAYOUT SHELL)                            │
│    ├── Header.tsx (Logo · Mega-menu 15 especialidades · /simulador · CTA)    │
│    ├── <main> + Framer Motion AnimatePresence (troca de rota ativa)          │
│    ├── Footer.tsx (Endereço · Contatos · Links 15 especialidades · Diretriz) │
│    └── FloatingWhatsApp.tsx (Atalho flutuante "Simular / Orçar")             │
└───────────────────────────────────────┬──────────────────────────────────────┘
                                        │
             ┌──────────────────────────┼──────────────────────────┐
             ▼                          ▼                          ▼
┌─────────────────────────┐ ┌─────────────────────────┐ ┌──────────────────────┐
│ 3A. PÁGINA INICIAL      │ │ 3B. 15 PÁGINAS DE       │ │ 3C. SIMULADOR        │
│ src/pages/HomePage.tsx  │ │     ESPECIALIDADES      │ │ SimuladorPage.tsx    │
│ • Hero cinemático       │ │                         │ │ • Rota /simulador    │
│ • Busca + filtros       │ │ ├─ 4 Dedicadas:         │ │ • Seletor livre das  │
│   (Casa/Empresas/Estr.) │ │ │  01 Box (Studio)      │ │   15 especialidades  │
│ • Vitrine 15 cards      │ │ │  04 Sacada (18 fotos) │ │ • Reaproveita os     │
│ • OpeningEffectsShowcase│ │ │  05 Guarda-Corpo (*)  │ │   mesmos visuais     │
│ • Portfólio regional    │ │ │  06 Portas (16 sist.) │ │   (zero duplicação)  │
│ • TechnicalQuoteCart    │ │ │                       │ │ • Envia direto ao    │
│ • Diretriz VL           │ │ └─ 11 via Motor Único:  │ │   carrinho/orçamento │
└─────────────────────────┘ │    SpecialtyPageEngine  │ └──────────────────────┘
                            │    (02, 03 e 07 a 15)   │
                            └───────────┬─────────────┘
                                        │
                                        ▼
┌──────────────────────────────────────────────────────────────────────────────┐
│ 4. COMPONENTES DE INTERAÇÃO & VISUALIZAÇÃO (REAPROVEITADOS)                  │
│    ├── ModelVariationCarouselModal.tsx (Painel lateral direito · 4000ms)     │
│    ├── SpecialtyVisualizers.tsx + BoxVisualizerStudio.tsx (Simulador SVG)    │
│    ├── ModelTechnicalPreviewSvg.tsx (Fallback técnico SVG 4:3)               │
│    ├── TechnicalQuoteCart.tsx (Orçador multi-itens + medidas + WhatsApp)     │
│    ├── TechnicalDirectiveNotice.tsx (Rodapé 10px *, **, *** com ABNT)        │
│    └── useMobileScrollTrigger.ts (GSAP ScrollTrigger para entrada dos cards) │
└───────────────────────────────────────┬──────────────────────────────────────┘
                                        │
                                        ▼
┌──────────────────────────────────────────────────────────────────────────────┐
│ 5. CAMADA DE DOMÍNIO & REGISTROS (SINGLE SOURCE OF TRUTH)                    │
│    ├── companyData.ts       → Endereço, WhatsApp, normas ABNT, Diretriz VL   │
│    ├── catalogData.ts       → 15 especialidades, rotas, FAQs, metadados      │
│    ├── specialtyConfigs.ts  → 118+ fichas técnicas, acabamentos, mecânica    │
│    ├── specialtyMedia.ts    → 16 Hero Banners 16:9 + ordem editorial Home    │
│    ├── modelMediaRegistry.ts→ Capas 4:3 e variações (02, 03 e 07 a 15)       │
│    ├── abntValidator.ts     → Validação de dimensões, avisos e faixa base    │
│    └── types.ts             → Contratos TypeScript de todo o domínio         │
└───────────────────────────────────────┬──────────────────────────────────────┘
                                        │
                                        ▼
┌──────────────────────────────────────────────────────────────────────────────┐
│ 6. UTILITÁRIOS & INTEGRAÇÕES DE SAÍDA                                        │
│    ├── src/utils/seo.ts             → Meta tags + JSON-LD (LocalBusiness/FAQ)│
│    ├── src/utils/whatsappPayload.ts → Formatação do pedido + URL wa.me       │
│    └── localStorage / WhatsApp / Webhook n8n (opcional)                      │
└──────────────────────────────────────────────────────────────────────────────┘
```

---

## 3. Todo o Caminho Ponta a Ponta (Fluxos Completos)

### 3.1 Caminho 1 — Inicialização, Roteamento SPA e SEO
1. **Carregamento do Documento (`index.html`):** Define `lang="pt-BR"`, metadados OpenGraph/Twitter, JSON-LD base (`HomeAndConstructionBusiness`), fontes Google e o ponto de montagem `#root`.
2. **Montagem React (`src/main.tsx` → `src/App.tsx`):** Carrega `src/index.css` (Tailwind v4 + tokens `--color-vl-*`) e envolve toda a árvore com `<QuoteCartProvider>`.
3. **Resolução de Rota (`AppRouter` em `src/App.tsx`):**
   - Lê `window.location.pathname` no estado inicial (`/` ou `/inicio` normalizados para `/`).
   - Desativa `window.history.scrollRestoration` automático (`manual`) para controlar a posição de rolagem nas transições.
   - Escuta `popstate` (botões Voltar/Avançar do navegador).
   - `handleNavigate(route)`:
     - Se a rota contém âncora da Home (`/#...` ou `/inicio#...`), navega para `/` se necessário e aplica `scrollIntoView({ behavior: 'smooth' })` no elemento alvo.
     - Caso contrário, atualiza a URL via `window.history.pushState({}, '', normalizedRoute)`, atualiza `currentRoute` e retorna suavemente ao topo.
   - `switch (currentRoute)` resolve exatamente as **15 rotas reais `/servicos/*`**, `/simulador` e fallback para `<HomePage />`.
4. **Atualização de SEO por Página (`src/utils/seo.ts`):**
   - Toda página dispara `applyPageSeo(...)` no `useEffect` de montagem.
   - Atualiza `document.title`, `meta[name="description"]`, `og:*`, `twitter:*` e reescreve `#schema-jsonld` com `@graph` contendo `HomeAndConstructionBusiness`, `Service` (quando em página de especialidade) e `FAQPage` (quando há FAQs).

### 3.2 Caminho 2 — Arquitetura Híbrida das 15 Especialidades (Padrão Unificado de 9 Faixas)
As 15 especialidades em `src/pages/services/<slug>/index.tsx` seguem dois formatos de implementação com **experiência visual unificada**:

- **4 Páginas Dedicadas Especializadas** (arquitetura autônoma com bundles de mídia próprios e controle fino de domínio):
  - `01 · Box para Banheiro` (`box-para-banheiro/index.tsx` + `BoxVisualizerStudio.tsx`) — 18 modelos, 30 fotos locais e estúdio dedicado de box.
  - `04 · Fechamento de Sacada` (`fechamento-de-sacada/index.tsx`) — 6 modelos × 3 fotos = 18 fotos locais completas.
  - `05 · Guarda-Corpo de Vidro` (`guarda-corpo-de-vidro/index.tsx`) — **Referência-Ouro** editorial (6 modelos × 3 fotos = 18 fotos locais completas).
  - `06 · Portas de Vidro` (`portas-de-vidro/index.tsx`) — 16 sistemas ativos (`06.01`–`06.16`), 29 fotos locais, `06.17` estritamente bloqueado.
- **11 Páginas Orientadas a Dados pelo Motor Único (`SpecialtyPageEngine.tsx`):**
  - Cada arquivo `src/pages/services/<slug>/index.tsx` das especialidades `02`, `03` e `07`–`15` é um *thin wrapper* de 13 linhas que delega a renderização completa para `<SpecialtyPageEngine slug="..." onNavigate={onNavigate} />`.

**Fluxo das 9 Faixas renderizadas pelo Motor Unificado (`SpecialtyPageEngine.tsx`):**
```text
[1. Breadcrumb limpo (← Catálogo Geral / Especialidade)]
        │
[2. Hero 16:9 preservado (gradiente #123B60 + H1 branco + subtítulo #45B8E8)]
        │
[3. Lista vertical de Cards Horizontais 4:3 empilhados (sem barra de filtros ocultando modelos)]
    ├── Filtra HIDDEN_MODEL_CODES ('06.17', '09.03')
    ├── Resolve capa 4:3 via getModelMediaBundle(model.code)
    ├── Fallback resiliente via ModelTechnicalPreviewSvg
    ├── Entrada 3D/scroll via useServiceScrollTrigger (GSAP)
    └── Clique no card ─▶ Abre ModelVariationCarouselModal (slide-over da direita)
        │
[4. Simulador Cinemático Compacto Sob Demanda (SpecialtyKinematicSimulator)]
        │
[5. Orçador Multi-Itens na Página (TechnicalQuoteCart)]
        │
[6. Faixa de Processo em 3 Passos ("Seu projeto começa com uma conversa.")]
        │
[7. Banner Institucional Full-Bleed]
        │
[8. Botão discreto "Voltar ao topo" (páginas longas)]
        │
[9. Rodapé de Notas Técnicas 10px (TechnicalDirectiveNotice: *, **, *** + ABNT da especialidade)]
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
                                          Slide 2 = Simulador cinemático interativo
                                          Slide 3 = Ficha técnica ABNT + mecânica (F/M)
```
- **Regra de Bloqueio de Códigos Ocultos:** `HIDDEN_MODEL_CODES = new Set(['06.17', '09.03'])` atua no motor compartilhado e nas páginas dedicadas; ambos os códigos também estão excluídos do `MODEL_MEDIA_REGISTRY`, do `SimuladorPage`, do `Header`, do `Footer` e do `catalogData` público.

### 3.4 Caminho 4 — Painel Deslizante, Carrossel 4s e Simulador Híbrido
1. Ao clicar em qualquer card de modelo, `activeCarouselModel` recebe o `CarouselModelItem` montado com até 3 slides.
2. `ModelVariationCarouselModal.tsx` desliza da direita travando o scroll do `body`, aceitando fechamento por `← Voltar`, tecla `Esc` ou clique no backdrop.
3. O carrossel executa auto-avanço de `4000ms` com barra de progresso `#45B8E8`, pausa por hover (desktop), pausa por toque/arraste horizontal (`touch-action: pan-y`), botão explícito `⏸ Pausar / ▶ Auto` (`>= 40px`), setas e 3 miniaturas clicáveis.
4. O botão explícito **`Ver explicação técnica`** expande detalhes de mecânica (`F` = Fixo, `M` = Móvel, vão livre), norma ABNT e Diretriz VL.
5. O simulador adota **arquitetura híbrida sem duplicação**:
   - **Modo compacto:** embutido nas páginas de especialidade (`SpecialtyVisualizers.tsx` / `BoxVisualizerStudio.tsx`).
   - **Modo tela cheia:** rota `/simulador` (`SimuladorPage.tsx`), permitindo alternar livremente entre todas as 15 especialidades, escolher modelo, acabamento de vidro/perfil e enviar a configuração diretamente para o `QuoteCartContext`.

### 3.5 Caminho 5 — Fluxo de Orçamento Multi-Itens, Validação ABNT e Envio ao WhatsApp
```text
[Botão "Solicitar orçamento*" no Card / Modal / Simulador]
        │  preselectServiceModel(slug, modelName) + scroll para #orcador-*
        ▼
[TechnicalQuoteCart.tsx]
        │  Usuário informa largura (m), altura (m), vidro, cor, acabamento, qtd e notas
        ▼
[src/domain/abntValidator.ts]
        │  • Valida faixa numérica (largura <= 30m, altura <= 20m)
        │  • Aplica regras orientativas (ex.: folga -10mm em box de correr, min 1,10m guarda-corpo)
        │  • Gera avisos obrigatórios e estimativa interna de referência
        ▼
[QuoteCartContext.tsx]
        │  • addItem() adiciona item com ID único ao array `items`
        │  • Sincroniza automaticamente com localStorage (`vl_umuarama_quote_cart_v1`)
        │  • Atualiza contador no Header ("Orçamento Rápido (N)")
        ▼
[Finalização — submitQuoteWithProtocol()]
        │  • buildWhatsappN8nPayload() monta mensagem limpa em texto natural (sem código VL- exposto)
        │  • buildWhatsappUrl() gera link https://wa.me/5544984152049?text=...
        │  • (Opcional) Dispara POST JSON para webhook n8n se configurado
        │  • Limpa o carrinho ativo e exibe confirmação de envio ao cliente
        ▼
[Atendimento Comercial WhatsApp — Vidraçaria Liderança (44) 98415-2049]
```

---

## 4. Análise Crítica da Arquitetura (Pontos Fortes & Dívidas Técnicas)

### 4.1 Pontos Fortes Consolidados
- **Single Source of Truth de Domínio:** Dados institucionais (`companyData.ts`), catálogo (`catalogData.ts`), especificações (`specialtyConfigs.ts`) e mídias (`modelMediaRegistry.ts`) estão bem separados da camada de apresentação.
- **Baixíssimo custo de manutenção para novas fotos:** Adicionar ou trocar fotos em 11 das 15 especialidades exige editar apenas `src/domain/modelMediaRegistry.ts`.
- **Reaproveitamento real do simulador:** Zero duplicação entre páginas de serviço e a rota `/simulador`.
- **Resiliência de mídia:** Todas as tags `<img>` possuem fallback para visualização técnica SVG ou estado controlado (`failedCardImages`), evitando quadros quebrados.

### 4.2 Dívidas Técnicas & Riscos Arquiteturais Identificados
| Severidade | Diagnóstico Arquitetural | Evidência no Código | Impacto |
| :---: | :--- | :--- | :--- |
| **Alta** | **Telefone desatualizado no JSON-LD dinâmico** | `src/utils/seo.ts:41` (`+55-44-99800-8515` fixo) vs. `companyData.ts:10` (`5544984152049`) | Inconsistência de dados estruturados para Google/SEO local |
| **Alta** | **Bundle monolítico sem Code Splitting** | `src/App.tsx` importa estaticamente todas as 15 páginas + `SimuladorPage` (`index.js` = `1.586 kB` / `427 kB` gzip) | Aumento do tempo de parse inicial (TBT/LCP) em redes 4G móveis |
| **Alta** | **Peso total de ativos JPG + PNG/ICO não otimizados** | `src/assets/images/` = `153,5 MB` (221 JPGs) + `logo-lideranca` (`801 KB`) + `favicon.ico` (`801 KB`) | Consumo elevado de banda no primeiro carregamento e deploy |
| **Média** | **Dualidade de motores nas páginas de serviço** | 4 páginas dedicadas (`01`, `04`, `05`, `06` somando ~5.400 linhas) vs. 11 páginas via `SpecialtyPageEngine` | Alterações globais de UI precisam ser replicadas em 5 arquivos |
| **Média** | **Dupla biblioteca de animação** | `framer-motion` + `gsap` (`ScrollTrigger`) coexistem no bundle | Sobreposição de responsabilidade e custo adicional de JS |
| **Média** | **Roteamento manual sem fallback 404 explícito** | `App.tsx` redireciona qualquer URL desconhecida silenciosamente para `<HomePage />` | Risco de *soft-404* em mecanismos de busca |
| **Baixa** | **Dependências herdadas sem uso no cliente** | `motion`, `@google/genai`, `dotenv`, `express` em `package.json` | Aumento desnecessário de `node_modules` e superfície de auditoria |
| **Baixa** | **Referência residual a "gold" no multiplicador interno** | `src/domain/abntValidator.ts:125` (`fl.includes('gold')`) | Embora invisível ao usuário, vale alinhar com nomenclatura genérica VL |

---

## 5. Fronteira Arquitetural para Evolução Futura (Portal Interno / SaaS VL)

A arquitetura atual preserva uma separação limpa entre o **Site Público** e um futuro **Sistema Interno / SaaS de Engenharia e OS**:
- **Site Público (este repositório):** Catálogo arquitetônico, simulação visual educacional, captação estruturada de itens de interesse e encaminhamento ao WhatsApp/webhook. Não expõe protocolo interno `VL-`, não calcula folgas fabris definitivas e não substitui medição *in loco*.
- **Futuro SaaS / Portal Interno (módulo separado):** Receberá o payload JSON já suportado por `QuoteCartContext` (via webhook/API) para abrir Triagem Técnica Interna `VL-`, registrar medidas em milímetros, emitir OS, gerenciar ART/RRT e acompanhar produção e instalação.
