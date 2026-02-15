
import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { Loader2, PlayCircle, Sparkles } from 'lucide-react';
import Card from '../../components/Card';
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
            <div className="flex items-center justify-center min-h-[50vh]">
                <Loader2 className="animate-spin text-primary" size={48} />
            </div>
        );
    }

    return (
        <div className="p-6 md:p-10 max-w-7xl mx-auto">
            <h1 className="text-3xl font-bold text-text-primary mb-8 tracking-tight">Dashboard</h1>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {/* Continue Watching Card */}
                <Card className="flex flex-col h-full">
                    <div className="flex items-center gap-2 mb-4">
                        <PlayCircle className="text-primary" size={24} />
                        <h3 className="text-xl font-semibold text-text-primary">Continue de Onde Parou</h3>
                    </div>

                    {inProgressLabs.length === 0 ? (
                        <div className="flex-1 flex items-center justify-center p-8 bg-black/20 rounded-lg border border-border-subtle border-dashed">
                            <p className="text-text-secondary text-sm">Nenhum laboratório em andamento.</p>
                        </div>
                    ) : (
                        <div className="flex flex-col gap-3 flex-1">
                            {inProgressLabs.map(lab => (
                                <div key={lab.id} className="flex items-center justify-between p-3 rounded-lg bg-input/50 hover:bg-input transition-colors border border-border-subtle group">
                                    <div className="flex flex-col gap-1">
                                        <span className="font-medium text-text-primary text-sm group-hover:text-primary transition-colors">{lab.title}</span>
                                        <span className="text-xs text-text-secondary">Atualizado em {lab.updated_at}</span>
                                    </div>
                                    <Link to={`/labs/${lab.id}`}>
                                        <button className="flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium text-white bg-primary hover:bg-primary-dark rounded transition-colors">
                                            Retomar
                                            <PlayCircle size={12} />
                                        </button>
                                    </Link>
                                </div>
                            ))}
                        </div>
                    )}
                </Card>

                {/* Track Progress Card */}
                <Card className="flex flex-col h-full">
                    <div className="flex items-center gap-2 mb-4">
                        <div className="text-accent">
                            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M12 20h9" /><path d="M16.5 3.5a2.121 2.121 0 0 1 3 3L7 19l-4 1 1-4L16.5 3.5z" /></svg>
                        </div>
                        <h3 className="text-xl font-semibold text-text-primary">Progresso das Trilhas</h3>
                    </div>

                    {tracksProgress.length === 0 ? (
                        <div className="flex-1 flex items-center justify-center p-8 bg-black/20 rounded-lg border border-border-subtle border-dashed">
                            <p className="text-text-secondary text-sm">Nenhuma trilha iniciada.</p>
                        </div>
                    ) : (
                        <div className="flex flex-col gap-4 flex-1">
                            {tracksProgress.map(track => (
                                <div key={track.id} className="flex flex-col gap-2">
                                    <div className="flex justify-between items-center text-sm">
                                        <span className="font-medium text-text-primary">{track.title}</span>
                                        <span className="font-mono text-xs text-accent">{track.progress}%</span>
                                    </div>
                                    <div className="h-2 w-full bg-black/30 rounded-full overflow-hidden">
                                        <div
                                            className="h-full bg-gradient-to-r from-primary to-accent transition-all duration-500 ease-out"
                                            style={{ width: `${track.progress}%` }}
                                        />
                                    </div>
                                    <div className="text-xs text-text-secondary text-right">
                                        {track.completedLabs} de {track.totalLabs} labs concluídos
                                    </div>
                                </div>
                            ))}
                        </div>
                    )}
                </Card>

                {/* New Labs Card */}
                <Card className="flex flex-col h-full">
                    <div className="flex items-center gap-2 mb-4">
                        <Sparkles className="text-yellow-400" size={24} />
                        <h3 className="text-xl font-semibold text-text-primary">Novidades</h3>
                    </div>

                    {newLabs.length === 0 ? (
                        <div className="flex-1 flex items-center justify-center p-8 bg-black/20 rounded-lg border border-border-subtle border-dashed">
                            <p className="text-text-secondary text-sm">Nenhum laboratório novo.</p>
                        </div>
                    ) : (
                        <div className="flex flex-col gap-3 flex-1">
                            {newLabs.map(lab => (
                                <div key={lab.id} className="flex items-center justify-between p-3 rounded-lg bg-input/50 border border-border-subtle hover:border-primary/30 transition-colors">
                                    <div className="flex flex-col gap-1">
                                        <span className="font-medium text-text-primary text-sm line-clamp-1" title={lab.title}>{lab.title}</span>
                                        <span className="text-xs text-text-secondary">Adicionado em {lab.created_at_formatted}</span>
                                    </div>
                                    <Link to={`/labs/${lab.id}`}>
                                        <button className="flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium text-text-primary hover:text-white bg-white/5 hover:bg-white/10 border border-white/10 rounded transition-colors">
                                            Ver
                                        </button>
                                    </Link>
                                </div>
                            ))}
                        </div>
                    )}
                </Card>
            </div>
        </div>
    );
}

