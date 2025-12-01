
import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { Loader2, PlayCircle, Sparkles } from 'lucide-react';
import Card from '../../components/Card';
import styles from './style.module.css';
import { api } from '../../services/api';
import type { Track, Lab } from '../../types';

interface TrackProgress extends Track {
    progress: number; // 0-100
    completedLabs: number;
    totalLabs: number;
}

interface InProgressLab extends Lab {
    updated_at: string;
}

interface NewLab extends Lab {
    created_at_formatted: string;
}

export default function Dashboard() {
    const [tracksProgress, setTracksProgress] = useState<TrackProgress[]>([]);
    const [inProgressLabs, setInProgressLabs] = useState<InProgressLab[]>([]);
    const [newLabs, setNewLabs] = useState<NewLab[]>([]);
    const [isLoading, setIsLoading] = useState(true);

    useEffect(() => {
        const loadDashboardData = async () => {
            try {
                setIsLoading(true);
                const [tracks, labs] = await Promise.all([
                    api.getTracks(),
                    api.getLabs()
                ]);

                // Fetch details for all labs to check status
                const labDetailsPromises = labs.map(lab => api.getLabById(lab.id));
                const labDetails = await Promise.all(labDetailsPromises);

                // Calculate Track Progress
                const completedLabIds = labDetails
                    .filter(detail => detail.workspace.status === 'completed')
                    .map(detail => detail.lab.id);

                const progressData = tracks.map(track => {
                    const trackLabs = labs.filter(l => l.track_id === track.id);
                    const totalLabs = trackLabs.length;
                    const completedCount = trackLabs.filter(l => completedLabIds.includes(l.id)).length;
                    const progress = totalLabs > 0 ? Math.round((completedCount / totalLabs) * 100) : 0;

                    return {
                        ...track,
                        progress,
                        completedLabs: completedCount,
                        totalLabs
                    };
                });

                setTracksProgress(progressData);

                // Filter In-Progress Labs
                const inProgress = labDetails
                    .filter(detail => detail.workspace.status === 'in_progress')
                    .sort((a, b) => new Date(b.workspace.updated_at).getTime() - new Date(a.workspace.updated_at).getTime())
                    .slice(0, 3)
                    .map(detail => ({
                        ...detail.lab,
                        updated_at: new Date(detail.workspace.updated_at).toLocaleDateString()
                    }));
                
                setInProgressLabs(inProgress);

                // Filter New Labs
                const recentLabs = labs
                    .sort((a, b) => new Date(b.created_at).getTime() - new Date(a.created_at).getTime())
                    .slice(0, 3)
                    .map(lab => ({
                        ...lab,
                        created_at_formatted: new Date(lab.created_at).toLocaleDateString()
                    }));
                setNewLabs(recentLabs);

            } catch (error) {
                console.error("Failed to load dashboard data", error);
            } finally {
                setIsLoading(false);
            }
        };

        loadDashboardData();
    }, []);

    if (isLoading) {
        return (
            <div className={styles.container} style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', height: '50vh' }}>
                <Loader2 className="spinner" size={48} color="var(--primary)" />
            </div>
        );
    }

    return (
        <div className={styles.container}>
            <h1 className={styles.title}>Dashboard</h1>
            <div className={styles.grid}>
                <Card>
                    <h3 className={styles.cardTitle}>Continue de Onde Parou</h3>
                    {inProgressLabs.length === 0 ? (
                        <p className={styles.text}>Nenhum laboratório em andamento.</p>
                    ) : (
                        <ul className={styles.labList}>
                            {inProgressLabs.map(lab => (
                                <li key={lab.id} className={styles.labItem} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                                    <div>
                                        <div style={{ fontWeight: 500, color: 'var(--text-primary)' }}>{lab.title}</div>
                                        <div style={{ fontSize: '0.8rem' }}>Atualizado em {lab.updated_at}</div>
                                    </div>
                                    <Link to={`/ labs / ${ lab.id } `}>
                                        <button className="button-primary" style={{ padding: '0.5rem 1rem', fontSize: '0.9rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                                            <PlayCircle size={16} />
                                            Retomar
                                        </button>
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    )}
                </Card>
                
                <Card>
                    <h3 className={styles.cardTitle}>Progresso das Trilhas</h3>
                    {tracksProgress.length === 0 ? (
                         <p className={styles.text}>Nenhuma trilha encontrada.</p>
                    ) : (
                        <ul className={styles.trackList}>
                            {tracksProgress.map(track => (
                                <li key={track.id} className={styles.trackItem}>
                                    <div className={styles.trackHeader}>
                                        <span>{track.title}</span>
                                        <span className={styles.trackPercentage}>{track.progress}%</span>
                                    </div>
                                    <div className={styles.progressBar}>
                                        <div 
                                            className={styles.progressFill} 
                                            style={{ width: `${ track.progress }% ` }}
                                        ></div>
                                    </div>
                                    <div style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                                        {track.completedLabs} de {track.totalLabs} labs concluídos
                                    </div>
                                </li>
                            ))}
                        </ul>
                    )}
                </Card>

                <Card>
                    <h3 className={styles.cardTitle}>Descubra Novos Laboratórios</h3>
                    {newLabs.length === 0 ? (
                        <p className={styles.text}>Nenhum laboratório encontrado.</p>
                    ) : (
                        <ul className={styles.labList}>
                            {newLabs.map(lab => (
                                <li key={lab.id} className={styles.labItem} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                                    <div>
                                        <div style={{ fontWeight: 500, color: 'var(--text-primary)' }}>{lab.title}</div>
                                        <div style={{ fontSize: '0.8rem' }}>Adicionado em {lab.created_at_formatted}</div>
                                    </div>
                                    <Link to={`/labs/${ lab.id } `}>
                                        <button className="button-secondary" style={{ padding: '0.4rem 0.8rem', fontSize: '0.8rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                                            <Sparkles size={14} />
                                            Ver
                                        </button>
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    )}
                </Card>
            </div>
        </div>
    );
}

