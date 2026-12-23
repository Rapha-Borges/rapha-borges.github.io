# Identidade Visual — `r11s.com.br` (*Editorial Monograph · Blend*)

> **Status:** **APROVADA** como direção visual oficial de [r11s.com.br](https://r11s.com.br/).

---

## 1. Conceito & Diretriz Criativa

- **Quiet Technical Authority com referência sensorial discreta a café especial:** traduz o universo do café apenas por meio de **química de cores, materialidade de papel/crema, calor tipográfico e ritmo editorial**.
- **Modo Claro (`Espresso & Crema` Light):** papel quente com toque crema (`#F2ECE2`), superfície clara (`#FAF6EE`), tinta espresso profunda (`#1B1410`) e acento bronze/caramelo (`#8C541E`, ajustado de `#8F5720` para WCAG AA `>= 4.5:1` sobre `--paper-2`).
- **Modo Escuro (`Papel Coado` Dark):** fundo torra aveludada (`#16120F`) com iluminação ambiente radial sutil, superfície (`#1C1713`), tinta marfim quente (`#EFE7DA`) e acento âmbar translúcido (`#D98A4E`).
- **Zero clichês literais:** nenhum grão de café, xícara, filtro, ilustração temática ou trocadilho no texto.

---

## 2. Paleta de Cores & Tokens CSS

| Token | Claro (`light`) | Escuro (`dark`) | Uso |
| :--- | :--- | :--- | :--- |
| `--paper` | `#F2ECE2` | `#16120F` | Fundo principal da página (`background-color`) |
| `--paper-2` | `#E8DFD1` | `#1F1915` | Fundo secundário (ex.: contorno interno da prancha SVG `oke-free`) |
| `--card` | `#FAF6EE` | `#1C1713` | Superfície elevada (`oke-free`, barra `EN \| PT \| tema`, nós SVG) |
| `--ink` | `#1B1410` | `#EFE7DA` | Texto principal, títulos display, botão primário, topo das réguas duplas |
| `--ink-2` | `#4C3F36` | `#C5B9A8` | Texto de corpo secundário (`.soft`), chips e labels |
| `--ink-3` | `#6E5E52` | `#9A8D7D` | Metadados, eyebrows, datas, rodapé e links inativos do índice (calibrado de `#726256` para `>= 4.70:1` em `--paper-2`) |
| `--rule` | `#D4C8B8` | `#302822` | Filetes `1px`, bordas de cards/chips e linha interna da régua dupla |
| `--rule-strong` | `#B0A08D` | `#4A3E35` | Sublinhado de links, contornos decorativos e nós SVG |
| `--ui-border` | `#948472` | `#706256` | Bordas de controles interativos (`.btn-line`, `.ctrl-group`), `>= 3.0:1` WCAG 1.4.11 |
| `--accent` | `#8C541E` | `#D98A4E` | Números de seção (`01`–`07`), item ativo do índice, faixa `3px` do `oke-free`, hover de links/CTAs (calibrado de `#8F5720` para `>= 4.68:1` em `--paper-2`) |
| `--accent-soft` | `rgba(140,84,30,.10)` | `rgba(217,138,78,.13)` | Destaque suave reservado para estados sutis |
| `--ok` | `#3F6A45` | `#9BB892` | Marcador de status ativo (`Porto Alegre, RS` e cargo atual) |
| `--ok-ring` | `rgba(63,106,69,.2)` | `rgba(155,184,146,.22)` | Halo suave de `4px` ao redor do marcador `.marker` |

Tokens implementados em [`src/styles/tokens.css`](../src/styles/tokens.css).

---

## 3. Tipografia & Escala

- **Display (`--display`):** `"Iowan Old Style", "Newsreader", "Charter", "Palatino Linotype", Palatino, Georgia, serif` — **`font-weight: 400`** nos títulos, numerais do ledger, e-mail clicável e nós da prancha SVG. (`@fontsource/newsreader` self-hosted garante consistência em Linux/Windows mantendo `Iowan Old Style` nativo no macOS.)
- **Corpo (`--sans`):** `"Inter"` (`@fontsource/inter` self-hosted) com fallback de sistema.
- **Metadados (`--mono`):** `"JetBrains Mono"` (`@fontsource/jetbrains-mono` self-hosted) com fallback de sistema.

---

## 4. Assinaturas Estruturais & Regras de Guarda

- **Sidebar esquerda aberta (`lg:col-span-3`):** sticky, **sem linha vertical divisória**, apenas links de contato no rodapé.
- **Controles flutuantes sem costura (`.ctrl-group`):** `EN | PT | ◐ dark` fixo no topo direito dentro de `<main>`, com wrapper transparente (`pointer-events: none;`) e pill clicável (`pointer-events: auto;`).
- **Réguas duplas nas seções (`section.rule`):** `border-top: 2px solid var(--ink); box-shadow: inset 0 3px 0 var(--paper), inset 0 4px 0 var(--rule);`.
- **Card Flagship (`oke-free`):** `border-radius: 12px`, `border-top: 3px solid var(--accent)`, elevação sutil específica para claro e escuro, e prancha arquitetural SVG inline (`Fig. 01`).
- **Estrutura de seções:** `Hero` · `01 Selected work` · `02 How I work` · `03 Career` · `04 Education` (reunindo formação acadêmica, `Certifications` e `Additional technical training`) · `05 Writing, books & community` · `06 Everyday tools` · `07 Let's talk`.
- **Idiomas:** Inglês (`en`) como padrão em `/` e Português (`pt-BR`) em `/pt-br/` (com redirect de `/pt/` para `/pt-br/`). Em PT-BR, evitar travessões (`—`) no meio de frases.
- **Privacidade:** zero telefone pessoal exposto; contato via `raphael@r11s.com.br`, GitHub e LinkedIn.
