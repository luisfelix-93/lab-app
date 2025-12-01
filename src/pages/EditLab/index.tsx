import { useState, useEffect } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import Editor from '@monaco-editor/react';
import { api } from '../../services/api';
import type { Track, LabType } from '../../types';
import { useTheme } from '../../components/ThemeProvider';
import styles from './style.module.css';

export default function EditLab() {
    const { id } = useParams<{ id: string }>();
    const navigate = useNavigate();
    const { theme } = useTheme();

    const [title, setTitle] = useState('');
    const [type, setType] = useState<LabType>('terraform');
    const [instructions, setInstructions] = useState('');
    const [initialCode, setInitialCode] = useState('');
    const [tracks, setTracks] = useState<Track[]>([]);
    const [selectedTrackId, setSelectedTrackId] = useState('');
    const [labOrder, setLabOrder] = useState(1);
    const [loading, setLoading] = useState(true);
    const [isSubmitting, setIsSubmitting] = useState(false);

    useEffect(() => {
        const loadData = async () => {
            try {
                const [tracksData, labData] = await Promise.all([
                    api.getTracks(),
                    api.getLabById(id!)
                ]);
                setTracks(tracksData);

                if (labData && labData.lab) {
                    const lab = labData.lab;
                    setTitle(lab.title);
                    setType(lab.type);
                    setInstructions(lab.instructions);
                    setInitialCode(lab.initial_code);
                    setSelectedTrackId(lab.track_id || '');
                    setLabOrder(lab.lab_order || 1);
                } else {
                    navigate('/dashboard');
                }
            } catch (error) {
                console.error("Failed to load lab data", error);
                navigate('/dashboard');
            } finally {
                setLoading(false);
            }
        };

        if (id) {
            loadData();
        }
    }, [id, navigate]);

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        if (!title || !id) return;

        setIsSubmitting(true);
        try {
            await api.updateLab(id, {
                title,
                type,
                instructions,
                initial_code: initialCode,
                track_id: selectedTrackId || undefined,
                lab_order: labOrder
            });
            // Navigate back to the track edit page if part of a track, or dashboard
            if (selectedTrackId) {
                navigate(`/admin/tracks/${selectedTrackId}/edit`);
            } else {
                navigate('/dashboard');
            }
        } catch (error) {
            console.error("Failed to update lab", error);
        } finally {
            setIsSubmitting(false);
        }
    };

    const getEditorLanguage = (type: LabType) => {
        switch (type) {
            case 'terraform': return 'hcl';
            case 'ansible': return 'yaml';
            case 'linux': return 'shell';
            case 'docker': return 'dockerfile';
            case 'kubernetes': return 'shell';
            default: return 'plaintext';
        }
    };

    if (loading) {
        return <div className={styles.container}>Carregando...</div>;
    }

    return (
        <div className={styles.container}>
            <header className={styles.header}>
                <h1>Editar Laboratório</h1>
            </header>

            <form onSubmit={handleSubmit} className={styles.form}>
                <div className={styles.formGroup}>
                    <label>Título</label>
                    <input
                        type="text"
                        value={title}
                        onChange={e => setTitle(e.target.value)}
                        placeholder="Ex: Provisionando EC2 com Terraform"
                        required
                        disabled={isSubmitting}
                    />
                </div>

                <div className={styles.row}>
                    <div className={styles.formGroup}>
                        <label>Tipo</label>
                        <select
                            value={type}
                            onChange={e => setType(e.target.value as LabType)}
                            disabled={isSubmitting}
                        >
                            <option value="terraform">Terraform</option>
                            <option value="ansible">Ansible</option>
                            <option value="linux">Linux (Shell)</option>
                            <option value="docker">Docker</option>
                            <option value="kubernetes">Kubernetes</option>
                        </select>
                    </div>

                    <div className={styles.formGroup}>
                        <label>Trilha (Opcional)</label>
                        <select
                            value={selectedTrackId}
                            onChange={e => setSelectedTrackId(e.target.value)}
                            disabled={isSubmitting}
                        >
                            <option value="">Nenhuma</option>
                            {tracks.map(t => (
                                <option key={t.id} value={t.id}>{t.title}</option>
                            ))}
                        </select>
                    </div>

                    <div className={styles.formGroup}>
                        <label>Ordem</label>
                        <input
                            type="number"
                            value={labOrder}
                            onChange={e => setLabOrder(Number(e.target.value))}
                            min={1}
                            disabled={isSubmitting}
                        />
                    </div>
                </div>

                <div className={styles.formGroup}>
                    <label>Instruções (Markdown)</label>
                    <textarea
                        value={instructions}
                        onChange={e => setInstructions(e.target.value)}
                        rows={5}
                        placeholder="Use markdown para descrever os passos do laboratório..."
                        required
                        disabled={isSubmitting}
                    />
                </div>

                <div className={styles.formGroup}>
                    <label>Código Inicial</label>
                    <div className={styles.editorContainer}>
                        <Editor
                            height="100%"
                            defaultLanguage={getEditorLanguage(type)}
                            language={getEditorLanguage(type)}
                            theme={theme === 'dark' ? 'vs-dark' : 'light'}
                            value={initialCode}
                            onChange={(value) => setInitialCode(value || '')}
                            options={{
                                fontFamily: 'JetBrains Mono',
                                fontSize: 14,
                                minimap: { enabled: false },
                                scrollBeyondLastLine: false,
                                lineNumbers: 'on',
                                roundedSelection: false,
                                scrollBeyondLastColumn: 0,
                            }}
                        />
                    </div>
                </div>

                <div className={styles.actions}>
                    <button
                        type="button"
                        className="button-secondary"
                        onClick={() => navigate(-1)}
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
        </div>
    );
}
