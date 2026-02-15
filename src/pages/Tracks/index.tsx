import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { api } from '../../services/api';
import type { Track } from '../../types';
import Card from '../../components/Card';
import { BookOpen, ArrowRight } from 'lucide-react';

import Skeleton from '../../components/Skeleton';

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
        return (
            <div className="max-w-7xl mx-auto px-6 py-10">
                <header className="mb-12 text-center">
                    <Skeleton className="mx-auto mb-3 h-10 w-64" />
                    <Skeleton className="mx-auto h-6 w-96 opacity-60" />
                </header>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {[1, 2, 3, 4, 5, 6].map((i) => (
                        <div key={i} className="bg-card rounded-lg p-5 border border-border-subtle h-64 flex flex-col">
                            <Skeleton className="h-6 w-3/4 mb-3" />
                            <Skeleton className="h-4 w-full mb-2 opacity-60" />
                            <Skeleton className="h-4 w-5/6 mb-6 opacity-60" />
                            <div className="mt-auto flex justify-between items-center pt-4 border-t border-border-subtle">
                                <Skeleton className="h-4 w-20" />
                                <Skeleton className="h-4 w-16" />
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        );
    }

    return (
        <div className="max-w-7xl mx-auto px-6 py-10">
            <header className="mb-12 text-center">
                <h1 className="text-4xl font-bold text-text-primary mb-3 tracking-tight">Trilhas de Aprendizado</h1>
                <p className="text-xl text-text-secondary max-w-2xl mx-auto leading-relaxed">
                    Escolha um caminho e domine novas habilidades com nossos laboratórios práticos.
                </p>
            </header>

            {tracks.length > 0 ? (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {tracks.map(track => (
                        <Link key={track.id} to={`/tracks/${track.id}`} className="block group no-underline">
                            <Card className="h-full flex flex-col hover:border-primary/50 relative overflow-hidden">
                                {/* Decorational gradient */}
                                <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-primary to-accent opacity-0 transition-opacity group-hover:opacity-100" />

                                <div className="flex-1">
                                    <h3 className="text-xl font-bold text-text-primary mb-3 group-hover:text-primary transition-colors">
                                        {track.title}
                                    </h3>
                                    <p className="text-text-secondary text-sm leading-relaxed mb-6 line-clamp-3">
                                        {track.description}
                                    </p>
                                </div>

                                <div className="flex items-center justify-between pt-4 border-t border-border-subtle mt-auto">
                                    <div className="flex items-center gap-2 text-sm text-text-secondary">
                                        <BookOpen size={16} />
                                        <span>{track.labs?.length || 0} Labs</span>
                                    </div>
                                    <span className="text-primary text-sm font-medium opacity-0 -translate-x-2 transition-all duration-300 group-hover:opacity-100 group-hover:translate-x-0 flex items-center gap-1">
                                        Iniciar <ArrowRight size={14} />
                                    </span>
                                </div>
                            </Card>
                        </Link>
                    ))}
                </div>
            ) : (
                <div className="text-center py-20 bg-card/50 rounded-2xl border border-dashed border-border-subtle">
                    <p className="text-text-secondary text-lg">Nenhuma trilha disponível no momento.</p>
                </div>
            )}
        </div>
    );
}
