import React from 'react';
import { Card } from '../ui';

interface PlaceholderProps {
    title: string;
    children: React.ReactNode;
}

const PlaceholderCard: React.FC<PlaceholderProps> = ({ title, children }) => {
    return (
        <Card style={{ padding: '1.5rem', height: '100%', display: 'flex', flexDirection: 'column', maxWidth: 'none' }}>
            <h3 style={{ marginBottom: '1.5rem', display: 'flex', justifyContent: 'space-between', alignItems: 'center', color: 'var(--text-primary)', flexShrink: 0 }}>
                {title}
                <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>MOCK</span>
            </h3>
            <div style={{ flex: 1, minHeight: 0 }}>
                {children}
            </div>
        </Card>
    );
};

export default PlaceholderCard;
