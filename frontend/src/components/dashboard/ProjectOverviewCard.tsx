import React from 'react';
import { Card, Button } from '../ui';

interface ProjectOverviewProps {
    progressPercentage: number;
}

const ProjectOverviewCard: React.FC<ProjectOverviewProps> = ({ progressPercentage }) => {
    return (
        <Card style={{
            height: '100%',
            display: 'flex',
            flexDirection: 'column',
            padding: '1.5rem',
            background: 'linear-gradient(135deg, var(--card-bg), #1e1b4b)',
            maxWidth: 'none',
            gap: '1rem'
        }}>
            <h3 style={{ margin: 0, color: 'var(--text-primary)', fontSize: '1rem' }}>
                📊 Project Overview
            </h3>

            <div style={{ flex: 1, display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                {/* Capstone Phase */}
                <div>
                    <div style={{ fontSize: '0.7rem', color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '0.05em', marginBottom: '0.25rem' }}>
                        Capstone Phase
                    </div>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                        <strong style={{ color: 'var(--info-blue)', fontSize: '0.9rem' }}>Active Research</strong>
                        <span style={{
                            backgroundColor: 'rgba(16, 185, 129, 0.1)',
                            color: 'var(--success-green)',
                            padding: '2px 6px',
                            borderRadius: '4px',
                            fontSize: '0.65rem',
                            fontWeight: '600',
                            letterSpacing: '0.05em'
                        }}>ON TRACK</span>
                    </div>
                </div>

                {/* Progress Percentage - Made visually stronger */}
                <div style={{
                    backgroundColor: 'rgba(59, 130, 246, 0.1)',
                    padding: '1rem',
                    borderRadius: '8px',
                    textAlign: 'center'
                }}>
                    <div style={{ fontSize: '0.7rem', color: 'var(--text-secondary)', textTransform: 'uppercase', letterSpacing: '0.05em', marginBottom: '0.25rem' }}>
                        Total Progress
                    </div>
                    <div style={{ fontSize: '2rem', fontWeight: 'bold', color: 'var(--primary-blue)', lineHeight: '1' }}>
                        {progressPercentage}%
                    </div>
                </div>
            </div>

            {/* Submit Button */}
            <Button variant="primary" style={{ width: '100%', fontSize: '0.875rem', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '0.5rem' }}>
                <span>📄</span> Submit Document
            </Button>
        </Card>
    );
};

export default ProjectOverviewCard;
