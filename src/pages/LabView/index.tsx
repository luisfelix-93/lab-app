import { useState, useEffect, useMemo } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import Editor from '@monaco-editor/react';
import useWebSocket, { ReadyState } from 'react-use-websocket';
import { Panel, PanelGroup, PanelResizeHandle } from 'react-resizable-panels';

// O nosso componente de Terminal (não muda)
import Terminal from '../../components/Terminal';
import SuccessModal from '../../components/SuccessModal';
import { api } from '../../services/api';
import type { ClientMessage, ServerMessage, Track, LabType } from '../../types';
import { useTheme } from '../../components/ThemeProvider';
import '../../App.css';

// Tipo para uma linha de log no nosso estado
interface LogEntry {
    id: number;
    text: string;
}

function LabView() {
    const { labID } = useParams<{ labID: string }>();
    const navigate = useNavigate();
    const { theme } = useTheme();

    // State
    const [labTitle, setLabTitle] = useState<string>('A carregar...');
    const [labType, setLabType] = useState<LabType>('terraform');
    const [instructions, setInstructions] = useState<string>('');
    const [code, setCode] = useState<string>('');
    const [logs, setLogs] = useState<LogEntry[]>([]);
    const [isExecuting, setIsExecuting] = useState<boolean>(false);
    const [instructionsVisible, setInstructionsVisible] = useState(true);
    const [track, setTrack] = useState<Track | undefined>(undefined);
    const [showSuccessModal, setShowSuccessModal] = useState(false);
    const [lastAction, setLastAction] = useState<'execute' | 'validate' | null>(null);

    // WebSocket
    const socketUrl = useMemo(() => {
        const wsProtocol = window.location.protocol === 'https:' ? 'wss' : 'ws';
        // Use localhost:8080 for dev if needed, or window.location.host
        // For now keeping existing logic but be aware of mock vs real backend
        return `${wsProtocol}://${window.location.host}/api/v1/labs/${labID}/execute`;
    }, [labID]);

    const { sendMessage, lastMessage, readyState } = useWebSocket(socketUrl, {
        shouldReconnect: () => true,
        // Don't connect if using mock API entirely, but here we assume hybrid
    });

    const connectionStatus = {
        [ReadyState.CONNECTING]: 'A ligar...',
        [ReadyState.OPEN]: 'Ligado',
        [ReadyState.CLOSING]: 'A desligar...',
        [ReadyState.CLOSED]: 'Desligado',
        [ReadyState.UNINSTANTIATED]: 'Não instanciado',
    }[readyState];

    // Load Data
    useEffect(() => {
        if (!labID) return;

        const loadLab = async () => {
            try {
                // Use our API service which might be mocked
                const data = await api.getLabById(labID);
                setLabTitle(data.lab.title);
                setLabType(data.lab.type);
                setInstructions(data.lab.instructions || '');
                setCode(data.workspace.user_code);
                setTrack(data.track);
            } catch (err) {
                setLabTitle('Erro ao carregar o laboratório');
                console.error(err);
            }
        };
        loadLab();
    }, [labID]);

    // Handle Messages
    useEffect(() => {
        if (lastMessage !== null) {
            try {
                const msg = JSON.parse(lastMessage.data) as ServerMessage;
                const newLogEntry = (text: string) => ({ id: Date.now() + Math.random(), text });

                if (msg.type === 'log') {
                    setLogs((prev) => [...prev, newLogEntry(msg.payload)]);
                } else if (msg.type === 'error') {
                    setLogs((prev) => [...prev, newLogEntry(`ERRO: ${msg.payload}`)]);
                    setIsExecuting(false);
                } else if (msg.type === 'complete') {
                    setLogs((prev) => [...prev, newLogEntry(`--- ${msg.payload} ---`)]);
                    setIsExecuting(false);
                    if (lastAction === 'validate') {
                        setShowSuccessModal(true); // Trigger Success Modal only on validation
                    }
                }
            } catch (error) {
                console.error("Failed to parse WebSocket message:", error);
            }
        }
    }, [lastMessage]);

    // Monitor connection state to reset execution status if connection drops
    useEffect(() => {
        if (readyState === ReadyState.CLOSED || readyState === ReadyState.CLOSING) {
            setIsExecuting(false);
            // Optionally add a log if we were executing
            if (isExecuting) {
                setLogs((prev) => [...prev, { id: Date.now(), text: 'Ligação ao servidor terminada.' }]);
            }
        }
    }, [readyState, isExecuting]);

    const handleExecute = () => {
        if (readyState === ReadyState.OPEN) {
            setLogs([]);
            setIsExecuting(true);
            setLastAction('execute');
            const message: ClientMessage = { action: 'execute', user_code: code || '' };
            sendMessage(JSON.stringify(message));

            // Mock success for demo if WS not really working for "complete"
            // setTimeout(() => setShowSuccessModal(true), 2000); 
        } else {
            setLogs((prev) => [...prev, { id: Date.now(), text: 'A aguardar ligação ao servidor...' }]);
        }
    };

    const handleValidate = () => {
        if (readyState === ReadyState.OPEN) {
            setLogs([]);
            setIsExecuting(true);
            setLastAction('validate');
            const message: ClientMessage = { action: 'validate' };
            sendMessage(JSON.stringify(message));
        } else {
            setLogs((prev) => [...prev, { id: Date.now(), text: 'A aguardar ligação ao servidor...' }]);
        }
    };

    const handleNextLab = () => {
        setShowSuccessModal(false);
        // Logic to find next lab would go here. For now, go back to track or list.
        if (track) {
            navigate(`/tracks/${track.id}`);
        } else {
            navigate('/tracks');
        }
    };

    // Dynamic Language
    const editorLanguage = useMemo(() => {
        switch (labType) {
            case 'terraform': return 'hcl';
            case 'ansible': return 'yaml';
            case 'linux': return 'shell';
            case 'docker': return 'shell';
            case 'kubernetes': return 'shell';
            default: return 'plaintext';
        }
    }, [labType]);

    return (
        <div style={{ display: 'flex', height: 'calc(100vh - 64px)', flexDirection: 'column' }}>
            <SuccessModal
                isOpen={showSuccessModal}
                onClose={() => setShowSuccessModal(false)}
                onNextLab={handleNextLab}
            />

            {/* Breadcrumbs */}
            {/* Breadcrumbs */}
            <div style={{ padding: '10px 20px', background: 'var(--color-navy)', borderBottom: '1px solid var(--border-subtle)', fontSize: '0.9rem', color: 'var(--text-secondary)' }}>
                <Link to="/tracks" style={{ color: 'inherit', textDecoration: 'none' }}>Trilhas</Link>
                {track && (
                    <>
                        {' > '}
                        <Link to={`/tracks/${track.id}`} style={{ color: 'inherit', textDecoration: 'none' }}>{track.title}</Link>
                    </>
                )}
                {' > '}
                <span style={{ color: 'var(--text-primary)' }}>{labTitle}</span>
            </div>

            {/* Controls */}
            <div style={{ padding: '10px', background: 'var(--color-navy)', borderBottom: '1px solid var(--border-subtle)' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                    <h2 style={{ margin: 0, fontSize: '1.2rem' }}>{labTitle}</h2>
                    <div>
                        <span style={{ marginRight: '20px', fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                            {connectionStatus}
                        </span>
                        <button onClick={() => setInstructionsVisible(!instructionsVisible)} className="button-secondary" style={{ marginRight: '10px' }}>
                            {instructionsVisible ? 'Ocultar Instruções' : 'Mostrar Instruções'}
                        </button>
                        <button onClick={handleExecute} disabled={isExecuting || readyState !== ReadyState.OPEN} className="button-primary" style={{ marginRight: '10px' }}>
                            {isExecuting && lastAction === 'execute' ? <span className="spinner" /> : 'Executar'}
                        </button>
                        <button onClick={handleValidate} disabled={isExecuting || readyState !== ReadyState.OPEN} className="button-primary" style={{ marginLeft: '10px' }}>
                            {isExecuting && lastAction === 'validate' ? <span className="spinner" /> : 'Validar'}
                        </button>
                    </div>
                </div>
            </div>

            {/* Main Layout */}
            <PanelGroup direction="horizontal">
                {instructionsVisible && (
                    <>
                        <Panel defaultSize={30} minSize={20}>
                            <div style={{ height: '100%', padding: '20px', background: 'var(--color-navy)', overflowY: 'auto', borderRight: '1px solid var(--border-subtle)', display: 'flex', flexDirection: 'column' }}>
                                <h3 style={{ marginTop: 0 }}>Instruções</h3>
                                <div style={{ flexGrow: 1, lineHeight: '1.6' }}>
                                    <div style={{ whiteSpace: 'pre-wrap' }}>
                                        {instructions}
                                    </div>
                                </div>
                            </div>
                        </Panel>
                        <PanelResizeHandle style={{ width: '4px', background: 'var(--border-subtle)' }} />
                    </>
                )}

                <Panel>
                    <PanelGroup direction="vertical">
                        <Panel>
                            <Editor
                                height="100%"
                                defaultLanguage={editorLanguage}
                                language={editorLanguage} // Force update when type changes
                                theme={theme === 'dark' ? 'vs-dark' : 'light'}
                                value={code}
                                onChange={(value) => setCode(value || '')}
                                options={{
                                    fontFamily: 'JetBrains Mono',
                                    fontSize: 14,
                                    minimap: { enabled: false },
                                    scrollBeyondLastLine: false,
                                }}
                            />
                        </Panel>
                        <PanelResizeHandle style={{ height: '4px', background: 'var(--border-subtle)' }} />
                        <Panel minSize={20} defaultSize={40}>
                            <div style={{ height: "100%", background: "var(--color-navy-deep)", overflow: "hidden" }}>
                                <Terminal logs={logs} />
                            </div>
                        </Panel>
                    </PanelGroup>
                </Panel>
            </PanelGroup>
        </div>
    );
}

export default LabView;
