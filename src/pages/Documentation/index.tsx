import styles from './style.module.css';

export default function Documentation() {
    return (
        <div className={styles.container}>
            <header className={styles.header}>
                <h1>Documentação Técnica</h1>
                <p>Visão geral, arquitetura e guia do projeto Lab DevOps.</p>
            </header>

            <section className={styles.section}>
                <h2>Visão Geral</h2>
                <p>
                    O <strong>Support.io_labs</strong> é um ambiente de aprendizado interativo projetado para praticar habilidades de DevOps,
                    como Terraform, Ansible e Kubernetes. A plataforma permite que os usuários executem "laboratórios" em um ambiente
                    simulado e seguro, recebendo feedback em tempo real.
                </p>
                <p>
                    O sistema utiliza <strong>LocalStack</strong> para simular recursos de nuvem (como AWS S3, Lambda, etc.) localmente
                    e <strong>Docker</strong> para isolar a execução de cada laboratório, garantindo segurança e reprodutibilidade.
                </p>
            </section>

            <section className={styles.section}>
                <h2>Funcionalidades Principais</h2>
                <div className={styles.featureGrid}>
                    <div className={styles.featureCard}>
                        <h3>Execução de IaC</h3>
                        <p>Suporte para Terraform e Ansible, com arquitetura extensível para outras ferramentas.</p>
                    </div>
                    <div className={styles.featureCard}>
                        <h3>Feedback em Tempo Real</h3>
                        <p>Logs de execução são transmitidos via WebSocket instantaneamente para o usuário.</p>
                    </div>
                    <div className={styles.featureCard}>
                        <h3>Ambiente Simulado</h3>
                        <p>Uso do LocalStack para simular serviços de nuvem sem custos e com total segurança.</p>
                    </div>
                    <div className={styles.featureCard}>
                        <h3>Isolamento via Docker</h3>
                        <p>Cada execução roda em um container efêmero, garantindo um ambiente limpo a cada tentativa.</p>
                    </div>
                    <div className={styles.featureCard}>
                        <h3>Trilhas de Aprendizado</h3>
                        <p>Organização de laboratórios em sequências lógicas para guiar o aprendizado do usuário.</p>
                    </div>
                    <div className={styles.featureCard}>
                        <h3>Validação Automática</h3>
                        <p>Verificação automática dos resultados dos laboratórios para confirmar o sucesso.</p>
                    </div>
                </div>
            </section>

            <section className={styles.section}>
                <h2>Arquitetura</h2>
                <p>O projeto segue uma arquitetura em camadas para separação de responsabilidades:</p>
                <ul>
                    <li><strong>Presentation Layer (API)</strong>: Gerencia requisições HTTP e WebSocket (Go, Echo).</li>
                    <li><strong>Business Logic Layer (Service)</strong>: Orquestra a lógica de negócios e fluxo dos laboratórios.</li>
                    <li><strong>Data Access Layer (Repository)</strong>: Abstrai o acesso ao banco de dados SQLite.</li>
                    <li><strong>Execution Layer (Executor)</strong>: Gerencia a execução de código em containers Docker.</li>
                </ul>
            </section>

            <section className={styles.section}>
                <h2>Tecnologias</h2>
                <div className={styles.techStack}>
                    <span className={styles.techBadge}>Golang</span>
                    <span className={styles.techBadge}>React + TypeScript</span>
                    <span className={styles.techBadge}>Docker</span>
                    <span className={styles.techBadge}>LocalStack</span>
                    <span className={styles.techBadge}>SQLite</span>
                    <span className={styles.techBadge}>Terraform</span>
                    <span className={styles.techBadge}>Ansible</span>
                    <span className={styles.techBadge}>Kubernetes (K3s)</span>
                </div>
            </section>

            <section className={styles.section}>
                <h2>Como Executar</h2>
                <p>A maneira mais simples de rodar o projeto é utilizando o Docker Compose.</p>

                <h3>Pré-requisitos</h3>
                <ul>
                    <li>Docker</li>
                    <li>Docker Compose</li>
                </ul>

                <h3>Passos</h3>
                <p>1. Clone o repositório e inicie os serviços:</p>
                <div className={styles.codeBlock}>
                    <pre>
                        {`git clone https://github.com/luisfelix-93/lab-devops.git
cd lab-devops
docker-compose up --build`}
                    </pre>
                </div>
                <p>
                    Isso iniciará a API, o LocalStack e criará a rede Docker necessária.
                    A aplicação estará disponível em <code>http://localhost:5173</code> (frontend) e a API em <code>http://localhost:8080</code>.
                </p>
            </section>
        </div>
    );
}
