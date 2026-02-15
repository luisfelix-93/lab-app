import React from 'react';

interface CardProps {
    children: React.ReactNode;
    className?: string;
}

export default function Card({ children, className = '' }: CardProps) {
    return (
        <div className={`bg-card rounded-lg p-5 transition-all duration-300 hover:-translate-y-1 hover:shadow-lg border border-border-subtle ${className}`}>
            {children}
        </div>
    );
}
