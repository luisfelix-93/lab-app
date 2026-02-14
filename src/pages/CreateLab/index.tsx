import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import Editor from '@monaco-editor/react';
import { api } from '../../services/api';
import type { Track, LabType } from '../../types';
import { useTheme } from '../../components/ThemeProvider';
import styles from './style.module.css';

export default function CreateLab() {
    const navigate = useNavigate();
    const { theme } = useTheme();
    
    const [title, setTitle] = useState('');
    const [type, setType] = useState<LabType>('terraform');
    const [instructions, setInstructions] = useState('');
    const [initialCode, setInitialCode] = useState('');
    const [tracks, setTracks] = useState<Track[]>([]);
    const [selectedTrackId, setSelectedTrackId] = useState('');
    const [labOrder, setLabOrder] = useState(1);
    const [isSubmitting, setIsSubmitting] = useState(false);

    useEffect(() => {
        api.getTracks().then(setTracks);
    }, []);

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        if (!title) return;

        setIsSubmitting(true);
        try {
            await api.createLab({
                title,
                type,
                instructions,
                initial_code: initialCode,
                track_id: selectedTrackId || undefined,
                lab_order: labOrder
            });
            navigate('/dashboard');
        } catch (error) {
            console.error("Failed to create lab", error);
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
            case 'github-actions': return 'yaml';
            default: return 'plaintext';
        }
    };

    return (
        <div className={styles.container}>
            <header className={styles.header}>
                <h1>Criar Novo Laboratório</h1>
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
                            <option value="github-actions">Github Actions</option>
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
                        onClick={() => navigate('/dashboard')}
                        disabled={isSubmitting}
                    >
                        Cancelar
                    </button>
                    <button 
                        type="submit" 
                        className="button-primary"
                        disabled={isSubmitting}
                    >
                        {isSubmitting ? 'Criando...' : 'Criar Lab'}
                    </button>
                </div>
            </form>
        </div>
    );
}
