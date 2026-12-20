# Vidraçaria Liderança — Catálogo Arquitetônico & Simulador Sob Medida (Umuarama-PR)

Site institucional, catálogo interativo de **15 especialidades (118 modelos ativos)**, simulador cinemático sob medida (`/simulador`), orçador multi-itens e orçador dedicado de manutenção com envio direto para WhatsApp da **Vidraçaria Liderança** (`31.766.824 Jonathan Haubricht da Silva` · CNPJ `31.766.824/0001-09` — atendimento em **Umuarama, Porto Camargo / Icaraíma — PR e região Noroeste do Paraná**).

Desenvolvido sob o **Manual de Identidade Visual v1.0 / V1.1** (Paleta Azul Institucional `#123B60` + Azul Vidro `#45B8E8`, zero tons vermelhos), **Compliance Técnico e Jurídico (ABNT NBR 7199:2025 · CDC · LGPD)** e **Diretriz Técnica VL v1.2**.

---

## Índice da Documentação Oficial (`doc/`)

| Documento | Descrição |
| :--- | :--- |
| **[`doc/RELATORIO_STATUS_PROJETO.md`](doc/RELATORIO_STATUS_PROJETO.md)** | Snapshot oficial de status (**20/12/2026**): **100% das 15 especialidades e 118 modelos ativos**, KPIs reais (`284` arquivos / `47` módulos de código / `221` fotos), entregas de compliance (ABNT/CDC/LGPD), manutenção dedicada, alinhamento responsivo e saneamento. |
| **[`doc/ARQUITETURA_DO_SISTEMA.md`](doc/ARQUITETURA_DO_SISTEMA.md)** | Arquitetura técnica completa em camadas, diagramas e caminho ponta a ponta (roteamento SPA, motor unificado, LGPD, orçador padrão + manutenção, faixa regional, mídia, simulador, validação ABNT e WhatsApp). |
| **[`doc/PLANO_MELHORIAS_DESIGN_UX_UI.md`](doc/PLANO_MELHORIAS_DESIGN_UX_UI.md)** | Auditoria atualizada de Design, UX/UI, acessibilidade e performance com entregas concluídas e matriz priorizada (**P0 · P1 · P2**) para próximas sprints. |
| **[`doc/MANUAL_TECNICO_E_INVENTARIO.md`](doc/MANUAL_TECNICO_E_INVENTARIO.md)** | Manual operacional do desenvolvedor, relação oficial de nomes e inventário integral por pasta, subpasta, todos os **47 arquivos de código** e todos os **221 ativos fotográficos**. |
| **[`doc/diretriz-observacoes-vl.md`](doc/diretriz-observacoes-vl.md)** | Fonte normativa oficial (**v1.2**) da Diretriz VL, compliance ABNT NBR 7199:2025 / CDC / LGPD, Regra dos 2 Pontos Fixos da Nota Técnica e diretrizes de fotografia regionalizada. |
| **[`doc/Cat_logo_Completo_de_Servi_os_e_Produtos_de_Vidro_e_Alum_nio_-_Table_1_6e5e088f.csv`](doc/Cat_logo_Completo_de_Servi_os_e_Produtos_de_Vidro_e_Alum_nio_-_Table_1_6e5e088f.csv)** | Planilha-mãe oficial do catálogo (`120` códigos mapeados: `118` ativos + `2` ocultos). |

---

## Stack Tecnológica

- **Frontend:** React 19 + TypeScript + Vite 8
- **Estilização:** Tailwind CSS 4 (`@tailwindcss/vite`)
- **Animações e Interação:** Framer Motion, GSAP (`ScrollTrigger`), Lucide Icons
- **Compliance & SEO:** Schema.org JSON-LD dinâmico (`src/utils/seo.ts`), LGPD (`LgpdCookieConsent.tsx` + `cookieConsent.ts`) e Diretriz VL (`TechnicalDirectiveNotice.tsx`)
- **Gerenciador de Pacotes:** Bun (`bun.lock`) ou npm

---

## Como Rodar Localmente

```bash
# 1. Instalar dependências
bun install

# 2. Subir o servidor de desenvolvimento (http://localhost:3000)
bun run dev

# 3. Validar tipagem TypeScript
bun run lint

# 4. Gerar build de produção
bun run build
```

---

## Mapa das 15 Especialidades & Rotas Oficiais

| Cód. | Especialidade | Rota Real (Obrigatória) | Modelos Ativos | Cobertura Fotográfica `4:3` |
| :---: | :--- | :--- | :---: | :--- |
| `01` | Box para Banheiro | `/servicos/box-para-banheiro` | 18 (`01.01`–`01.18`) | ✅ 18/18 capas + variações principais |
| `02` | Vidro Temperado | `/servicos/vidro-temperado` | 5 (`02.01`–`02.05`) | ✅ 5/5 capas |
| `03` | Espelhos Sob Medida | `/servicos/espelhos-sob-medida` | 5 (`03.01`–`03.05`) | ✅ 5/5 capas |
| `04` | Fechamento de Sacada | `/servicos/fechamento-de-sacada` | 6 (`04.01`–`04.06`) | ✅ 18/18 completo |
| `05` | Guarda-Corpo de Vidro | `/servicos/guarda-corpo-de-vidro` | 6 (`05.01`–`05.06`) | ✅ 18/18 completo (Referência-Ouro) |
| `06` | Portas de Vidro | `/servicos/portas-de-vidro` | 16 (`06.01`–`06.16`) | ✅ 16/16 capas + variações principais |
| `07` | Janelas e Troca de Vidro | `/servicos/janelas-e-troca-de-vidro` | 18 (`07.01`–`07.18`) | ✅ 18/18 capas + 6 variações principais |
| `08` | Esquadrias de Alumínio | `/servicos/esquadrias-de-aluminio` | 5 (`08.01`–`08.05`) | ✅ 5/5 capas + 4 variações (perfis até 12 m) |
| `09` | Cobertura de Vidro | `/servicos/cobertura-de-vidro` | 5 (`09.01`, `09.02`, `09.04`–`09.06`) | ✅ 5/5 capas + variações (`09.03` oculto) |
| `10` | Divisórias de Vidro | `/servicos/divisorias-de-vidro` | 7 (`10.01`–`10.07`) | ✅ 7/7 capas + 4 variações principais |
| `11` | Fachadas de Vidro | `/servicos/fachadas-de-vidro` | 5 (`11.01`–`11.05`) | ✅ 5/5 capas + 4 variações principais |
| `12` | Vitrines Comerciais | `/servicos/vitrines-comerciais` | 6 (`12.01`–`12.06`) | ✅ 6/6 capas + 4 variações principais |
| `13` | Manutenção de Vidros | `/servicos/manutencao-de-vidros` | 4 (`13.01`–`13.04`) | ✅ 4/4 capas + 4 variações (orçador dedicado) |
| `14` | Muro de Vidro | `/servicos/muro-de-vidro` | 5 (`14.01`–`14.05`) | ✅ 5/5 capas + 4 variações principais |
| `15` | Revestimento em ACM | `/servicos/revestimento-acm` | 7 (`15.01`–`15.07`) | ✅ 7/7 capas + 4 variações principais |

> **Códigos ocultos (`ativo: false`):** `06.17` (Portas Automáticas) e `09.03` (Cobertura Retrátil Motorizada) permanecem bloqueados fora do site público.
