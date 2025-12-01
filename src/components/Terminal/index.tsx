import React, { useEffect, useRef } from 'react';

// --- 1. Definição dos Tipos ---
// Corresponde ao tipo 'LogEntry' que definimos no LabView
interface LogEntry {
  id: number;
  text: string;
}

// Define os tipos das props que o componente Terminal recebe
interface TerminalProps {
  logs: LogEntry[];
}

// --- 2. O Componente ---
// Usamos React.FC (Functional Component) com os nossos tipos de props
const Terminal: React.FC<TerminalProps> = ({ logs }) => {
  const endOfLogsRef = useRef<HTMLDivElement>(null); // Tipamos o ref

  // Efeito para rolar para o fim sempre que 'logs' mudar
  useEffect(() => {
    endOfLogsRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [logs]);

  // Regex para limpar os códigos de cor ANSI
  const ansiRegex = /[\u001b\u009b][[()#;?]*.?[0-9]{1,4}(?:;[0-9]{0,4})*.?[0-9A-Za-z]/g;

  return (
    <div style={{ padding: '10px', color: '#ccc', fontFamily: 'monospace' }}>
      {logs.map((log) => (
        // Usamos o 'log.id' como chave
        <div key={log.id}>
          {(log.text ?? '').replace(ansiRegex, '')}
        </div>

      ))}

      {/* Elemento âncora invisível para o auto-scroll */}
      <div ref={endOfLogsRef} />
    </div>
  );
}

export default Terminal;