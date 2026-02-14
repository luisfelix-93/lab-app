import { Github, Mail } from 'lucide-react';
import styles from './style.module.css';

export default function About() {
    return (
        <div className={styles.container}>
            <header className={styles.header}>
                <h1>Sobre o Support.io Labs</h1>
                <p>Democratizando o conhecimento em DevOps através da prática.</p>
            </header>

            <div className={styles.content}>
                <h2>Nossa Missão</h2>
                <p>
                    Acreditamos que a melhor maneira de aprender DevOps é colocando a mão na massa.
                    O <strong>Support.io Labs</strong> nasceu da necessidade de criar um ambiente seguro,
                    acessível e interativo onde estudantes e profissionais pudessem praticar ferramentas
                    como Terraform, Ansible e Kubernetes sem o medo de quebrar ambientes de produção ou
                    incorrer em custos elevados de nuvem.
                </p>
                <p>
                    Utilizamos tecnologias de ponta para simular ambientes reais, permitindo que você
                    cometa erros, aprenda com eles e valide seu conhecimento de forma instantânea.
                </p>

                <h2>Open Source</h2>
                <p>
                    Este é um projeto de código aberto. Acreditamos na colaboração comunitária para
                    construir ferramentas de ensino melhores. Se você tem ideias de novos laboratórios,
                    melhorias na plataforma ou encontrou algum bug, adoraríamos sua contribuição.
                </p>

                <div className={styles.links}>
                    <a
                        href="https://github.com/luisfelix-93/support-io-labs"
                        target="_blank"
                        rel="noopener noreferrer"
                        className={`${styles.linkButton} ${styles.githubButton}`}
                    >
                        <Github size={20} />
                        GitHub
                    </a>
                    <a
                        href="luis.felix.filho@hotmail.com"
                        className={`${styles.linkButton} ${styles.contactButton}`}
                    >
                        <Mail size={20} />
                        Contato
                    </a>
                </div>
            </div>
        </div>
    );
}
