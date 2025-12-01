import { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { ArrowLeft, Circle, Lock, Play, CheckCircle } from 'lucide-react';
import { api } from '../../services/api';
import type { Track, LabStatus } from '../../types';
import styles from './style.module.css';

export default function TrackDetail() {
    const { id } = useParams<{ id: string }>();
    const [track, setTrack] = useState<Track | null>(null);
    const [labStatuses, setLabStatuses] = useState<Record<string, LabStatus>>({});
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchTrackAndStatuses = async () => {
            if (id) {
                try {
                    const trackData = await api.getTrackById(id);
                    setTrack(trackData || null);

                    if (trackData && trackData.labs) {
                        // Fetch status for each lab
                        const statusPromises = trackData.labs.map(lab => api.getLabById(lab.id));
                        const details = await Promise.all(statusPromises);

                        const statuses: Record<string, LabStatus> = {};
                        details.forEach(d => {
                            // Debug log for status
                            console.log(`Lab ${d.lab.id} status:`, d.workspace?.status);
                            if (d.workspace && d.workspace.status) {
                                statuses[d.lab.id] = d.workspace.status;
                            }
                        });
                        setLabStatuses(statuses);
                    }
                } catch (error) {
                    console.error("Failed to fetch track details", error);
                } finally {
                    setLoading(false);
                }
            }
        };
        fetchTrackAndStatuses();
    }, [id]);

    if (loading) return <div className={styles.loading}>Carregando trilha...</div>;
    if (!track) return <div className={styles.error}>Trilha não encontrada.</div>;

    // Helper to check completion (robust)
    const isCompleted = (labId: string) => {
        const status = labStatuses[labId];
        return status === 'complete' || status === 'completed' as any;
    };

    // Determine the next lab to play
    let nextLabId = null;
    if (track.labs && track.labs.length > 0) {
        const firstIncomplete = track.labs.find(lab => !isCompleted(lab.id));
        nextLabId = firstIncomplete ? firstIncomplete.id : null;
    }

    const isLabLocked = (index: number) => {
        if (index === 0) return false;
        const prevLab = track.labs![index - 1];
        return !isCompleted(prevLab.id);
    };

    return (
        <div className={styles.container}>
            <div className={styles.navHeader}>
                <Link to="/tracks" className={styles.backButton}>
                    <ArrowLeft size={24} />
                    <span>Voltar</span>
                </Link>
            </div>

            <div className={styles.breadcrumbs}>
                <Link to="/tracks">Trilhas</Link> &gt; <span>{track.title}</span>
            </div>

            <header className={styles.header}>
                <h1>{track.title}</h1>
                <p>{track.description}</p>

                {nextLabId ? (
                    <Link to={`/labs/${nextLabId}`} className={styles.ctaButton}>
                        <Play size={20} />
                        Continuar Jornada
                    </Link>
                ) : (
                    track.labs && track.labs.length > 0 && (
                        <div className={styles.completedMessage}>
                            <CheckCircle size={20} />
                            Trilha Concluída!
                        </div>
                    )
                )}
            </header>

            <div className={styles.timeline}>
                {track.labs?.map((lab, index) => {
                    const locked = isLabLocked(index);
                    const completed = isCompleted(lab.id);

                    return (
                        <div key={lab.id} className={`${styles.timelineItem} ${locked ? styles.locked : ''}`}>
                            <div className={styles.timelineIcon}>
                                {completed ? (
                                    <div className={styles.completedIcon}><CheckCircle size={24} /></div>
                                ) : locked ? (
                                    <div className={styles.lockedIcon}><Lock size={20} /></div>
                                ) : (
                                    <div className={styles.currentIcon}><Circle size={24} /></div>
                                )}
                                {index < track.labs!.length - 1 && <div className={styles.line} />}
                            </div>
                            <div className={styles.timelineContent}>
                                <div className={styles.labCard}>
                                    <h3>{lab.title}</h3>
                                    <div className={styles.labMeta}>
                                        <span className={styles.labType}>{lab.type}</span>
                                    </div>
                                    {locked ? (
                                        <span className={styles.lockedText}>Bloqueado</span>
                                    ) : (
                                        <Link to={`/labs/${lab.id}`} className={styles.startLink}>
                                            {completed ? 'Revisar' : 'Iniciar'}
                                        </Link>
                                    )}
                                </div>
                            </div>
                        </div>
                    );
                })}

                {(!track.labs || track.labs.length === 0) && (
                    <p className={styles.emptyState}>Em breve novos desafios nesta trilha.</p>
                )}
            </div>
        </div>
    );
}
