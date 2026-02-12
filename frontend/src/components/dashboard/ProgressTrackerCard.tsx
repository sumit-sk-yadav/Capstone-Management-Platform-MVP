import React, { useEffect, useState } from 'react';
import api from '../../api/axios';
import { Card } from '../ui';

interface Milestone {
    id: number;
    title: string;
    description: string;
    order: number;
    status: 'NOT_STARTED' | 'IN_PROGRESS' | 'COMPLETED';
}

interface ProgressResponse {
    total: number;
    completed: number;
    percentage: number;
    milestones: Milestone[];
}

const ProgressTrackerCard: React.FC = () => {
    const [progress, setProgress] = useState<ProgressResponse | null>(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchProgress = async () => {
            try {
                const response = await api.get('/students/progress/');
                setProgress(response.data);
            } catch (err) {
                console.error('Failed to fetch progress:', err);
            } finally {
                setLoading(false);
            }
        };

        fetchProgress();
    }, []);

    if (loading) {
        return <Card>Loading tracker...</Card>;
    }

    if (!progress || progress.total === 0) {
        return <Card>No milestones yet.</Card>;
    }

    // Show all milestones instead of limiting to 4
    const milestonesToShow = progress.milestones;

    // Calculate progress bar width based on milestone positions
    // The bar should extend to the center of the last completed milestone
    const lastCompletedIndex = milestonesToShow.reduce((lastIndex, milestone, index) => {
        return milestone.status === 'COMPLETED' ? index : lastIndex;
    }, -1);

    // Calculate the percentage based on milestone positions
    // Each milestone takes up (100 / total) percent of the width
    // Progress should extend to the center of the last completed milestone
    const progressBarWidth = lastCompletedIndex >= 0
        ? ((lastCompletedIndex + 0.5) / milestonesToShow.length) * 100
        : 0;

    return (
        <Card style={{
            padding: '2rem',
            maxWidth: 'none',
            boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1), 0 2px 4px -1px rgba(0, 0, 0, 0.06)',
            border: '1px solid rgba(59, 130, 246, 0.1)'
        }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2rem' }}>
                <h3 style={{ margin: 0, color: 'var(--text-primary)' }}>📊 Project Status Tracker</h3>
                <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                    <span style={{ fontSize: '0.875rem', color: 'var(--text-secondary)' }}>TOTAL PROGRESS</span>
                    <span style={{ fontSize: '1.25rem', fontWeight: 'bold', color: 'var(--primary-blue)' }}>{progress.percentage}%</span>
                    <span style={{
                        backgroundColor: 'rgba(16, 185, 129, 0.1)',
                        color: 'var(--success-green)',
                        padding: '2px 8px',
                        borderRadius: '4px',
                        fontSize: '0.75rem',
                        fontWeight: '600'
                    }}>ON TRACK</span>
                </div>
            </div>

            <div style={{ overflowX: 'auto', overflowY: 'visible', paddingBottom: '1rem' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', position: 'relative', minWidth: milestonesToShow.length > 4 ? '800px' : 'auto' }}>
                    {/* Progress Bar Config */}
                    <div style={{
                        position: 'absolute',
                        top: '24px',
                        left: '0',
                        right: '0',
                        height: '4px',
                        backgroundColor: 'var(--card-border)',
                        zIndex: 0
                    }} />

                    {/* Dynamic Progress Bar */}
                    <div style={{
                        position: 'absolute',
                        top: '24px',
                        left: '0',
                        width: `${progressBarWidth}%`,
                        height: '4px',
                        backgroundColor: 'var(--primary-blue)',
                        zIndex: 0,
                        transition: 'width 0.5s ease-in-out'
                    }} />

                    {milestonesToShow.map((milestone, index) => {
                        const isCompleted = milestone.status === 'COMPLETED';
                        const isInProgress = milestone.status === 'IN_PROGRESS';

                        let bg = 'var(--card-bg)';
                        let border = 'var(--card-border)';
                        let iconColor = 'var(--text-muted)';

                        if (isCompleted) {
                            bg = 'var(--success-green)';
                            border = 'var(--success-green)';
                            iconColor = '#fff';
                        } else if (isInProgress) {
                            bg = 'var(--primary-blue)';
                            border = 'var(--primary-blue)';
                            iconColor = '#fff';
                        }

                        return (
                            <div key={milestone.id} style={{ position: 'relative', zIndex: 1, textAlign: 'center', flex: 1 }}>
                                <div style={{
                                    width: '48px',
                                    height: '48px',
                                    borderRadius: '50%',
                                    backgroundColor: bg,
                                    border: `2px solid ${border}`,
                                    display: 'flex',
                                    alignItems: 'center',
                                    justifyContent: 'center',
                                    margin: '0 auto 1rem',
                                    color: iconColor,
                                    fontWeight: 'bold',
                                    fontSize: '1.2rem',
                                    boxShadow: isInProgress ? '0 0 0 4px rgba(59, 130, 246, 0.2)' : 'none'
                                }}>
                                    {isCompleted ? '✓' : (index + 1)}
                                </div>
                                <h4 style={{ fontSize: '0.9rem', marginBottom: '0.25rem', color: isCompleted || isInProgress ? 'var(--text-primary)' : 'var(--text-muted)' }}>
                                    {milestone.title}
                                </h4>
                                <span style={{
                                    fontSize: '0.75rem',
                                    color: isCompleted ? 'var(--success-green)' : isInProgress ? 'var(--primary-blue)' : 'var(--text-muted)',
                                    fontWeight: '500'
                                }}>
                                    {milestone.status.replace('_', ' ')}
                                </span>
                            </div>
                        );
                    })}
                </div>
            </div>
        </Card>
    );
};

export default ProgressTrackerCard;
