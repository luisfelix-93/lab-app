import { useState, useEffect } from 'react';
import { useNavigate, useParams, Link } from 'react-router-dom';
import { api } from '../../services/api';
import type { Lab } from '../../types';
import Card from '../../components/Card';
import styles from './style.module.css';

export default function EditTrack() {
    const { id } = useParams<{ id: string }>();
    const navigate = useNavigate();
    const [title, setTitle] = useState('');
    const [description, setDescription] = useState('');
    const [labs, setLabs] = useState<Lab[]>([]);
    const [loading, setLoading] = useState(true);
    const [isSubmitting, setIsSubmitting] = useState(false);

    useEffect(() => {
        if (!id) return;
        loadTrack();
    }, [id]);

    const loadTrack = async () => {
        try {
            const track = await api.getTrackById(id!);
            if (track) {
                setTitle(track.title);
                setDescription(track.description);
                setLabs(track.labs || []);
            } else {
                navigate('/admin/tracks');
            }
        } catch (error) {
            console.error("Failed to load track", error);
            navigate('/admin/tracks');
        } finally {
            setLoading(false);
        }
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        if (!title || !id) return;

        setIsSubmitting(true);
        try {
            await api.updateTrack(id, {
                title,
                description,
            });
            navigate('/admin/tracks');
        } catch (error) {
            console.error("Failed to update track", error);
        } finally {
            setIsSubmitting(false);
        }
    };

    const handleDelete = async () => {
        if (!id || !window.confirm('Tem certeza que deseja excluir esta trilha?')) return;

        setIsSubmitting(true);
        try {
            await api.deleteTrack(id);
            navigate('/admin/tracks');
        } catch (error) {
            console.error("Failed to delete track", error);
            setIsSubmitting(false);
        }
    };

    const handleDeleteLab = async (labId: string) => {
        if (!window.confirm('Tem certeza que deseja excluir este laboratório?')) return;

        try {
            await api.deleteLab(labId);
            setLabs(labs.filter(l => l.id !== labId));
        } catch (error) {
            console.error("Failed to delete lab", error);
        }
    };

    if (loading) {
        return <div className={styles.container}>Carregando...</div>;
    }

    return (
        <div className={styles.container}>
            <header className={styles.header}>
                <h1>Editar Trilha</h1>
                <p>Atualize as informações da trilha.</p>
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
                        className={styles.deleteButton}
                        onClick={handleDelete}
                        disabled={isSubmitting}
                    >
                        Excluir Trilha
                    </button>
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
                        {isSubmitting ? 'Salvando...' : 'Salvar Alterações'}
                    </button>
                </div>
            </form>

            <div className={styles.labsSection}>
                <div className={styles.labsHeader}>
                    <h2>Laboratórios</h2>
                    <Link to="/create-lab" className="button-primary">Novo Lab</Link>
                </div>

                <div className={styles.grid}>
                    {labs.map(lab => (
                        <Card key={lab.id}>
                            <div className={styles.cardContent}>
                                <h3>{lab.title}</h3>
                                <div className={styles.meta}>
                                    <span>Tipo: {lab.type}</span>
                                    <span>Ordem: {lab.lab_order}</span>
                                </div>
                                <div className={styles.cardActions}>
                                    <button
                                        onClick={() => handleDeleteLab(lab.id)}
                                        className={styles.deleteButtonSmall}
                                    >
                                        Excluir
                                    </button>
                                    <Link to={`/admin/labs/${lab.id}/edit`} className="button-secondary" style={{ fontSize: '0.85rem', padding: '0.25rem 0.75rem' }}>
                                        Editar
                                    </Link>
                                </div>
                            </div>
                        </Card>
                    ))}
                    {labs.length === 0 && (
                        <p className={styles.emptyState}>Nenhum laboratório nesta trilha.</p>
                    )}
                </div>
            </div>
        </div>
    );
}
