import { X, ArrowRight, CheckCircle } from 'lucide-react';
import styles from './style.module.css';

interface SuccessModalProps {
    isOpen: boolean;
    onClose: () => void;
    onNextLab: () => void;
}

export default function SuccessModal({ isOpen, onClose, onNextLab }: SuccessModalProps) {
    if (!isOpen) return null;

    return (
        <div className={styles.overlay}>
            <div className={styles.modal}>
                <button className={styles.closeButton} onClick={onClose}>
                    <X size={24} />
                </button>

                <div className={styles.content}>
                    <div className={styles.iconWrapper}>
                        <CheckCircle size={64} className={styles.successIcon} />
                    </div>
                    <h2>Lab Concluído!</h2>
                    <p>Parabéns! Você completou este desafio com sucesso.</p>

                    <div className={styles.actions}>
                        <button className={styles.secondaryButton} onClick={onClose}>
                            Ficar aqui
                        </button>
                        <button className={styles.primaryButton} onClick={onNextLab}>
                            Próximo Lab <ArrowRight size={20} />
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
}
