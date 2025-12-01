import React, { useState, useMemo, useEffect } from 'react';
import { NavLink } from 'react-router-dom'; // Import NavLink
import Card from '../../components/Card';
import type { Lab } from '../../types';


export default function Labs() {
    const [labs, setLabs] = useState<Lab[]>([]);
    const [searchTerm, setSearchTerm] = useState('');
    const [technology, setTechnology] = useState('Todos');

    useEffect(() => {
        fetch('/api/v1/labs')
            .then(response => response.json())
            .then((data: Lab[]) => setLabs(data));
    }, []);

    const technologies = useMemo(() => ['Todos', ...new Set(labs.map(lab => lab.type))], [labs]);

    const filteredLabs = useMemo(() => {
        return labs.filter(lab => {
            return (
                (searchTerm === '' || lab.title.toLowerCase().includes(searchTerm.toLowerCase())) &&
                (technology === 'Todos' || lab.type === technology)
            );
        });
    }, [labs, searchTerm, technology]);

    return (
        <div>
            <h1>Catálogo de Laboratórios</h1>
            <div style={{ display: 'flex', gap: '20px', marginBottom: '20px' }}>
                <input
                    type="text"
                    placeholder="Pesquisar por título..."
                    value={searchTerm}
                    onChange={e => setSearchTerm(e.target.value)}
                />
                <select value={technology} onChange={e => setTechnology(e.target.value)}>
                    {technologies.map(tech => (
                        <option key={tech} value={tech}>{tech}</option>
                    ))}
                </select>
            </div>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(250px, 1fr))', gap: '20px' }}>
                {filteredLabs.map(lab => (
                    <NavLink to={`/labs/${lab.id}`} key={lab.id} style={{ textDecoration: 'none', color: 'inherit' }}>
                        <Card>
                            <h3>{lab.title}</h3>
                            <p><strong>Tecnologia:</strong> {lab.type}</p>
                        </Card>
                    </NavLink>
                ))}
            </div>
        </div>
    );
}
