import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { PlusSquare, LayoutDashboard, History, Award, Settings, Loader2 } from 'lucide-react';
import Card from '../../components/Card';
import styles from './style.module.css';
import { api } from '../../services/api';
import type { Track, Lab, LabDetailsResponse } from '../../types';

interface CompletedLab extends Lab {
    completed_at?: string; // We might not have this yet, but we can use updated_at from workspace
}

interface Badge {
    id: string;
    title: string;
    description: string;
}

export default function Profile() {
    const [completedLabs, setCompletedLabs] = useState<CompletedLab[]>([]);
    const [badges, setBadges] = useState<Badge[]>([]);
    const [isLoading, setIsLoading] = useState(true);

    useEffect(() => {
        const loadProfileData = async () => {
            try {
                setIsLoading(true);
                const [tracks, labs] = await Promise.all([
                    api.getTracks(),
                    api.getLabs()
                ]);

                // Fetch details for all labs to check status
                // Note: In a real large app, this would be inefficient. 
                // Ideally the backend would provide a /me/progress endpoint.
                const labDetailsPromises = labs.map(lab =>
                    api.getLabById(lab.id).catch(err => {
                        console.warn(`Failed to fetch details for lab ${lab.id}`, err);
                        return null;
                    })
                );
                const labDetailsResults = await Promise.all(labDetailsPromises);
                const labDetails = labDetailsResults.filter((detail): detail is LabDetailsResponse => detail !== null);

                const completed = labDetails
                    .filter(detail => detail.workspace.status === 'completed')
                    .sort((a, b) => new Date(b.workspace.updated_at).getTime() - new Date(a.workspace.updated_at).getTime())
                    .map(detail => ({
                        ...detail.lab,
                        completed_at: new Date(detail.workspace.updated_at).toLocaleDateString()
                    }));

                setCompletedLabs(completed);

                // Calculate Badges (Completed Tracks)
                const earnedBadges: Badge[] = [];
                tracks.forEach(track => {
                    // Get labs for this track
                    const trackLabs = labs.filter(l => l.track_id === track.id);

                    if (trackLabs.length > 0) {
                        // Check if all labs in this track are completed
                        const allCompleted = trackLabs.every(trackLab =>
                            completed.some(completedLab => completedLab.id === trackLab.id)
                        );

                        if (allCompleted) {
                            earnedBadges.push({
                                id: track.id,
                                title: track.title,
                                description: `Completou todos os laboratórios da trilha ${track.title}.`
                            });
                        }
                    }
                });

                setBadges(earnedBadges);

            } catch (error) {
                console.error("Failed to load profile data", error);
            } finally {
                setIsLoading(false);
            }
        };

        loadProfileData();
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
            <header className={styles.header}>
                <h1 className={styles.title}>Meu Perfil</h1>
                <p style={{ color: 'var(--text-secondary)' }}>Gerencie seu progresso e configurações</p>
            </header>

            <div className={styles.grid}>
                {/* Histórico */}
                <Card>
                    <h3 className={styles.sectionTitle}>
                        <History size={20} />
                        Histórico de Conclusão
                    </h3>
                    {completedLabs.length === 0 ? (
                        <p style={{ color: 'var(--text-secondary)', fontStyle: 'italic' }}>Nenhum laboratório concluído ainda.</p>
                    ) : (
                        <ul className={styles.list}>
                            {completedLabs.slice(0, 3).map(lab => (
                                <li key={lab.id} className={styles.listItem}>
                                    <strong>{lab.title}</strong>
                                    <div style={{ fontSize: '0.85rem', color: 'var(--text-secondary)', marginTop: '0.25rem' }}>
                                        Concluído em {lab.completed_at}
                                    </div>
                                </li>
                            ))}
                        </ul>
                    )}
                </Card>

                {/* Medalhas */}
                <Card>
                    <h3 className={styles.sectionTitle}>
                        <Award size={20} />
                        Conquistas
                    </h3>
                    {badges.length === 0 ? (
                        <p style={{ color: 'var(--text-secondary)', fontStyle: 'italic' }}>Complete trilhas para ganhar medalhas!</p>
                    ) : (
                        <ul className={styles.list}>
                            {badges.map(badge => (
                                <li key={badge.id} className={styles.listItem}>
                                    <strong>{badge.title}</strong>
                                    <div style={{ fontSize: '0.85rem', color: 'var(--text-secondary)', marginTop: '0.25rem' }}>
                                        {badge.description}
                                    </div>
                                </li>
                            ))}
                        </ul>
                    )}
                </Card>

                {/* Administração */}
                <Card>
                    <h3 className={styles.sectionTitle}>
                        <Settings size={20} />
                        Administração
                    </h3>
                    <div className={styles.adminGrid}>
                        <Link to="/create-lab" className={styles.adminButton}>
                            <div className={styles.adminButtonIcon}>
                                <PlusSquare size={24} />
                            </div>
                            <div className={styles.adminButtonText}>
                                <span className={styles.adminButtonTitle}>Criar Novo Lab</span>
                                <span className={styles.adminButtonDesc}>Adicionar um novo laboratório ao catálogo</span>
                            </div>
                        </Link>

                        <Link to="/admin/tracks" className={styles.adminButton}>
                            <div className={styles.adminButtonIcon}>
                                <LayoutDashboard size={24} />
                            </div>
                            <div className={styles.adminButtonText}>
                                <span className={styles.adminButtonTitle}>Gerenciar Trilhas</span>
                                <span className={styles.adminButtonDesc}>Criar e editar trilhas de aprendizado</span>
                            </div>
                        </Link>
                    </div>
                </Card>
            </div>
        </div>
    );
}
