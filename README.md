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
- **Validação Automática**: Verificação de desafios para confirmar o aprendizado.
- **Trilhas de Aprendizado**: Caminhos estruturados (ex: "DevOps Básico", "K8s Avançado").

## 🛠️ Tecnologias

### Frontend
- **React** + **TypeScript** + **Vite**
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

## 📂 Estrutura do Projeto

```
lab-devops/
├── cmd/                # Entrypoints da aplicação Go
├── internal/           # Código fonte do Backend (API, Services, Executors)
├── lab-app/            # Código fonte do Frontend (React)
│   ├── src/
│   │   ├── components/ # Componentes reutilizáveis
│   │   ├── pages/      # Páginas da aplicação (Dashboard, LabView, etc.)
│   │   └── services/   # Integração com a API
│   ├── nginx/          # Configuração do Nginx
│   └── Dockerfile      # Build do Frontend
├── docker-compose.yaml # Orquestração dos serviços
└── docs/               # Documentação técnica detalhada
```

## 🤝 Contribuição

Contribuições são bem-vindas! Sinta-se à vontade para abrir Issues ou Pull Requests.

1. Faça um Fork do projeto.
2. Crie uma Branch para sua feature (`git checkout -b feature/NovaFeature`).
3. Faça o Commit (`git commit -m 'Adicionando nova feature'`).
4. Faça o Push (`git push origin feature/NovaFeature`).
5. Abra um Pull Request.

## 📄 Licença

Este projeto está sob a licença MIT. Veja o arquivo [LICENSE](LICENSE) para mais detalhes.
