import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { api } from '../../services/api';
import type { Track } from '../../types';
import Card from '../../components/Card';
import styles from './style.module.css';

export default function Tracks() {
    const [tracks, setTracks] = useState<Track[]>([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchTracks = async () => {
            try {
                const data = await api.getTracks();
                setTracks(data);
            } catch (error) {
                console.error("Failed to fetch tracks", error);
            } finally {
                setLoading(false);
            }
        };
        fetchTracks();
    }, []);

    if (loading) {
        return <div className={styles.loading}>Carregando trilhas...</div>;
    }

    return (
        <div className={styles.container}>
            <header className={styles.header}>
                <h1>Trilhas de Aprendizado</h1>
                <p>Escolha um caminho e domine novas habilidades.</p>
            </header>

            <div className={styles.grid}>
                {tracks.map(track => (
                    <Link key={track.id} to={`/tracks/${track.id}`} className={styles.cardLink}>
                        <Card>
                            <div className={styles.cardContent}>
                                <h3>{track.title}</h3>
                                <p>{track.description}</p>
                                <div className={styles.meta}>
                                    <span>{track.labs?.length || 0} Labs</span>
                                </div>
                            </div>
                        </Card>
                    </Link>
                ))}
            </div>

            {tracks.length === 0 && (
                <div className={styles.emptyState}>
                    <p>Nenhuma trilha disponível no momento.</p>
                </div>
            )}
        </div>
    );
}
