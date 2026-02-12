import React, { useEffect, useState } from 'react';
import api from '../../api/axios';
import { Card, Button } from '../ui';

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

const NextActionCard: React.FC = () => {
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

    if (loading) return <Card>Loading next action...</Card>;

    // Smart logic to determine next action
    let nextMilestone: Milestone | null = null;
    let actionText = 'Start Now';
    let statusBadgeText = 'NOT STARTED';
    let statusBadgeColor = 'var(--text-muted)';

    if (progress && progress.milestones.length > 0) {
        // Priority 1: Find first IN_PROGRESS milestone
        nextMilestone = progress.milestones.find(m => m.status === 'IN_PROGRESS') || null;

        if (nextMilestone) {
            actionText = 'Continue Work';
            statusBadgeText = 'IN PROGRESS';
            statusBadgeColor = 'var(--primary-blue)';
        } else {
            // Priority 2: Find first NOT_STARTED milestone
            nextMilestone = progress.milestones.find(m => m.status === 'NOT_STARTED') || null;

            if (nextMilestone) {
                actionText = 'Start Now';
                statusBadgeText = 'NOT STARTED';
                statusBadgeColor = 'var(--text-muted)';
            }
        }
    }

    return (
        <Card style={{ height: '100%', display: 'flex', flexDirection: 'column', padding: '1.5rem', maxWidth: 'none' }}>
            <h3 style={{ marginBottom: '1.5rem', color: 'var(--text-primary)', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                🎯 Next Action
            </h3>

            {!progress || progress.milestones.length === 0 ? (
                <p style={{ color: 'var(--text-secondary)', fontSize: '0.875rem', lineHeight: '1.5' }}>
                    No active milestones yet. Your capstone roadmap will appear here once activated.
                </p>
            ) : nextMilestone ? (
                <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem', flex: 1 }}>
                    <div style={{ backgroundColor: 'var(--bg-color)', padding: '1rem', borderRadius: '8px', flex: 1 }}>
                        <div style={{ marginBottom: '0.75rem' }}>
                            <h4 style={{ fontSize: '1rem', color: 'var(--text-primary)', marginBottom: '0.5rem' }}>
                                {nextMilestone.title}
                            </h4>
                            <span style={{
                                fontSize: '0.7rem',
                                color: statusBadgeColor,
                                backgroundColor: `${statusBadgeColor}20`,
                                padding: '2px 8px',
                                borderRadius: '4px',
                                fontWeight: '600',
                                letterSpacing: '0.05em'
                            }}>
                                {statusBadgeText}
                            </span>
                        </div>
                        {nextMilestone.description && (
                            <p style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', lineHeight: '1.4' }}>
                                {nextMilestone.description}
                            </p>
                        )}
                    </div>
                    <Button
                        variant="primary"
                        style={{ width: '100%', fontSize: '0.875rem' }}
                    >
                        {actionText} →
                    </Button>
                </div>
            ) : (
                <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', flex: 1, gap: '0.5rem' }}>
                    <span style={{ fontSize: '2rem' }}>🎉</span>
                    <p style={{ color: 'var(--success-green)', fontSize: '0.9rem', fontWeight: '600', textAlign: 'center' }}>
                        All milestones completed!
                    </p>
                    <p style={{ color: 'var(--text-secondary)', fontSize: '0.8rem', textAlign: 'center' }}>
                        Great work on your capstone journey!
                    </p>
                </div>
            )}
        </Card>
    );
};

export default NextActionCard;
