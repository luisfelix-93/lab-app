# Release Notes

## Version
- **Data:** 2026-02-15
- **Tag:** 1.1.20260215.1

## O que mudou

### Novas Features

- **Sidebar responsiva** — Novo componente de navegação lateral com suporte mobile (drawer com backdrop), links dinâmicos para trilhas/labs, seletor de tema (light/dark/system) e ícones Lucide
- **Toast notifications** — Sistema de notificações com variantes (success, error, info, warning), auto-dismiss e animações de entrada/saída
- **Skeleton loading** — Componente de loading animado (`pulse`) substituindo textos genéricos de carregamento
- **CI Pipeline** — Workflow `ci.yml` que executa lint e build automaticamente em Pull Requests para `main`
- **PR automático** — Workflow `auto-pr.yml` que cria Pull Requests automaticamente ao fazer push em branches (exceto `main`), usando `docs/PR_Summary.md` como body
- **Docker Build automático** — Workflow `docker.yml` que faz build e push da imagem Docker para Docker Hub ao merge do PR, com tags `latest` e `YYYYMMDD`
- **Release Notes Automator** — Workflow `release-notes.yaml` que cria GitHub Releases automaticamente com versionamento sequencial `1.N.YYYYMMDD.1` baseado no conteúdo de `docs/release_notes.md`
- **Documentação expandida** — Novos documentos: `about_me.md`, `product_doc.md`, `tutorial.md`

### Correções

- **LabView** — Botão "Validar" removido e consolidado com "Executar"; modal de sucesso agora exibe em qualquer conclusão
- **Terminal overflow** — Corrigido scroll do terminal de `overflow: hidden` para `overflow: auto`
- **Tipagem** — Correções de tipos em `src/types.ts` e ajustes de imports em múltiplas páginas
- **Dockerfile** — Correção na configuração de build
- **Nginx** — Ajuste na configuração do proxy reverso

### Melhorias

- **Migração CSS Modules → Tailwind CSS** — Eliminação de 5 arquivos CSS Modules (~479 linhas) em favor de utility classes Tailwind, resultando em código mais consistente e manutenível
- **Dashboard reescrito** — Cards com layout flexbox, ícones, indicadores de progresso e hover effects
- **Página de Trilhas refatorada** — Grid responsivo (`1/2/3 colunas`), skeleton loading, animações hover com gradient decorativo
- **Layout centralizado** — Componente `Layout` reescrito com Tailwind, separação de responsabilidades com `Sidebar`
- **Design tokens unificados** — `tailwind.config.js` mapeia as variáveis CSS existentes (`--bg-page`, `--primary`, etc.) para classes Tailwind

## Impacto

- **UX significativamente melhorada** — Navegação lateral com drawer mobile, loading states visuais, e sistema de notificações toast tornam a experiência muito mais polida
- **Pipeline CI/CD completo** — Push → PR automático → CI Check (lint + build) → Merge → Docker Build + Push → Release Notes com tag sequencial. Ciclo completo de entrega contínua
- **Manutenibilidade** — Migração para Tailwind reduz duplicação de estilos e facilita refatorações futuras
- **Documentação** — Novos documentos (produto, tutorial, sobre) facilitam onboarding de novos colaboradores

## Dependências adicionadas
- `tailwindcss` — Framework CSS utility-first
- `postcss` — Processador CSS
- `autoprefixer` — Prefixos de vendor automáticos
- `@tailwindcss/postcss` — Plugin PostCSS para Tailwind

## Estatísticas
- **Arquivos alterados:** 41
- **Adições:** +1.677 linhas
- **Remoções:** -683 linhas
- **Commits:** 4
