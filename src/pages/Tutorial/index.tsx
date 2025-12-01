import { Link } from 'react-router-dom';
import { Map, Play, CheckCircle } from 'lucide-react';
import styles from './style.module.css';

export default function Tutorial() {
    return (
        <div className={styles.container}>
            <header className={styles.header}>
                <h1>Como usar o Support.io Labs</h1>
                <p>Um guia rápido para você começar a praticar DevOps hoje mesmo.</p>
            </header>

            <div className={styles.step}>
                <div className={styles.stepHeader}>
                    <div className={styles.stepNumber}>1</div>
                    <h2>Escolha uma Trilha</h2>
                </div>
                <div className={styles.stepContent}>
                    <p>
                        Comece navegando pela página de <strong>Trilhas</strong>. As trilhas são caminhos de aprendizado organizados
                        que agrupam laboratórios por tema e nível de dificuldade (ex: Terraform Básico, Ansible Avançado).
                    </p>
                    <p>
                        Ao selecionar uma trilha, você verá a lista de laboratórios disponíveis e seu progresso atual.
                    </p>
                    <div className={styles.iconGrid}>
                        <div className={styles.iconItem}>
                            <Map size={48} color="var(--primary)" />
                            <span>Trilhas</span>
                        </div>
                    </div>
                </div>
            </div>

            <div className={styles.step}>
                <div className={styles.stepHeader}>
                    <div className={styles.stepNumber}>2</div>
                    <h2>O Ambiente de Trabalho</h2>
                </div>
                <div className={styles.stepContent}>
                    <p>
                        Ao entrar em um laboratório, você verá nossa IDE integrada dividida em três partes:
                    </p>
                    <ul>
                        <li><strong>Instruções (Esquerda):</strong> O passo a passo do que você deve fazer.</li>
                        <li><strong>Editor de Código (Centro):</strong> Onde você escreverá seus scripts (Terraform, Ansible, etc.).</li>
                        <li><strong>Terminal (Direita/Baixo):</strong> Onde você verá os logs de execução em tempo real.</li>
                    </ul>
                </div>
            </div>

            <div className={styles.step}>
                <div className={styles.stepHeader}>
                    <div className={styles.stepNumber}>3</div>
                    <h2>Executar e Validar</h2>
                </div>
                <div className={styles.stepContent}>
                    <p>
                        Depois de escrever seu código, use os botões na barra superior:
                    </p>
                    <ul>
                        <li><strong>Executar:</strong> Roda seu código no ambiente isolado e mostra o resultado no terminal. Use isso para testar se tudo funciona como esperado.</li>
                        <li><strong>Validar:</strong> Executa testes automáticos para verificar se você completou o desafio corretamente. Se passar, o laboratório é marcado como concluído!</li>
                    </ul>
                    <div className={styles.iconGrid}>
                        <div className={styles.iconItem}>
                            <Play size={32} />
                            <span>Executar</span>
                        </div>
                        <div className={styles.iconItem}>
                            <CheckCircle size={32} color="var(--success)" />
                            <span>Validar</span>
                        </div>
                    </div>
                </div>
            </div>

            <div className={styles.ctaSection}>
                <Link to="/tracks" className={styles.ctaButton}>
                    Começar Agora
                </Link>
            </div>
        </div>
    );
}
