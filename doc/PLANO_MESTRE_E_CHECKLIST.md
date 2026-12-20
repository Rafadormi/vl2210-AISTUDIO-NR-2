# Plano Mestre & Checklist de Handoff — Vidraçaria Liderança (Umuarama-PR)

> **Objetivo deste documento:** Permitir a continuidade exata do projeto no **VS Code / Antigravity** (via GitHub) mantendo 100% de aderência ao **Manual de Identidade Visual v1.0/V1.1**, às normas **ABNT** e à **Diretriz VL** (`doc/diretriz-observacoes-vl.md`), para posterior retorno e validação final.

---

## 1. Status Atual do Projeto (Snapshot Real)

### 1.1 Arquitetura, Código, ABNT e Auditoria Global — **100% CONCLUÍDOS**
- [x] **15 especialidades e 118 modelos ativos** validados nas rotas reais obrigatórias (`src/domain/catalogData.ts` e `src/domain/specialtyConfigs.ts`).
- [x] **Modelos ocultos preservados fora do site público:** `06.17` (Portas Automáticas) e `09.03` (Cobertura Retrátil Motorizada) bloqueados em `HIDDEN_MODEL_CODES` e fora de listagens, simuladores e SEO.
- [x] **Motor Compartilhado Unificado (`src/components/SpecialtyPageEngine.tsx`):** Migrado ao padrão editorial de 9 faixas de **Guarda-Corpo de Vidro (`05`)** (Breadcrumb limpo → Hero `16:9` preservado → Cards horizontais `4:3` empilhados sem filtros escondendo modelos → Painel Carrossel deslizante `4000ms` `#45B8E8` → Simulador compacto opcional → Orçador Multi-Itens / WhatsApp → 3 Passos `"Seu projeto começa com uma conversa."` → Banner full-bleed → Rodapé `10px` Diretriz VL).
- [x] **Páginas dedicadas unificadas:** `01 · Box para Banheiro`, `04 · Fechamento de Sacada`, `05 · Guarda-Corpo de Vidro` (referência-ouro) e `06 · Portas de Vidro`.
- [x] **Higiene comercial e normativa concluída (Fases 1–14):** Zero `"Triagem VL-"` pública, zero `"visita gratuita"`, zero marcas de extrusor (`Gold`/`Suprema`), zero `"Automática"` em `12.02`, zero promessa de motorização em `07.17` e `13.04`, zero tons vermelhos ou `border-l-4`.
- [x] **16 Hero Banners `16:9` preservados intactos** em `public/assets/images/heroes/`.
- [x] **Build validado sem erros:** `npx tsc --noEmit` e `bun run build` passando limpos.

### 1.2 Cobertura Fotográfica `4:3` Regionalizada (Resumo)
| Status | Especialidade | Rota Real | Capas `4:3` | Carrossel 3 Fotos (Principais) |
| :---: | :--- | :--- | :---: | :--- |
| ✅ | `01` Box para Banheiro | `/servicos/box-para-banheiro` | **18 / 18** | Completo nos 6 principais (`01.01`, `01.05`, `01.06`, `01.12`, `01.15`, `01.17`) |
| ✅ | `02` Vidro Temperado | `/servicos/vidro-temperado` | **5 / 5** | Opcional: +4 variações (`02.01`, `02.02`) |
| ✅ | `03` Espelhos Sob Medida | `/servicos/espelhos-sob-medida` | **5 / 5** | Opcional: +4 variações (`03.01`, `03.03`) |
| ✅ | `04` Fechamento de Sacada | `/servicos/fechamento-de-sacada` | **6 / 6** | **18 / 18** completo |
| ✅ | `05` Guarda-Corpo de Vidro | `/servicos/guarda-corpo-de-vidro` | **6 / 6** | **18 / 18** completo (Referência-Ouro) |
| ✅ | `06` Portas de Vidro | `/servicos/portas-de-vidro` | **16 / 16** | Completo nos modelos principais |
| ✅ | `07` Janelas e Troca de Vidro | `/servicos/janelas-e-troca-de-vidro` | **18 / 18** | 18/18 capas + 6 variações (`07.03`, `07.04`, `07.07`); opcional: +2 variações (`07.14`) |
| ✅ | `08` Esquadrias de Alumínio | `/servicos/esquadrias-de-aluminio` | **5 / 5** | **5/5 capas + 4 variações (`08.01`, `08.03`) — Fase 6 concluída** |
| ✅ | `09` Cobertura de Vidro | `/servicos/cobertura-de-vidro` | **5 / 5** | **5/5 capas ativas + 2 variações (`09.01`)**; opcional: +2 variações (`09.04`) · `09.03` oculto |
| ✅ | `10` Divisórias de Vidro | `/servicos/divisorias-de-vidro` | **7 / 7** | **7/7 capas + 4 variações (`10.02`, `10.05`) — Fase 8 concluída** |
| ✅ | `11` Fachadas de Vidro | `/servicos/fachadas-de-vidro` | **5 / 5** | **5/5 capas + 4 variações (`11.01`, `11.02`) — Fase 9 concluída** |
| ✅ | `12` Vitrines Comerciais | `/servicos/vitrines-comerciais` | **6 / 6** | **6/6 capas + 4 variações (`12.01`, `12.02`) — Fase 10 concluída** |
| ✅ | `13` Manutenção de Vidros | `/servicos/manutencao-de-vidros` | **4 / 4** | **4/4 capas + 4 variações (`13.01`, `13.02`) — Fase 11 concluída** |
| ✅ | `14` Muro de Vidro | `/servicos/muro-de-vidro` | **5 / 5** | **5/5 capas + 4 variações (`14.01`, `14.04`) — Fase 12 concluída** |
| ⏳ | `15` Revestimento em ACM | `/servicos/revestimento-acm` | **0 / 7** | Pendente (7 capas + 4 variações em `15.01`, `15.05`) |

> **Total atual:** **111 / 118 capas `4:3` concluídas** · **7 capas `4:3` pendentes** apenas na especialidade `15` (+ variações `var2`/`var3` nos modelos `⭐`).

---

## 2. Como Integrar as Novas Imagens (Fluxo Único — 1 Arquivo!)

Todas as especialidades `02`, `03` e `07`–`15` são servidas automaticamente por `src/components/SpecialtyPageEngine.tsx`, que consulta **`src/domain/modelMediaRegistry.ts`**.

**Você NÃO precisa alterar páginas filhas para adicionar fotos!** Basta:
1. Salvar cada nova foto `4:3` (preferencialmente `.webp` otimizado ou `.jpg`) em `src/assets/images/` usando nomenclatura sequencial limpa:
   - Capa: `<prefixo>_<codigo>_capa.webp` (ex.: `jan_0701_capa.webp`, `acm_1501_capa.webp`)
   - Variações do carrossel (modelos principais): `<prefixo>_<codigo>_var2.webp` e `<prefixo>_<codigo>_var3.webp`
2. Importar e registrar o código do modelo em **`src/domain/modelMediaRegistry.ts`**:

```ts
import jan0703Capa from '../assets/images/jan_0703_capa.webp';
import jan0703Var2 from '../assets/images/jan_0703_var2.webp';
import jan0703Var3 from '../assets/images/jan_0703_var3.webp';

// Dentro de MODEL_MEDIA_REGISTRY:
'07.03': {
  coverUrl: jan0703Capa,
  coverAlt: 'Descrição arquitetônica fiel do sistema instalado (sem mencionar imagem ilustrativa).',
  extraSlides: [
    {
      shortLabel: 'Acabamento Preto',
      title: 'Título editorial da variação 2',
      caption: 'Legenda técnica enxuta de 1 frase.',
      imageUrl: jan0703Var2,
      imageAlt: 'Texto alternativo acessível da foto 2.',
    },
    {
      shortLabel: 'Detalhe Técnico',
      title: 'Título editorial da variação 3',
      caption: 'Legenda técnica enxuta de 1 frase.',
      imageUrl: jan0703Var3,
      imageAlt: 'Texto alternativo acessível da foto 3.',
    },
  ],
},
```

> Modelos que tiverem apenas `coverUrl` continuam exibindo um carrossel completo de 3 slides automaticamente (Slide 1 = Capa `4:3` · Slide 2 = Simulador cinemático interativo · Slide 3 = Ficha técnica ABNT).

---

## 3. Regras Inegociáveis de Direção de Arte e Governança

1. **Preservar os 16 Heroes originais:** Nunca substituir, renomear nem deletar arquivos em `public/assets/images/heroes/`.
2. **Proporção obrigatória:** Todas as fotografias de catálogo e variações devem ser **`4:3`**, limpas, nítidas, sem bordas, sem selos, sem texto/letreiros inventados e sem marcas d'água.
3. **Regionalização fiel a Umuarama-PR (Noroeste do Paraná):**
   - Residências térreas ou sobrados de padrão médio/alto brasileiro (porcelanato claro, madeira freijó, muros rebocados claros, vegetação tropical discreta).
   - Comércios de avenida térreos ou edifícios de **no máximo 2 pavimentos** (evitar arranha-céus espelhados de metrópole).
4. **Travas técnicas por especialidade (evitar erros de arquitetura nas imagens):**
   - **`07 · Janelas`:** Mostrar sentido coerente de abertura (folhas deslizantes no trilho, maxim-ar projetando para fora com braço inox, guilhotina vertical); `07.17` com acionamento estritamente **manual** (sem motor/controle remoto).
   - **`08 · Esquadrias`:** Travessas proporcionais, drenagem limpa e esquadrias sob medida (sem logotipos de extrusores).
   - **`09 · Coberturas`:** Sempre mostrar **inclinação visível (`>= 5%`) direcionada para calha/rufo** e vidro laminado; `09.02` e `09.04` com acionamento manual; **nunca gerar `09.03`**.
   - **`10 · Divisórias`:** `10.05` (HSW) **sem trilho no piso**, estacionamento superior em `90°`; escritórios, clínicas e residências brasileiras iluminadas.
   - **`11 · Fachadas`:** Apenas lojas térreas, clínicas ou sobrados comerciais de até 2 andares compatíveis com Umuarama-PR.
   - **`12 · Vitrines`:** Lojas térreas de rua ou galeria sem textos/placas distorcidas; `12.02` com porta **manual** (nunca porta automática com sensor).
   - **`13 · Manutenção`:** Fotos limpas e técnicas focadas em ferragens novas/alinhadas, roldanas blindadas, mola hidráulica de piso ajustada, veda-frestas novos e silicone neutro bem acabado (**nunca mostrar vidro estilhaçado/quebrado nem motores elétricos**).
   - **`14 · Muro de Vidro`:** Frente de **casa térrea/sobrado sobre mureta baixa de concreto/alvenaria e calçada cinza** com jardim visível atrás (**nunca parecer sacada de apartamento**).
   - **`15 · ACM`:** Fachadas comerciais térreas ou até 2 pavimentos, marquises, portas e portões em ACM com juntas de dilatação perfeitamente alinhadas e **zero textos/logotipos distorcidos**.
5. **Paleta & UI:** Não alterar a paleta V1.0 (`#123B60`, `#45B8E8`, `#343D46`, `#ADB8C2`, `#F5F8FA`, `#FFFFFF`), não introduzir tons vermelhos e não quebrar nenhuma URL de `/servicos/*`.

---

## 4. Checklist Completo de Execução (Fases 5 a 13 — Fotografia `4:3`)

### Fase 5 — `07 · Janelas e Troca de Vidro` (18/18 capas concluídas + 6 variações integradas)
- [x] `07.01` — Fixa Retangular (1F) e Bandeira Fixa Superior (`jan_0701_capa.jpg`)
- [x] `07.02` — Fixa Especial / Geométrica — Arco, Triangular, Trapezoidal, Óculo (`jan_0702_capa.jpg`)
- [x] `07.03` ⭐ — Correr 2 Folhas — 1F + 1M ou 2M paralelas (`jan_0703_capa.jpg` + `var2` + `var3`)
- [x] `07.04` ⭐ — Correr 3 Folhas — 2F + 1M ou 1F + 2M telescópica (`jan_0704_capa.jpg` + `var2` + `var3`)
- [x] `07.05` — Correr 4 Folhas — 2F + 2M ou 4M (`jan_0705_capa.jpg`)
- [x] `07.06` — Correr 6 Folhas — 4F + 2M, 3F + 3M ou 2F + 4M telescópica (`jan_0706_capa.jpg`)
- [x] `07.07` ⭐ — Abrir / Giro Vertical — 1 ou 2 folhas (`jan_0707_capa.jpg` + `var2` + `var3`)
- [x] `07.08` — Maxim-ar / Projetante Deslizante (`jan_0708_capa.jpg`)
- [x] `07.09` — Projetante de Topo (`jan_0709_capa.jpg`)
- [x] `07.10` — De Tombar / Tombamento Interno (`jan_0710_capa.jpg`)
- [x] `07.11` — Basculante — 1 folha ou módulos acoplados (`jan_0711_capa.jpg`)
- [x] `07.12` — Pivotante Vertical e Reversível (`jan_0712_capa.jpg`)
- [x] `07.13` — Oscilobatente — 1 ou 2 folhas (`jan_0713_capa_1797721042482.jpg`)
- [ ] `07.14` ⭐ — Osciloparalela — 1F + 1M (`jan_0714_capa.jpg` integrada; opcionais: `var2` + `var3`)
- [x] `07.15` — Articulada / Camarão / Sanfonada — 2M, 3M ou 4M (`jan_0715_capa_1797721042823.jpg`)
- [x] `07.16` — Guilhotina Vertical — 2M ou 3M telescópica (`jan_0716_capa_1797721045054.jpg`)
- [x] `07.17` — Com Veneziana de Correr e Persiana Integrada Manual (`jan_0717_capa_1797721045889.jpg`)
- [x] `07.18` — Panorâmica, Piso-Teto e Janela Acústica (`jan_0718_capa_1797721047659.jpg`)

### Fase 6 — `08 · Esquadrias de Alumínio` (**5/5 capas + 4 variações concluídas — 100%**)
- [x] `08.01` ⭐ — Correr Multi-Trilhos Reforçada — 2 a 6+ folhas (`esq_0801_capa.jpg` + `var2` + `var3`)
- [x] `08.02` — Giro, Oscilobatente e Osciloparalela Multiponto (`esq_0802_capa_1797721047395.jpg`)
- [x] `08.03` ⭐ — Articulada / Camarão Guiada de Grande Porte — 2 a 8+ folhas (`esq_0803_capa_1797726797641.jpg` + `var2` + `var3`)
- [x] `08.04` — Sistemas com Persiana Integrada, Veneziana e Tela Mosquiteira (`esq_0804_capa_1797726802206.jpg`)
- [x] `08.05` — Contramarcos, Painéis Fixos Minimalistas, Bandeiras e Ripados (`esquadrias_aluminio_umuarama_1795653039739.jpg`)

### Fase 7 — `09 · Cobertura de Vidro` (**5/5 capas ativas + 2 variações concluídas** · **`09.03` OCULTO**)
- [x] `09.01` ⭐ — Cobertura Fixa Plana Inclinada / Sobre Pergolado (`cobertura_vidro_umuarama_1795653039448.jpg` + `var2` + `var3`)
- [x] `09.02` — Cobertura Retrátil Manual de Correr — 2 a 4+ módulos (`cob_0902_capa_1797729980510.jpg`)
- [x] `09.04` ⭐ — Cobertura Telescópica de Múltiplos Planos Manual — 3 a 6+ módulos (`cob_0904_capa_1797729983230.jpg`; opcionais: `var2` + `var3`)
- [x] `09.05` — Claraboia / Zenital Fixa ou Basculante / Maxim-ar (`cob_0905_capa_1797729985320.jpg`)
- [x] `09.06` — Configurações Especiais — Controle Solar, Acústico, Autolimpante e Insulado (`cob_0906_capa_1797729986555.jpg`)

### Fase 8 — `10 · Divisórias de Vidro` (**7/7 capas + 4 variações concluídas — 100%**)
- [x] `10.01` — Fixa Piso-Teto Contínua (`div_1001_capa_1797731000677.jpg`)
- [x] `10.02` ⭐ — Piso-Teto com Porta de Abrir / Giro 90° / Pivotante (`div_1002_capa_1797731001250.jpg` + `var2` + `var3`)
- [x] `10.03` — Piso-Teto com Vai-e-Vem 180° ou Portinhola de Recepção (`div_1003_capa_1797731002499.jpg`)
- [x] `10.04` — Piso-Teto com Correr Convencional, Telescópica ou Roll Door (`div_1004_capa_1797731005158.jpg`)
- [x] `10.05` ⭐ — Móvel Recolhível em 90° sem Trilho no Piso — HSW (`div_1005_capa_1797731005770.jpg` + `var2` + `var3`)
- [x] `10.06` — Estilo Industrial / Quadriculada (`div_1006_capa_1797731006795.jpg`)
- [x] `10.07` — Acústica, Controle de Privacidade e Cabines Sanitárias Coletivas (`div_1007_capa_1797731271363.jpg`)

### Fase 9 — `11 · Fachadas de Vidro` (**5/5 capas + 4 variações concluídas — 100%**)
- [x] `11.01` ⭐ — Pele de Vidro Sistema Stick e Sistema Unitizado (`fac_1101_capa_1797731788131.jpg` + `var2` + `var3`)
- [x] `11.02` ⭐ — Structural Glazing (SSG) e Fachada Grid (`fac_1102_capa_1797731789922.jpg` + `var2` + `var3`)
- [x] `11.03` — Spider Glass e Vidro Estrutural Portante (`fac_1103_capa_1797731790149.jpg`)
- [x] `11.04` — Fachada Inclinada (> 15°) e Fachada Ventilada (`fac_1104_capa_1797731789383.jpg`)
- [x] `11.05` — Aberturas Integradas (Maxim-ar Oculta) e Brises Fixos ou Móveis (`fac_1105_capa_1797731790450.jpg`)

### Fase 10 — `12 · Vitrines Comerciais` (**6/6 capas + 4 variações concluídas — 100%**)
- [x] `12.01` ⭐ — Vitrine Fixa Panorâmica Térrea ou de Galeria (`vit_1201_capa_1797733348139.jpg` + `var2` + `var3`)
- [x] `12.02` ⭐ — Vitrine com Porta Integrada Manual (`vit_1202_capa_1797733350204.jpg` + `var2` + `var3`)
- [x] `12.03` — Vitrine com Correr Convencional, Telescópica ou Roll Door (`vit_1203_capa_1797733350497.jpg`)
- [x] `12.04` — Vitrine Totalmente Recolhível em 90° — HSW (`vit_1204_capa_1797733352677.jpg`)
- [x] `12.05` — Vitrine Articulada / Camarão para Frentes de Lojas e Cafés (`vit_1205_capa_1797733352976.jpg`)
- [x] `12.06` — Guichês, Passa-Volumes, Balcões Envidraçados e Portinholas (`vit_1206_capa_1797733354243.jpg`)

### Fase 11 — `13 · Manutenção de Vidros` (**4/4 capas + 4 variações concluídas — 100%**)
- [x] `13.01` ⭐ — Manutenção de Sistemas de Correr, Telescópicos e Roldana Aparente (`man_1301_capa_1797735025975.jpg` + `var2` + `var3`)
- [x] `13.02` ⭐ — Manutenção de Cortinas de Sacada — Europeia e Roldanas (`man_1302_capa_1797735029139.jpg` + `var2` + `var3`)
- [x] `13.03` — Manutenção de Portas de Giro, Pivotantes e Vai-e-Vem (`man_1303_capa_1797735028269.jpg`)
- [x] `13.04` — Manutenção de Janelas Projetantes, Basculantes, Coberturas e Troca de Vidro (`man_1304_capa_1797735028622.jpg`)

### Fase 12 — `14 · Muro de Vidro` (**5/5 capas + 4 variações concluídas — 100%**)
- [x] `14.01` ⭐ — Muro Fixo com Perfil U Embutido no Baldrame / Mureta (`muro_1401_capa_1797735687124.jpg` + `var2` + `var3`)
- [x] `14.02` — Muro Fixo com Botões / Spigots de Aço Inox (`muro_1402_capa_1797735689880.jpg`)
- [x] `14.03` — Muro Fixo com Montantes / Pilares Verticais (`muro_vidro_umuarama_1795653080332.jpg`)
- [x] `14.04` ⭐ — Portão Social Integrado — Giro 90° / Pivotante (`muro_1404_capa_1797735690458.jpg` + `var2` + `var3`)
- [x] `14.05` — Portão Veicular Integrado em Vidro (`muro_1405_capa_1797735692188.jpg`)

### Fase 13 — `15 · Revestimento em ACM` (7 capas + 4 variações opcionais)
- [ ] `15.01` ⭐ — Fachada em ACM Sistema Bandeja / Cassete Parafusada (`acm_1501_capa` + `var2` + `var3`)
- [ ] `15.02` — Revestimento em ACM com Fixação por Fita Estrutural VHB (`acm_1502_capa`)
- [ ] `15.03` — Encamisamento de Platibandas, Marquises, Testeiras e Pilares (`acm_1503_capa`)
- [ ] `15.04` — Fachada Ventilada em ACM e Núcleos Retardantes ao Fogo FR / Minerais (`acm_1504_capa`)
- [ ] `15.05` ⭐ — Porta Social em ACM — Pivotante ou Giro (`acm_1505_capa` + `var2` + `var3`)
- [ ] `15.06` — Janela com Acabamento / Emolduramento em ACM (`acm_1506_capa`)
- [ ] `15.07` — Portão Veicular e Social em ACM (`acm_1507_capa`)

### Complementos Opcionais (Variações Extras de `02` e `03`)
- [ ] `02.01` (`vt_0201_var2`, `vt_0201_var3`) e `02.02` (`vt_0202_var2`, `vt_0202_var3`)
- [ ] `03.01` (`espelho_0301_var2`, `espelho_0301_var3`) e `03.03` (`espelho_0303_var2`, `espelho_0303_var3`)

> **Dica de acervo existente:** Em `src/assets/images/` já existem fotos regionais antigas (`janelas_vidro_umuarama_*.jpg`, `esquadrias_aluminio_umuarama_*.jpg`, `cobertura_vidro_umuarama_*.jpg`, `divisorias_vidro_umuarama_*.jpg`, `fachada_vidro_umuarama_*.jpg`, `vitrine_comercial_umuarama_*.jpg`, `manutencao_vidros_umuarama_*.jpg`, `muro_vidro_umuarama_*.jpg`, `revestimento_acm_umuarama_*.jpg`) que podem ser reaproveitadas como 1 foto em um modelo correspondente se desejado, evitando duplicar a mesma foto entre cards diferentes da mesma página.

---

## 5. Checklist de Validação Antes de Enviar de Volta ao GitHub

- [ ] Todas as imagens geradas estão em `src/assets/images/` (proporção `4:3`, sem textos distorcidos, sem marcas d'água).
- [ ] Todas as imagens novas foram importadas e mapeadas no `MODEL_MEDIA_REGISTRY` em `src/domain/modelMediaRegistry.ts` com `coverAlt` descritivo.
- [ ] Os 16 Heroes em `public/assets/images/heroes/` continuam intocados.
- [ ] Os códigos `06.17` e `09.03` permanecem ocultos.
- [ ] `npx tsc --noEmit` passou com **0 erros**.
- [ ] `bun run build` (ou `npm run build`) concluiu com **0 erros**.
- [ ] Este checklist (`doc/PLANO_MESTRE_E_CHECKLIST.md`) foi atualizado marcando `[x]` nas fases concluídas.

---

## 6. Prompt Pronto para Colar no Antigravity (VS Code)

```text
Leia primeiro `doc/PLANO_MESTRE_E_CHECKLIST.md`, `doc/diretriz-observacoes-vl.md` e `src/domain/modelMediaRegistry.ts`.
Toda a arquitetura, textos ABNT e auditoria global (Fases 1–14) já estão prontos.
Quero que você conclua a última especialidade pendente — Fase 13 (`15 · Revestimento em ACM` — fachadas térreas ou até 2 pavimentos, juntas alinhadas, zero textos/logotipos distorcidos), seguindo exatamente as regras de direção de arte regionalizada (Umuarama-PR), proporção 4:3, salvando as fotos em `src/assets/images/`, registrando cada código em `src/domain/modelMediaRegistry.ts`, atualizando os `[x]` em `doc/PLANO_MESTRE_E_CHECKLIST.md` e a tabela de status em `README.md`, e rodando `npx tsc --noEmit && bun run build` ao final.
```
