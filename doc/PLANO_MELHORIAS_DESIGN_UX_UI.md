# Plano de Melhorias de Design & UX/UI — Vidraçaria Liderança (Umuarama-PR)

> **Natureza deste documento:** Auditoria técnica, estética e de experiência do usuário baseada no código real em produção após o saneamento da base, alinhada ao **Manual de Identidade Visual v1.0 / V1.1** da Vidraçaria Liderança e às melhores práticas de engenharia de interface (WCAG AA, performance perceptiva e conversão B2C/B2B). **Nenhuma alteração visual foi aplicada nesta etapa**; todas as evoluções estão priorizadas para execução planejada.

---

## 1. Diagnóstico Geral (Forças Atuais vs. Oportunidades)

### O que já está sólido e deve ser preservado
- **Identidade cromática coerente:** Paleta Azul Institucional (`#123B60`), Azul Vidro (`#45B8E8`), Grafite (`#343D46`), Cinza Técnico (`#ADB8C2`) e Fundo Suave (`#F5F8FA`) aplicada sem tons vermelhos ou elementos alarmistas.
- **Padrão editorial consistente nas 15 especialidades:** Breadcrumb limpo, Hero `16:9` preservado, cards horizontais `4:3` empilhados sem filtros escondendo modelos, painel deslizante da direita com carrossel `4000ms` e rodapé normativo `10px` (Diretriz VL).
- **Acervo fotográfico 100% regionalizado:** 118/118 modelos com fotos limpas de arquitetura compatível com Umuarama-PR, sem selos `"Imagem ilustrativa"` sobre as imagens.
- **Simulador integrado sem fricção:** Disponível tanto sob demanda na página da especialidade quanto em modo livre (`/simulador`), sem obrigar o cliente a simular antes de pedir orçamento.

### Principais oportunidades de evolução identificadas
1. **Excesso de fontes carregadas e tokens CSS residuais** prejudicando o tempo de pintura inicial e a unidade tipográfica.
2. **Competição de CTAs e densidade no topo/mobile** (logo + texto triplo em `xl`, botão `Orçamento Rápido` no header + link `Orçamento` na nav + botão flutuante `Simular / Orçar` + botão `Voltar ao topo`).
3. **Peso de carregamento inicial (LCP/TBT)** devido a ativos JPG de ~700–1000 KB, logo/favicon de `801 KB` cada e bundle JS monolítico (`1,58 MB`).
4. **Acessibilidade de teclado, contraste de microtextos em `#45B8E8` e feedback instantâneo de carrinho (`aria-live` / toast)**.
5. **Descoberta rápida de modelos por código ou nome popular** diretamente do topo ou da vitrine, reduzindo cliques até o orçamento.

---

## 2. Auditoria Detalhada por Pilar

### Pilar A — Sistema Tipográfico & Tokens de Design
- **Diagnóstico real (`index.html` e `src/index.css`):**
  - O projeto carrega **6 famílias Google Fonts simultaneamente** (`Inter`, `Space Grotesk`, `Plus Jakarta Sans`, `Manrope`, `Playfair Display` e `JetBrains Mono`), com importações duplicadas entre `<link>` no `index.html` e `@import url(...)` no `src/index.css`.
  - O bloco `@theme` em `src/index.css` ainda define `--color-background: #151515` e `--color-text: #EAEAEA` (resíduo de template escuro), além de manter `html` em `Inter` enquanto classes utilitárias alternam entre `.font-heading`, `.font-manrope`, `.font-lumina` e `.font-editorial`.
- **Melhoria recomendada:**
  - Adotar estritamente a **Regra 2+1**: **1 fonte Display/Títulos** (`Plus Jakarta Sans` 600/700/800), **1 fonte Corpo** (`DM Sans` ou `Plus Jakarta Sans` 400/500) e **1 Monospace tabular** (`JetBrains Mono` 500/600 apenas para códigos `06.07` e dimensões).
  - Remover o `@import` bloqueante de `src/index.css`, mantendo uma única declaração `<link>` otimizada com `display=swap` no `index.html`.
  - Limpar `@theme` em `src/index.css` para refletir oficialmente a Paleta Azul V1.0 (`#FFFFFF`, `#F5F8FA`, `#123B60`, `#45B8E8`, `#343D46`, `#ADB8C2`).

### Pilar B — Contrato de Topo (Header), Mega-Menu & Hierarquia de CTA
- **Diagnóstico real (`src/components/Header.tsx` e `src/components/FloatingWhatsApp.tsx`):**
  - Na largura `xl`, a Zona 1 exibe o logotipo gráfico (`logo-lideranca`) **ao lado de** três linhas adicionais de texto empilhado (`VIDRAÇARIA / LIDERANÇA / TRANSPARÊNCIA QUE TRANSFORMA.`), gerando redundância visual com o próprio logotipo e aumentando a densidade do cabeçalho.
  - Existem **3 acionadores concorrentes para orçamento simultaneamente visíveis**: link `Orçamento` na barra de navegação, botão primário `Orçamento Rápido` no canto direito e botão flutuante fixo `Simular / Orçar` no rodapé direito.
  - O mega-menu `Especialidades` abre ao passar o mouse (`onMouseEnter`) sem atraso de intenção (*hover intent*), podendo abrir acidentalmente quando o usuário move o cursor do topo para o Hero, e não possui fechamento via tecla `Esc` ou navegação por setas.
- **Melhoria recomendada:**
  - Manter a Zona 1 com **marca limpa em linha única** (ou somente logotipo otimizado com altura equilibrada), reservando a tagline *"Transparência que Transforma."* para o Hero e o Rodapé.
  - Eliminar a duplicidade no menu principal: manter `Início`, `Especialidades`, `Simulador`, `Sobre Nós` na Zona 2 e concentrar a ação principal na Zona 3 (`Orçamento (N)` com destaque sutil quando houver itens no carrinho).
  - Converter o mega-menu para abertura intencional (clique + fechamento por `Esc` + suporte a teclado) ou adicionar *hover intent* suave de `150ms`.

### Pilar C — Experiência Mobile, Limite Sticky de 15% & Ergonomia de Toque
- **Diagnóstico real:**
  - Em celulares com tela menor (`360×640px` ou `390×844px`), a soma do cabeçalho fixo (`67px`–`83px`) + botão flutuante inferior (`Simular / Orçar`) + botão `Voltar ao topo` em páginas longas (`01`, `06`, `07`) pode ultrapassar o teto ergonômico de **15% de área ocupada por elementos fixos** e gerar sobreposição no canto inferior direito.
  - O botão flutuante (`FloatingWhatsApp.tsx`) mantém rótulo textual sempre expandido mesmo quando o usuário já está dentro da seção `#orcador-*` ou com o painel deslizante do carrossel aberto.
- **Melhoria recomendada:**
  - Ocultar automaticamente o botão flutuante quando a seção de orçamento (`#orcador-*`) estiver visível na viewport (via `IntersectionObserver`) ou quando o painel deslizante estiver aberto.
  - Coordenar o posicionamento vertical do botão `Voltar ao topo` acima do botão flutuante (ou integrá-lo de forma limpa no rodapé da listagem) garantindo alvos de toque mínimos de `44×44px` sem colisão.
  - Em telas mobile, compactar o cabeçalho para `60px` (`h-15`) mantendo legibilidade e reduzindo a altura sticky total para `< 11%` da tela.

### Pilar D — Jornada de Conversão, Descoberta & Confiança Regional
- **Diagnóstico real (`HomePage.tsx`, `SpecialtyPageEngine.tsx`, `TechnicalQuoteCart.tsx`):**
  - Ao clicar em `Solicitar orçamento*` em um card ou no carrossel, o usuário é rolado até o formulário do orçador com o modelo pré-selecionado, mas não há um **toast discreto de confirmação** indicando *"Modelo 06.07 selecionado no orçador abaixo"* ou *"Item adicionado ao carrinho (2 itens)"*.
  - A Home tem busca por especialidade, mas um cliente que chega buscando um termo técnico ou código específico (ex.: *"maxim-ar"*, *"HSW"*, *"05.01"*, *"roldana aparente"*) ainda não vê resultados diretos em nível de modelo individual a partir da Home.
  - Ao voltar de uma página de especialidade para a Home pelo botão do navegador, o `scrollTo(0, 0)` força o usuário de volta ao topo em vez de preservar a posição na vitrine de especialidades.
- **Melhoria recomendada:**
  - Introduzir feedback visual sutil (`<= 200ms`, `aria-live="polite"`) ao pré-selecionar modelo ou adicionar item ao carrinho, com atalho direto *"Ver meus itens (N)"*.
  - Ampliar a busca da Home para indexar também nomes e códigos dos **118 modelos ativos** (excluindo `06.17` e `09.03`), levando o usuário direto à especialidade/modelo desejado.
  - Adicionar seção de **Provas Reais de Obras em Umuarama** com fotos próprias da Vidraçaria Liderança (quando disponibilizadas pela empresa) posicionada adjacente aos diferenciais institucionais (regra de adjacência prova-promessa).

### Pilar E — Performance Visual, Imagens & Arquitetura de Bundle
- **Diagnóstico real (medido no build atual):**
  - `src/assets/images/` soma **153,5 MB** (221 JPGs, muitos entre `650 KB` e `1.100 KB`).
  - `public/assets/aistudio/logo-lideranca_f409e4ad.png` e `public/favicon.ico` pesam **801 KB cada** (um favicon ideal pesa `< 15 KB` e um logotipo web `< 40 KB`).
  - O JavaScript principal (`dist/assets/index-*.js`) tem **`1.586 kB`** (`427 kB` gzip) porque todas as 15 páginas de serviço, simuladores e metadados são carregados no bundle inicial.
  - Coexistem duas bibliotecas de animação (`framer-motion` e `gsap`).
- **Melhoria recomendada:**
  - **Pipeline de compressão WebP/AVIF:** Converter os 221 ativos `4:3` e `16:9` para `.webp` qualidade `80–82` (largura máx. `1280px` para `4:3` e `1600px` para Heroes), reduzindo o acervo de ~153 MB para **~22–28 MB** (~82% de economia) sem perda visual perceptível.
  - **Otimização imediata da marca e favicon:** Exportar logo em WebP/PNG enxuto (`~25 KB`, dimensões `2x` do uso real) e favicon real multi-resolução (`16/32/48px`, `< 15 KB`) referenciado explicitamente em `<link rel="icon">` no `index.html`.
  - **Code Splitting por rota (`React.lazy` + `Suspense`):** Carregar cada página de especialidade e `/simulador` sob demanda, reduzindo o bundle inicial estimado de `1.586 kB` para **`< 350 kB`** (`< 110 kB` gzip) e adicionando `loading="lazy"` + `decoding="async"` nas imagens abaixo da dobra (mantendo `fetchPriority="high"` exclusivamente no Hero).
  - **Racionalização de animações:** Avaliar substituição do `GSAP ScrollTrigger` (usado hoje apenas para entrada de cards em `useMobileScrollTrigger.ts`) por `IntersectionObserver` nativo + CSS transitions em propriedades de compositor (`transform`, `opacity`), removendo uma biblioteca inteira do bundle.

### Pilar F — Acessibilidade (WCAG AA) & SEO Técnico
- **Diagnóstico real:**
  - `src/utils/seo.ts:41` injeta telefone antigo (`+55-44-99800-8515`) no Schema.org JSON-LD dinâmico, divergindo do telefone oficial `(44) 98415-2049` em `companyData.ts` e `index.html`.
  - `#45B8E8` (Azul Vidro) oferece excelente contraste sobre `#123B60` (Azul Profundo, contraste > 4.6:1 em títulos grandes), mas quando usado como texto pequeno sobre fundo branco (`#FFFFFF`) ou fundo suave (`#F5F8FA`), o contraste cai abaixo de 4.5:1 — nesses pontos, o texto deve usar `#123B60` ou um tom escurecido complementar mantendo `#45B8E8` como superfície de botão/borda/barra de progresso.
  - Faltam `<link rel="canonical">` dinâmico por rota em `src/utils/seo.ts`, `<link rel="icon">` explícito em `index.html` e uma tela dedicada de **Página Não Encontrada (404)** com atalho para o catálogo em vez de cair silenciosamente na Home.

---

## 3. Matriz Priorizada de Melhorias (Impacto × Esforço)

| Prioridade | ID | Melhoria | Pilar | Impacto | Esforço | Critério de Aceite |
| :---: | :---: | :--- | :--- | :---: | :---: | :--- |
| **P0** | `UX-01` | Corrigir telefone JSON-LD em `src/utils/seo.ts` para ler `COMPANY_INFO` + adicionar `<link rel="canonical">` e `<link rel="icon">` | SEO / Dados | Alto | Baixo | Telefone idêntico em `index.html`, `companyData.ts` e JSON-LD de todas as 16 rotas |
| **P0** | `UX-02` | Otimizar `logo-lideranca` (`801 KB → < 35 KB`) e `favicon.ico` (`801 KB → < 15 KB`) | Performance | Alto | Baixo | Redução > 95% no peso de marca/ícone sem perda de nitidez em Retina |
| **P0** | `UX-03` | Consolidar Google Fonts para regra **2+1** e limpar tokens escuros `#151515` em `src/index.css` | Design / Perf | Alto | Baixo | Apenas 2 famílias principais + 1 mono, sem `@import` duplicado no CSS |
| **P0** | `UX-04` | Ocultar botão flutuante `Simular / Orçar` quando `#orcador-*` ou modal estiver aberto + alinhar `Voltar ao topo` no mobile | Mobile UX | Alto | Baixo | Zero sobreposição de botões em `360×640px`; área sticky total `<= 15%` |
| **P1** | `UX-05` | Implementar `React.lazy` + `Suspense` nas 15 rotas de serviço e `/simulador` | Performance | Muito Alto | Médio | Chunk inicial `< 400 kB` no `vite build`, sem aviso de chunk > 500 kB |
| **P1** | `UX-06` | Converter 221 imagens `src/assets/images/` para WebP otimizado + `loading="lazy"` / `fetchPriority="high"` no Hero | Performance | Muito Alto | Médio | Peso total de mídia `< 30 MB` (~80% menor) e LCP mobile `< 2,5s` |
| **P1** | `UX-07` | Refinar Header (remover texto triplo redundante ao lado do logo, eliminar CTA duplicado, teclado/`Esc` no mega-menu) | UX / A11y | Alto | Médio | Top bar limpa em 3 zonas, navegável 100% por teclado |
| **P1** | `UX-08` | Feedback visual (`toast` + `aria-live`) ao pré-selecionar modelo ou adicionar item no carrinho + resumo rápido no modal | Conversão | Alto | Baixo | Confirmação imediata `<= 200ms` sem interromper a navegação |
| **P1** | `UX-09` | Auditar contraste WCAG AA de microtextos `#45B8E8` sobre fundos claros | A11y | Médio | Baixo | 100% dos textos normais com contraste `>= 4.5:1` |
| **P2** | `UX-10` | Expandir busca da Home para incluir os 118 modelos ativos (códigos e nomes populares) | Descoberta | Alto | Médio | Buscar `"06.07"`, `"HSW"` ou `"maxim-ar"` retorna acesso direto ao modelo |
| **P2** | `UX-11` | Substituir GSAP ScrollTrigger por `IntersectionObserver` + CSS compositor-only e remover dependências não usadas (`motion`, `gsap`, `@google/genai`, `dotenv`, `express`) | Arquitetura | Médio | Médio | Menor JS total, zero bibliotecas duplicadas, respeito nativo a `prefers-reduced-motion` |
| **P2** | `UX-12` | Unificar progressivamente `04`, `05` e `06` no `SpecialtyPageEngine` (mantendo customizações de `01 · Box`) + página 404 dedicada | Manutenção | Médio | Alto | Redução de ~3.200 linhas duplicadas e eliminação de *soft-404* |
| **P2** | `UX-13` | Substituição gradual por fotografias reais de obras executadas em Umuarama + variações opcionais (`02`, `03`, `07.14`, `09.04`) | Confiança | Alto | Contínuo | Troca direta via `modelMediaRegistry.ts` mantendo `provenance: 'real-photo'` |

---

## 4. Roteiro Sugerido de Execução (3 Sprints Futuras)

- **Sprint 1 — Higiene de Conversão, Tipografia & SEO (P0 · `UX-01` a `UX-04`):** Correção do telefone JSON-LD, otimização imediata do logo/favicon, consolidação tipográfica 2+1 e ajuste mobile do orçamento sticky.
- **Sprint 2 — Performance de Produção & Acessibilidade (P1 · `UX-05` a `UX-09`):** Code splitting das rotas, conversão do acervo de imagens para WebP, refinamento do Header/mega-menu acessível, feedback `aria-live` no carrinho e auditoria WCAG AA.
- **Sprint 3 — Busca Inteligente & Consolidação Estrutural (P2 · `UX-10` a `UX-13`):** Busca por 118 modelos na Home, simplificação do runtime de animações/dependências, tela 404 dedicada e entrada contínua de fotos reais de obras concluídas em Umuarama.
