## Pull Request Summary

**Branch:** `fix/ux-ui-improvements` → `main`  
**Data:** 2026-02-15  
**Autor:** luisfelix-93  
**Commits:** 4 (`2f48100`, `05d74d0`, `25e5797`, `3893176`)  
**Arquivos alterados:** 41 | **+1.677 adições** | **-683 remoções**

---

### Changes

#### 📦 Commit 1 — `2f48100` — Correções gerais (2026-02-14)

Correções e melhorias na estrutura da aplicação, criação de novos componentes e documentação.

**Componentes:**
- **`Sidebar`** — Novo componente de navegação lateral responsivo com suporte a mobile (drawer com backdrop overlay), links dinâmicos para Tracks/Labs, seletor de tema (light/dark/system), e ícones via `lucide-react` (`LayoutDashboard`, `Map`, `BookOpenText`, `Book`, `Earth`, `Code`)
- **`LayoutDropdownMenu`** — Refatorado para usar CSS Modules dedicado (`style.module.css`), separando estilos do componente `Layout`
- **`Layout`** — Removidas linhas desnecessárias e estilos que migraram para o `Sidebar`

**Páginas:**
- **`LabView`** — Removido botão "Validar" (consolidado com "Executar"), modal de sucesso exibido em qualquer conclusão (não apenas validação), e terminal com `overflow: auto` para melhor scroll
- **`About`, `CreateLab`, `Labs`, `Profile`, `TrackDetail`** — Ajustes menores de importações e tipagem

**Documentação:**
- Criação de `docs/about_me.md` — Página "Sobre mim" com informações do desenvolvedor
- Criação de `docs/product_doc.md` — Documentação do produto (71 linhas) com visão geral da plataforma
- Criação de `docs/tutorial.md` — Tutorial guiado para novos usuários
- Atualização de `docs/websocket.md` — Ajustes na documentação do WebSocket

**Infraestrutura:**
- `.gitignore` — Adicionadas exclusões para `.agent/`
- `Dockerfile` — Correção de configuração
- `nginx/nginx.conf` — Ajuste no proxy reverso
- `vite.config.ts` — Atualização da configuração do Vite
- `src/types.ts` — Correção de tipagem

**Impacto:** 21 arquivos | +543 / -70

---

#### 🎨 Commit 2 — `05d74d0` — Refatoração para UX (2026-02-15)

**Migração massiva de CSS Modules para Tailwind CSS** — Eliminação de arquivos `.module.css` em favor de utility classes do Tailwind, resultando em código mais limpo e consistente.

**Setup do Tailwind CSS:**
- Criação de `tailwind.config.js` — Configuração com design tokens do projeto:
  - Cores: `page (#0B1E39)`, `card (#1C2A50)`, `primary (#0078FF)`, `accent (#8E44FF)`, `success (#6EFFA3)`
  - Tipografia: `Inter` (sans), `JetBrains Mono` (mono)
  - Dark mode via estratégia `class`
- Criação de `postcss.config.js` — Setup do PostCSS com Tailwind e Autoprefixer
- `package.json` — Adição de `tailwindcss`, `postcss`, `autoprefixer`, `@tailwindcss/postcss`

**Componentes refatorados:**
- **`Card`** — Migrado de CSS Modules para Tailwind (`bg-card`, `border-border-subtle`, `rounded-lg`)
- **`Layout`** — Reescrito com Tailwind, eliminando `style.module.css` (127 linhas removidas)
- **`Sidebar`** — Reescrito com Tailwind, eliminando `style.module.css` (177 linhas removidas)

**Novos componentes:**
- **`Skeleton`** — Componente de loading skeleton com animação `pulse` via Tailwind
- **`Toast`** — Sistema de notificações toast com auto-dismiss, animações de entrada/saída, e variantes (success, error, info, warning)

**Páginas refatoradas:**
- **`Dashboard`** — Reescrita completa com Tailwind utilities, eliminando `style.module.css` (96 linhas removidas). Cards de trilha com layout flexbox, ícones, progress indicator, e hover effects
- **`Tracks`** — Reescrita com grid responsivo (`grid-cols-1 md:grid-cols-2 lg:grid-cols-3`), skeleton loading state, hover animations (`group-hover`), e decorational gradient strip

**Estilos globais:**
- `src/index.css` — Redução massiva (195 linhas alteradas): removidas classes customizadas que foram substituídas por Tailwind, mantidas variáveis CSS e utilitários base

**Entrada da aplicação:**
- `src/main.tsx` — Adição de imports necessários para Tailwind
- `src/App.tsx` — Atualização do layout raiz com classes Tailwind

**Arquivos removidos (CSS Modules eliminados):**
- `src/components/Card/style.module.css` (18 linhas)
- `src/components/Layout/style.module.css` (127 linhas)
- `src/components/Sidebar/style.module.css` (177 linhas)
- `src/pages/Dashboard/style.module.css` (96 linhas)
- `src/pages/Tracks/style.module.css` (61 linhas)

**Impacto:** 20 arquivos | +1.133 / -818

---

#### 🔀 Commit 3 — `25e5797` — Rotina de PR automático (2026-02-15)

Implementação de automação de Pull Requests via GitHub Actions.

**Workflow `.github/workflows/auto-pr.yml`:**
- **Trigger:** `push` em qualquer branch exceto `main` (`branches-ignore: main`)
- **Permissões:** `contents: write`, `pull-requests: write`
- **Lógica:**
  1. Checkout do código
  2. Geração de data no formato `YYYYMMDD` para título do PR
  3. Verificação de PR existente para a branch (idempotente — não cria duplicatas)
  4. Criação do PR com `gh pr create` usando `docs/PR_Summary.md` como body (`--body-file`)
  5. PR direcionado para `main` (`--base main`)

**Template `docs/PR_Summary.md`:**
- Template base com seções: Changes, Type (Feature/Bugfix/Refactor/Docs/CI/CD), e Checklist (Lint, Build, Docs)

**Impacto:** 2 arquivos | +58 / -0

---

#### 🐳 Commit 4 — `3893176` — Docker Build + Release Notes (2026-02-15)

Pipeline completo de CI/CD com build Docker e automação de release notes.

**Workflow `.github/workflows/ci.yml` — CI Check:**
- **Trigger:** `pull_request` para `main`
- **Steps:** Checkout → Setup Node.js 20 (com cache npm) → `npm ci` → `npm run lint` → `npm run build`
- **Objetivo:** Garantir qualidade do código antes do merge

**Workflow `.github/workflows/docker.yml` — Docker Build:**
- **Trigger:** `pull_request closed` (merged) para `main`
- **Condição:** Executa apenas se `github.event.pull_request.merged == true`
- **Steps:**
  1. Checkout do código
  2. Geração de tag de data (`YYYYMMDD`)
  3. Login no Docker Hub via secrets (`DOCKER_HUB_USERNAME`, `DOCKER_HUB_PASSWORD`)
  4. Build e push com tags `latest` + `YYYYMMDD`
- **Registry:** Docker Hub (`${{ secrets.DOCKER_HUB_USERNAME }}/lab-app`)

**Workflow `.github/workflows/release-notes.yaml` — Release Notes Automator:**
- **Trigger:** `pull_request closed` (merged) para `main` **com alterações em** `docs/release_notes.md`
- **Versionamento sequencial:** Padrão `1.N.YYYYMMDD.1`:
  1. Busca a tag mais recente no padrão `1.*.*.1`
  2. Incrementa `N` automaticamente
  3. Gera nova tag com data atual
- **Criação de Release:** Usa `softprops/action-gh-release@v2` com conteúdo de `docs/release_notes.md`

**Template `docs/release_notes.md`:**
- Estrutura: Version (Data + Tag), O que mudou (Features, Correções, Melhorias), Impacto

**Impacto:** 4 arquivos | +148 / -0

---

### Type
- [x] Feature
- [ ] Bugfix
- [x] Refactor
- [x] Docs
- [x] CI/CD

### Resumo técnico

| Área | Antes | Depois |
|------|-------|--------|
| Estilização | CSS Modules (5 arquivos, ~479 linhas) | Tailwind CSS utilities + variáveis CSS |
| Navegação | Embutida no Layout | Sidebar standalone com drawer mobile |
| Loading states | Texto simples ("Carregando...") | Skeleton components animados |
| Notificações | Inexistente | Toast system com variantes e auto-dismiss |
| CI Pipeline | Inexistente | CI Check (lint + build) no PR |
| PR Automation | Manual | Auto-criação via GitHub Actions |
| Docker Build | Manual | Automático no merge para main |
| Release Notes | Inexistente | Tag sequencial + GitHub Release automático |
| Documentação | Parcial | product_doc, tutorial, about_me, websocket |

### Dependências adicionadas
- `tailwindcss` — Framework CSS utility-first
- `postcss` — Processador CSS
- `autoprefixer` — Prefixos de vendor automáticos
- `@tailwindcss/postcss` — Plugin PostCSS para Tailwind

### Secrets necessários (GitHub)
- `DOCKER_HUB_USERNAME` — Usuário do Docker Hub
- `DOCKER_HUB_PASSWORD` — Senha/token do Docker Hub
- `GITHUB_TOKEN` — Automático (para PR e Release)

### Checklist
- [ ] Lint passando (`npm run lint`)
- [ ] Build passando (`npm run build`)
- [x] Documentação atualizada (se aplicável)
