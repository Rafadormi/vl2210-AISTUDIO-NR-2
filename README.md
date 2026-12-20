# Vidraçaria Liderança — Catálogo Arquitetônico & Simulador Sob Medida (Umuarama-PR)

Site institucional, catálogo interativo de **15 especialidades (118 modelos ativos)**, simulador cinemático sob medida e orçador multi-itens com envio direto para WhatsApp da **Vidraçaria Liderança** (Umuarama e região — Noroeste do Paraná).

Desenvolvido sob o **Manual de Identidade Visual v1.0/V1.1** (Paleta Azul Institucional `#123B60` + Azul Vidro `#45B8E8`, zero tons vermelhos), normas **ABNT** específicas por especialidade e **Diretriz Técnica VL**.

---

## Documentação Principal do Repositório

- **[`doc/PLANO_MESTRE_E_CHECKLIST.md`](doc/PLANO_MESTRE_E_CHECKLIST.md)** — Estado exato do projeto (**111/118 capas `4:3` concluídas** e **7 capas pendentes** apenas em `15`), guia de integração em arquivo único (`src/domain/modelMediaRegistry.ts`) e prompt pronto para continuar no VS Code / Antigravity.
- **[`doc/diretriz-observacoes-vl.md`](doc/diretriz-observacoes-vl.md)** — Normas ABNT por especialidade, textos oficiais de rodapé (`*`, `**`, `***`) e travas comerciais/técnicas.

---

## Stack Tecnológica

- **Frontend:** React 19 + TypeScript + Vite 8
- **Estilização:** Tailwind CSS 4 (`@tailwindcss/vite`)
- **Animações e Interação:** Framer Motion, GSAP (`ScrollTrigger`), Lucide Icons
- **Gerenciador de Pacotes:** Bun (`bun.lock`) ou npm

---

## Como Rodar Localmente (VS Code / Terminal)

```bash
# 1. Instalar dependências
bun install
# (ou: npm install)

# 2. Subir o servidor de desenvolvimento (http://localhost:3000)
bun run dev
# (ou: npm run dev)

# 3. Validar tipagem TypeScript
bun run lint
# (ou: npx tsc --noEmit)

# 4. Gerar build de produção
bun run build
# (ou: npm run build)
```

---

## Estrutura de Pastas

```text
├── doc/
│   ├── PLANO_MESTRE_E_CHECKLIST.md   # Handoff e checklist completo das fases
│   └── diretriz-observacoes-vl.md    # Diretrizes ABNT e notas técnicas VL
├── public/
│   └── assets/images/heroes/         # 16 Heroes 16:9 originais (NÃO alterar/sobrescrever)
└── src/
    ├── assets/images/                # Fotografias arquitetônicas 4:3 dos modelos
    ├── components/
    │   ├── SpecialtyPageEngine.tsx   # Motor compartilhado unificado (especialidades 02, 03 e 07–15)
    │   ├── ModelVariationCarouselModal.tsx # Painel deslizante com carrossel 4s (#45B8E8)
    │   ├── SpecialtyVisualizers.tsx  # Simulador cinemático compacto e tela cheia
    │   ├── TechnicalQuoteCart.tsx    # Carrinho multi-itens → WhatsApp oficial
    │   └── TechnicalDirectiveNotice.tsx # Rodapé 10px de notas técnicas (*, **, ***)
    ├── domain/
    │   ├── companyData.ts            # Dados oficiais da empresa e normas ABNT por especialidade
    │   ├── catalogData.ts            # Mapa das 15 especialidades e rotas reais
    │   ├── specialtyConfigs.ts       # Textos, fichas técnicas e especificações dos modelos
    │   └── modelMediaRegistry.ts     # Registro central de fotos 4:3 (onde conectar novas capas)
    └── pages/
        ├── HomePage.tsx              # Página inicial institucional
        ├── SimuladorPage.tsx         # Rota dedicada /simulador (todas as 15 especialidades)
        └── services/                 # 15 rotas reais (/servicos/*)
```

---

## Mapa das 15 Especialidades & Rotas Oficiais

| Cód. | Especialidade | Rota Real (Obrigatória) | Modelos Ativos | Status Fotográfico `4:3` |
| :---: | :--- | :--- | :---: | :--- |
| `01` | Box para Banheiro | `/servicos/box-para-banheiro` | 18 (`01.01`–`01.18`) | ✅ 18/18 capas + variações principais |
| `02` | Vidro Temperado | `/servicos/vidro-temperado` | 5 (`02.01`–`02.05`) | ✅ 5/5 capas |
| `03` | Espelhos Sob Medida | `/servicos/espelhos-sob-medida` | 5 (`03.01`–`03.05`) | ✅ 5/5 capas |
| `04` | Fechamento de Sacada | `/servicos/fechamento-de-sacada` | 6 (`04.01`–`04.06`) | ✅ 18/18 completo |
| `05` | Guarda-Corpo de Vidro | `/servicos/guarda-corpo-de-vidro` | 6 (`05.01`–`05.06`) | ✅ 18/18 completo (Referência-Ouro) |
| `06` | Portas de Vidro | `/servicos/portas-de-vidro` | 16 (`06.01`–`06.16`) | ✅ 16/16 capas + variações principais |
| `07` | Janelas e Troca de Vidro | `/servicos/janelas-e-troca-de-vidro` | 18 (`07.01`–`07.18`) | ✅ 18/18 capas + 6 variações principais |
| `08` | Esquadrias de Alumínio | `/servicos/esquadrias-de-aluminio` | 5 (`08.01`–`08.05`) | ✅ 5/5 capas + 4 variações principais |
| `09` | Cobertura de Vidro | `/servicos/cobertura-de-vidro` | 5 (`09.01`, `09.02`, `09.04`–`09.06`) | ✅ 5/5 capas + variações principais (`09.03` oculto) |
| `10` | Divisórias de Vidro | `/servicos/divisorias-de-vidro` | 7 (`10.01`–`10.07`) | ✅ 7/7 capas + 4 variações principais |
| `11` | Fachadas de Vidro | `/servicos/fachadas-de-vidro` | 5 (`11.01`–`11.05`) | ✅ 5/5 capas + 4 variações principais |
| `12` | Vitrines Comerciais | `/servicos/vitrines-comerciais` | 6 (`12.01`–`12.06`) | ✅ 6/6 capas + 4 variações principais |
| `13` | Manutenção de Vidros | `/servicos/manutencao-de-vidros` | 4 (`13.01`–`13.04`) | ✅ 4/4 capas + 4 variações principais |
| `14` | Muro de Vidro | `/servicos/muro-de-vidro` | 5 (`14.01`–`14.05`) | ✅ 5/5 capas + 4 variações principais |
| `15` | Revestimento em ACM | `/servicos/revestimento-acm` | 7 (`15.01`–`15.07`) | ⏳ Pendente (Fase 13) |

> **Códigos ocultos (`ativo: false`):** `06.17` (Portas Automáticas) e `09.03` (Cobertura Retrátil Motorizada) devem permanecer ocultos em todo o site.

---

## Fluxo Recomendado via GitHub + VS Code

```bash
# 1. Crie uma branch dedicada para continuar as fases fotográficas
git checkout -b fotos-fases-5-a-13

# 2. Gere/adicione as fotos 4:3 em src/assets/images/ e registre em src/domain/modelMediaRegistry.ts
# 3. Atualize os [x] em doc/PLANO_MESTRE_E_CHECKLIST.md
# 4. Valide antes de subir
bun run lint && bun run build

# 5. Envie a branch e faça merge na main via GitHub
git add .
git commit -m "feat(media): adiciona capas 4:3 das especialidades 07 a 15"
git push -u origin fotos-fases-5-a-13
```
