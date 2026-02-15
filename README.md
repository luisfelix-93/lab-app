# Support.io Labs

**Support.io Labs** é uma plataforma de aprendizado interativo focada em DevOps. O projeto oferece um ambiente seguro e simulado para estudantes e profissionais praticarem Infraestrutura como Código (IaC) e orquestração de containers sem custos de nuvem.

![Support.io Labs Screenshot](/public/support-io_labs-logo.png)

## 🚀 Funcionalidades

- **Ambiente Simulado**: Utiliza **LocalStack** para simular serviços AWS (S3, Lambda, EC2, etc.) localmente.
- **Execução Isolada**: Cada laboratório roda em um container **Docker** efêmero, garantindo segurança e reprodutibilidade.
- **Suporte Multi-Linguagem**:
  - **Terraform**: Provisionamento de infraestrutura.
  - **Ansible**: Automação e configuração de servidores.
  - **Kubernetes (K3s)**: Orquestração de containers.
- **Feedback em Tempo Real**: Logs de execução transmitidos via WebSocket.
- **Trilhas de Aprendizado**: Caminhos estruturados (ex: "DevOps Básico", "K8s Avançado").
- **Sidebar Responsiva**: Navegação lateral com drawer mobile, links dinâmicos por trilha e seletor de tema (light/dark/system).
- **Loading States Visuais**: Skeleton components animados para melhor percepção de carregamento.
- **Notificações Toast**: Sistema de feedback visual com variantes (success, error, info, warning).
- **CI/CD Automatizado**: Pipeline completo de integração e entrega contínua via GitHub Actions.

## 🛠️ Tecnologias

### Frontend
- **React** + **TypeScript** + **Vite**
- **Tailwind CSS** (estilização utility-first)
- **Monaco Editor** (para a IDE web)
- **React Router** (navegação)
- **Lucide React** (ícones)

### Backend (API)
- **Go (Golang)**
- **Echo Framework** (HTTP)
- **Gorilla WebSocket** (comunicação real-time)
- **SQLite** (banco de dados)

### Infraestrutura
- **Docker** & **Docker Compose**
- **LocalStack** (simulador AWS)
- **Nginx** (Proxy Reverso e Web Server)

### CI/CD
- **GitHub Actions** — Pipelines automatizados
- **Docker Hub** — Registry de imagens
- **GitHub Releases** — Versionamento automático

## 📦 Como Executar

### Pré-requisitos
- [Docker](https://www.docker.com/) e Docker Compose instalados.
- [Node.js](https://nodejs.org/) (opcional, apenas para desenvolvimento local do frontend).

### Rodando com Docker (Recomendado)

A maneira mais fácil de subir todo o ambiente (Frontend + Backend + LocalStack) é usando o Docker Compose.

1. **Clone o repositório**:
   ```bash
   git clone https://github.com/luisfelix-93/lab-devops.git
   cd lab-devops
   ```

2. **Inicie os serviços**:
   ```bash
   docker-compose up --build
   ```

3. **Acesse a aplicação**:
   - Frontend: `http://localhost:3000`
   - API: `http://localhost:8080`
   - LocalStack: `http://localhost:4566`

### Desenvolvimento Local (Frontend)

Se você quiser rodar apenas o frontend localmente para desenvolvimento:

1. Instale as dependências:
   ```bash
   cd lab-app
   npm install
   ```

2. Inicie o servidor de desenvolvimento:
   ```bash
   npm run dev
   ```
   O app estará em `http://localhost:5173`.

## 🔄 CI/CD Pipeline

O projeto possui um pipeline completo de integração e entrega contínua:

```
Push (branch) → Auto PR → CI Check → Merge → Docker Build → Release Notes
```

| Etapa | Workflow | Trigger | Ação |
|-------|----------|---------|------|
| **PR Automático** | `auto-pr.yml` | Push em qualquer branch (exceto `main`) | Cria PR com body de `docs/PR_Summary.md` |
| **CI Check** | `ci.yml` | Pull Request para `main` | Executa `npm run lint` + `npm run build` |
| **Docker Build** | `docker.yml` | PR merged para `main` | Build e push para Docker Hub (`latest` + `YYYYMMDD`) |
| **Release Notes** | `release-notes.yaml` | PR merged com alterações em `docs/release_notes.md` | Cria GitHub Release com tag `1.N.YYYYMMDD.1` |

### Secrets necessários

| Secret | Descrição |
|--------|-----------|
| `DOCKER_HUB_USERNAME` | Usuário do Docker Hub |
| `DOCKER_HUB_PASSWORD` | Senha ou Access Token do Docker Hub |
| `GITHUB_TOKEN` | Automático — usado para criar PRs e Releases |

## 📂 Estrutura do Projeto

```
lab-devops/
├── cmd/                    # Entrypoints da aplicação Go
├── internal/               # Código fonte do Backend (API, Services, Executors)
├── lab-app/                # Código fonte do Frontend (React)
│   ├── src/
│   │   ├── components/     # Componentes reutilizáveis
│   │   │   ├── Card/       # Card genérico
│   │   │   ├── Layout/     # Layout principal
│   │   │   ├── Sidebar/    # Navegação lateral responsiva
│   │   │   ├── Skeleton/   # Loading skeleton animado
│   │   │   └── Toast/      # Sistema de notificações
│   │   ├── pages/          # Páginas (Dashboard, Tracks, LabView, etc.)
│   │   └── services/       # Integração com a API
│   ├── nginx/              # Configuração do Nginx
│   ├── tailwind.config.js  # Design tokens Tailwind
│   └── Dockerfile          # Build do Frontend
├── .github/workflows/      # Pipelines CI/CD
│   ├── auto-pr.yml         # Criação automática de PR
│   ├── ci.yml              # Lint + Build check
│   ├── docker.yml          # Docker Build & Push
│   └── release-notes.yaml  # Automação de Release Notes
├── docs/                   # Documentação técnica
│   ├── PR_Summary.md       # Template de PR (usado pelo auto-pr)
│   ├── release_notes.md    # Release notes (usado pelo release automator)
│   ├── product_doc.md      # Documentação do produto
│   ├── tutorial.md         # Tutorial para novos usuários
│   ├── about_me.md         # Sobre o desenvolvedor
│   └── api_doc.md          # Documentação da API
├── docker-compose.yaml     # Orquestração dos serviços
└── README.md
```

## 📚 Documentação

| Documento | Descrição |
|-----------|-----------|
| [`docs/product_doc.md`](docs/product_doc.md) | Visão geral do produto e arquitetura |
| [`docs/tutorial.md`](docs/tutorial.md) | Tutorial guiado para primeiros passos |
| [`docs/api_doc.md`](docs/api_doc.md) | Endpoints e contrato da API |
| [`docs/websocket.md`](docs/websocket.md) | Protocolo WebSocket para execução de labs |
| [`docs/about_me.md`](docs/about_me.md) | Informações sobre o desenvolvedor |
| [`docs/PR_Summary.md`](docs/PR_Summary.md) | Template de Pull Request |
| [`docs/release_notes.md`](docs/release_notes.md) | Release notes da versão atual |

## 🤝 Contribuição

Contribuições são bem-vindas! Sinta-se à vontade para abrir Issues ou Pull Requests.

1. Faça um Fork do projeto.
2. Crie uma Branch para sua feature (`git checkout -b feature/NovaFeature`).
3. Faça o Commit (`git commit -m 'Adicionando nova feature'`).
4. Faça o Push (`git push origin feature/NovaFeature`).
5. Abra um Pull Request — o pipeline cuida do resto!

> **Nota:** Ao fazer push, um PR é criado automaticamente usando o conteúdo de `docs/PR_Summary.md`. Certifique-se de atualizar esse arquivo antes do push.

## 📄 Licença

Este projeto está sob a licença MIT. Veja o arquivo [LICENSE](LICENSE) para mais detalhes.
