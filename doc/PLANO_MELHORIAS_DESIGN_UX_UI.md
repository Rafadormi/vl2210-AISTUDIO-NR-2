# Plano de Melhorias de Design & UX/UI — Vidraçaria Liderança (Umuarama-PR)

> **Natureza deste documento:** Auditoria técnica, estética e de experiência do usuário atualizada em **20/12/2026** com base no código real em produção, alinhada ao **Manual de Identidade Visual v1.0 / V1.1**, à **Diretriz VL v1.2** e às melhores práticas de engenharia de interface (WCAG AA, performance perceptiva e conversão B2C/B2B). Registra tanto os avanços já consolidados quanto o backlog priorizado (**P0 · P1 · P2**) para as próximas sprints.

---

## 1. Diagnóstico Geral (Forças Consolidadas vs. Próximas Oportunidades)

### O que já está sólido e consolidado em produção
- **Identidade cromática coerente:** Paleta Azul Institucional (`#123B60`), Azul Vidro (`#45B8E8`), Grafite (`#343D46`), Cinza Técnico (`#ADB8C2`) e Fundo Suave (`#F5F8FA`) aplicada sem tons vermelhos ou elementos alarmistas.
- **Alinhamento e ritmo responsivo unificados:** Eixos horizontais alinhados (`max-w-7xl` na Home + `max-w-6xl` nas 15 especialidades incluindo `01 · Box para Banheiro`), grades `items-stretch` com cards de mesma altura, faixa de 4 pilares realinhada em mobile/tablet/desktop, botões full-width confortáveis no mobile (`>= 40–44px`) e folga inferior anti-sobreposição para o botão flutuante `"Simular / Orçar"`.
- **Arquitetura limpa de compliance e privacidade:** Nota Técnica consolidada em apenas **2 pontos fixos por página** (Orçador + Rodapé global) com micro-legenda de 1 linha nos demais CTAs; banner LGPD compacto (`sm:max-w-[360px]`) com modais de Política de Privacidade e Preferências de Cookies no rodapé.
- **Conversão regional e jornada sob medida:** Faixa regional dedicada para **Umuarama, Porto Camargo (Icaraíma — PR / Rio Paraná) e região**, seletor **"Cidade / Local da Obra"** nos orçadores, fluxo exclusivo de manutenção (`MaintenanceQuoteCart`) sem simulador na Especialidade 13, botão `"Pré-Orçamento"` no Header e selo `"Assistência Técnica"` no Card 13.
- **SEO & Dados Cadastrais sincronizados:** Telefone `+55-44-98415-2049`, Razão Social, CNPJ e cobertura regional unificados em `src/utils/seo.ts`, `index.html` e `src/domain/companyData.ts`.

### Principais oportunidades remanescentes para os próximos ciclos
1. **Peso de carregamento inicial (LCP/TBT):** ativos JPG de ~650–1.100 KB (`153,46 MB` total), logo/favicon de `801 KB` cada e bundle JS monolítico (`1.607 kB` / `432 kB` gzip).
2. **Excesso de fontes carregadas e tokens CSS residuais** (`6` famílias Google Fonts duplicadas entre `index.html` e `src/index.css`, além de tokens escuros `#151515` / `#EAEAEA` no `@theme`).
3. **Densidade do cabeçalho desktop e controle contextual do botão flutuante:** texto triplo ao lado do logo em `xl`, abertura imediata por hover no mega-menu e ocultação automática do botão flutuante quando `#orcador-*` está visível na tela.
4. **Acessibilidade de teclado, contraste de microtextos em `#45B8E8` sobre fundos claros e feedback instantâneo de carrinho (`toast` / `aria-live`).**
5. **Descoberta direta em nível de modelo na busca da Home** (buscar `"06.07"`, `"HSW"` ou `"maxim-ar"` indo direto ao modelo desejado).

---

## 2. Auditoria Detalhada por Pilar

### Pilar A — Sistema Tipográfico & Tokens de Design
- **Diagnóstico real (`index.html` e `src/index.css`):**
  - O projeto ainda carrega **6 famílias Google Fonts simultaneamente** (`Inter`, `Space Grotesk`, `Plus Jakarta Sans`, `Manrope`, `Playfair Display` e `JetBrains Mono`), com importações duplicadas entre `<link>` no `index.html` e `@import url(...)` no `src/index.css`.
  - O bloco `@theme` em `src/index.css` ainda mantém `--color-background: #151515` e `--color-text: #EAEAEA` (resíduo de template escuro).
- **Melhoria recomendada:**
  - Adotar estritamente a **Regra 2+1**: **1 fonte Display/Títulos** (`Plus Jakarta Sans` 600/700/800), **1 fonte Corpo** (`DM Sans` ou `Plus Jakarta Sans` 400/500) e **1 Monospace tabular** (`JetBrains Mono` 500/600 apenas para códigos e dimensões).
  - Remover o `@import` bloqueante de `src/index.css`, mantendo uma única declaração `<link>` otimizada com `display=swap` no `index.html`.
  - Limpar `@theme` em `src/index.css` para refletir oficialmente a Paleta Azul V1.0.

### Pilar B — Contrato de Topo (Header), Mega-Menu & Hierarquia de CTA
- **Status atual:** O logo teve nitidez/legibilidade aprimoradas, o espaçamento mobile (`360px+`) foi ajustado e o botão superior direito foi padronizado como **`Pré-Orçamento`**.
- **Oportunidades remanescentes (`Header.tsx`):**
  - Em `xl`, a Zona 1 ainda exibe o logotipo gráfico ao lado de três linhas adicionais de texto empilhado (`VIDRAÇARIA / LIDERANÇA / TRANSPARÊNCIA QUE TRANSFORMA.`).
  - O mega-menu `Especialidades` abre por `onMouseEnter` sem *hover intent* (`150ms`) e não possui fechamento via tecla `Esc` ou navegação por setas.
- **Melhoria recomendada:**
  - Simplificar a Zona 1 para marca limpa em linha única (reservando a tagline para Hero/Rodapé) e adicionar abertura intencional + suporte completo a teclado (`Esc` / `ArrowKeys`) no mega-menu.

### Pilar C — Experiência Mobile, Limite Sticky de 15% & Ergonomia de Toque
- **Status atual:** Corrigida a sobreposição do botão flutuante `"Simular / Orçar"` sobre a faixa de 4 pilares pós-Hero e sobre o sub-rodapé **ΛMΛRO | PΛRΛCΛ** (`pb-24 sm:pb-20`), todos os CTAs mobile possuem altura mínima de `40–44px` e largura equilibrada (`w-full sm:w-auto`), e o banner LGPD foi compactado (`sm:max-w-[360px]`).
- **Oportunidades remanescentes:**
  - Ocultar automaticamente `FloatingWhatsApp.tsx` quando `#orcador-*` estiver visível na viewport (via `IntersectionObserver`) ou quando o painel deslizante do carrossel estiver aberto.
  - Coordenar a posição vertical do botão `Voltar ao topo` em páginas longas (`01`, `06`, `07`) acima do botão flutuante no mobile.

### Pilar D — Jornada de Conversão, Descoberta & Confiança Regional
- **Status atual:** A confiança regional foi reforçada com `RegionalConversionBanner.tsx` (Umuarama, Porto Camargo / Rio Paraná e região), seletor **"Cidade / Local da Obra"** nos orçadores e fluxo dedicado de manutenção (`MaintenanceQuoteCart.tsx`).
- **Oportunidades remanescentes:**
  - Introduzir feedback visual sutil (`toast` `<= 200ms`, `aria-live="polite"`) ao pré-selecionar modelo ou adicionar item ao carrinho.
  - Expandir a busca da Home para indexar também os códigos e nomes dos **118 modelos ativos** (excluindo `06.17` e `09.03`).
  - Substituir gradualmente imagens de referência por fotografias reais de obras concluídas em Umuarama e Porto Camargo conforme acervo próprio da VL.

### Pilar E — Performance Visual, Imagens & Arquitetura de Bundle
- **Diagnóstico real (medido no build atual):**
  - `src/assets/images/` soma **153,46 MB** (221 JPGs).
  - `public/assets/aistudio/logo-lideranca_f409e4ad.png` e `public/favicon.ico` pesam **801,1 KB cada**.
  - `dist/assets/index-*.js` tem **`1.607 kB`** (`432 kB` gzip) e `dist/assets/index-*.css` tem **`66,57 kB`** (`11,50 kB` gzip).
- **Melhoria recomendada:**
  - Converter os 221 ativos para **WebP** qualidade `80–82` (~82% de redução, para `< 30 MB`) + `loading="lazy"` abaixo da dobra e `fetchPriority="high"` no Hero.
  - Exportar logo em WebP/PNG enxuto (`< 35 KB`) e favicon multi-resolução real (`< 15 KB`) com `<link rel="icon">` explícito no `index.html`.
  - Aplicar **Code Splitting (`React.lazy` + `Suspense`)** nas 15 rotas de serviço e `/simulador`, reduzindo o chunk inicial para `< 400 kB`.
  - Avaliar substituição do `GSAP ScrollTrigger` por `IntersectionObserver` + CSS transitions compositor-only.

### Pilar F — Acessibilidade (WCAG AA) & SEO Técnico
- **Status atual:** Telefone no JSON-LD corrigido (`+55-44-98415-2049`), `legalName`, `email` e `areaServed` regional sincronizados em `src/utils/seo.ts`.
- **Oportunidades remanescentes:**
  - Auditar microtextos em `#45B8E8` sobre fundos claros (`#FFFFFF` / `#F5F8FA`) garantindo contraste `>= 4.5:1` (usando `#123B60` para textos pequenos sobre claro).
  - Adicionar `<link rel="canonical">` dinâmico por rota em `src/utils/seo.ts`, `<link rel="icon">` explícito em `index.html` e tela dedicada de **Página Não Encontrada (404)**.

---

## 3. Matriz Priorizada de Melhorias (Impacto × Esforço)

| Prioridade | ID | Status | Melhoria | Pilar | Impacto | Esforço | Critério de Aceite |
| :---: | :---: | :---: | :--- | :--- | :---: | :---: | :--- |
| ~~P0~~ | `UX-00` | ✅ **Concluído** | Corrigir telefone JSON-LD em `seo.ts` (`+55-44-98415-2049`), eliminar repetição da Nota Técnica (2 pontos fixos), adequar terminologia VL/LGPD/CDC e unificar alinhamento/espaçamento mobile e desktop | Compliance / UX | Muito Alto | Médio | Validado em produção e build `0` erros |
| **P0** | `UX-01` | Pendente | Adicionar `<link rel="canonical">` dinâmico em `src/utils/seo.ts` e `<link rel="icon">` explícito em `index.html` | SEO Técnico | Médio | Baixo | Canonical único e favicon carregado em todas as 16 rotas |
| **P0** | `UX-02` | Pendente | Otimizar `logo-lideranca` (`801 KB → < 35 KB`) e `favicon.ico` (`801 KB → < 15 KB`) | Performance | Alto | Baixo | Redução > 95% no peso de marca/ícone sem perda de nitidez |
| **P0** | `UX-03` | Pendente | Consolidar Google Fonts para regra **2+1** e limpar tokens escuros `#151515` em `src/index.css` | Design / Perf | Alto | Baixo | 2 famílias principais + 1 mono, sem `@import` duplicado no CSS |
| **P0** | `UX-04` | Pendente | Ocultar `FloatingWhatsApp` via `IntersectionObserver` quando `#orcador-*` ou modal estiver aberto + coordenar `Voltar ao topo` no mobile | Mobile UX | Alto | Baixo | Área sticky total `<= 15%` e zero competição visual no orçador |
| **P1** | `UX-05` | Pendente | Implementar `React.lazy` + `Suspense` nas 15 rotas de serviço e `/simulador` | Performance | Muito Alto | Médio | Chunk inicial `< 400 kB` no `vite build`, sem aviso > 500 kB |
| **P1** | `UX-06` | Pendente | Converter 221 imagens `src/assets/images/` para WebP otimizado + `loading="lazy"` / `fetchPriority="high"` no Hero | Performance | Muito Alto | Médio | Peso total de mídia `< 30 MB` (~80% menor) e LCP mobile `< 2,5s` |
| **P1** | `UX-07` | Pendente | Refinar Header desktop (simplificar texto triplo em `xl` e adicionar teclado/`Esc` + *hover intent* no mega-menu) | UX / A11y | Alto | Médio | Top bar limpa em 3 zonas, navegável 100% por teclado |
| **P1** | `UX-08` | Pendente | Feedback visual (`toast` + `aria-live="polite"`) ao pré-selecionar modelo ou adicionar item ao carrinho | Conversão | Alto | Baixo | Confirmação imediata `<= 200ms` sem interromper a navegação |
| **P1** | `UX-09` | Pendente | Auditar contraste WCAG AA de microtextos `#45B8E8` sobre fundos claros | A11y | Médio | Baixo | 100% dos textos normais com contraste `>= 4.5:1` |
| **P2** | `UX-10` | Pendente | Expandir busca da Home para indexar os 118 modelos ativos (códigos e nomes populares) | Descoberta | Alto | Médio | Buscar `"06.07"`, `"HSW"` ou `"maxim-ar"` leva direto ao modelo |
| **P2** | `UX-11` | Pendente | Substituir GSAP ScrollTrigger por `IntersectionObserver` + CSS compositor-only e remover pacotes não usados (`motion`, `gsap`, `@google/genai`, `dotenv`, `express`) | Arquitetura | Médio | Médio | Menor JS total e zero bibliotecas redundantes |
| **P2** | `UX-12` | Pendente | Unificar progressivamente `04`, `05` e `06` no `SpecialtyPageEngine` (mantendo customizações de `01 · Box`) + tela 404 dedicada | Manutenção | Médio | Alto | Menos duplicação estrutural e eliminação de *soft-404* |
| **P2** | `UX-13` | Contínuo | Substituição gradual por fotografias reais de obras executadas em Umuarama e Porto Camargo + variações opcionais (`02`, `03`, `07.14`, `09.04`) | Confiança | Alto | Contínuo | Troca direta via `modelMediaRegistry.ts` |

---

## 4. Roteiro Sugerido de Execução (Próximas 3 Sprints)

- **Sprint 1 — Higiene de Performance Inicial, Tipografia & SEO (P0 · `UX-01` a `UX-04`):** `<link rel="canonical">`, otimização imediata do logo/favicon, consolidação tipográfica 2+1 e ocultação contextual do botão flutuante.
- **Sprint 2 — Performance de Produção & Acessibilidade (P1 · `UX-05` a `UX-09`):** Code splitting das rotas, conversão do acervo de imagens para WebP, mega-menu acessível por teclado, feedback `aria-live` no carrinho e auditoria WCAG AA.
- **Sprint 3 — Busca Inteligente & Consolidação Estrutural (P2 · `UX-10` a `UX-13`):** Busca por 118 modelos na Home, simplificação do runtime de animações/dependências, tela 404 dedicada e entrada contínua de fotos reais de obras concluídas.
