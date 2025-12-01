import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { api } from '../../services/api';
import type { Track } from '../../types';
import styles from './style.module.css';

export default function AdminTracks() {
    const [tracks, setTracks] = useState<Track[]>([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        loadTracks();
    }, []);

    const loadTracks = async () => {
        try {
            const data = await api.getTracks();
            setTracks(data);
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className={styles.container}>
            <div className={styles.header}>
                <h1>Gerenciar Trilhas</h1>
                <Link to="/admin/create-track" className="button-primary">
                    Nova Trilha
                </Link>
            </div>

            <div className={styles.listSection}>
                <h2>Trilhas Existentes</h2>
                {loading ? <p>Carregando...</p> : (
                    <table className={styles.table}>
                        <thead>
                            <tr>
                                <th>Título</th>
                                <th>Descrição</th>
                                <th>Labs</th>
                                <th>Ações</th>
                            </tr>
                        </thead>
                        <tbody>
                            {tracks.map(track => (
                                <tr key={track.id}>
                                    <td>{track.title}</td>
                                    <td>{track.description}</td>
                                    <td>{track.labs?.length || 0}</td>
                                    <td>
                                        <Link to={`/admin/tracks/${track.id}/edit`} className="button-secondary">Editar</Link>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                )}
            </div>
        </div>
    );
}
