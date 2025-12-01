import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { api } from '../../services/api';
import styles from './style.module.css';

export default function CreateTrack() {
    const navigate = useNavigate();
    const [title, setTitle] = useState('');
    const [description, setDescription] = useState('');
    const [isSubmitting, setIsSubmitting] = useState(false);

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        if (!title) return;

        setIsSubmitting(true);
        try {
            await api.createTrack({
                title,
                description,
            });
            navigate('/admin/tracks');
        } catch (error) {
            console.error("Failed to create track", error);
        } finally {
            setIsSubmitting(false);
        }
    };

    return (
        <div className={styles.container}>
            <header className={styles.header}>
                <h1>Nova Trilha</h1>
                <p>Crie uma nova trilha de aprendizado para organizar os laboratórios.</p>
            </header>

            <form onSubmit={handleSubmit} className={styles.form}>
                <div className={styles.formGroup}>
                    <label htmlFor="title">Título da Trilha</label>
                    <input
                        id="title"
                        type="text"
                        value={title}
                        onChange={e => setTitle(e.target.value)}
                        placeholder="Ex: DevOps Avançado"
                        required
                        disabled={isSubmitting}
                    />
                </div>

                <div className={styles.formGroup}>
                    <label htmlFor="description">Descrição</label>
                    <textarea
                        id="description"
                        value={description}
                        onChange={e => setDescription(e.target.value)}
                        placeholder="Descreva o objetivo desta trilha..."
                        rows={5}
                        disabled={isSubmitting}
                    />
                </div>

                <div className={styles.actions}>
                    <button
                        type="button"
                        className="button-secondary"
                        onClick={() => navigate('/admin/tracks')}
                        disabled={isSubmitting}
                    >
                        Cancelar
                    </button>
                    <button
                        type="submit"
                        className="button-primary"
                        disabled={isSubmitting}
                    >
                        {isSubmitting ? 'Criando...' : 'Criar Trilha'}
                    </button>
                </div>
            </form>
        </div>
    );
}
