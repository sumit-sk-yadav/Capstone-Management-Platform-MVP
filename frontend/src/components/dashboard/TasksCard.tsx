import React, { useEffect, useState } from 'react';
import api from '../../api/axios';
import { Card } from '../ui';

interface Task {
    id: number;
    title: string;
    deadline: string;
    is_submitted: boolean;
}

const TasksCard: React.FC = () => {
    const [tasks, setTasks] = useState<Task[]>([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchTasks = async () => {
            try {
                const response = await api.get('/student/tasks/');
                setTasks(response.data);
            } catch (err) {
                console.error('Failed to fetch tasks:', err);
            } finally {
                setLoading(false);
            }
        };

        fetchTasks();
    }, []);

    const tasksToShow = tasks.slice(0, 3); // Top 3 tasks

    if (loading) return <Card>Loading tasks...</Card>;

    return (
        <Card style={{ padding: '1.5rem', height: '100%', maxWidth: 'none' }}>
            <h3 style={{ marginBottom: '1.5rem', display: 'flex', alignItems: 'center', justifyContent: 'space-between', color: 'var(--text-primary)' }}>
                <span>📅 Upcoming Deadlines</span>
                <span style={{ fontSize: '0.75rem', color: 'var(--primary-blue)', cursor: 'pointer' }}>CALENDAR</span>
            </h3>

            {tasksToShow.length === 0 ? (
                <p style={{ color: 'var(--text-secondary)', fontStyle: 'italic' }}>No upcoming deadlines.</p>
            ) : (
                <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                    {tasksToShow.map(task => {
                        const isUpcoming = !task.is_submitted;
                        const borderColor = isUpcoming ? 'var(--warning-yellow)' : 'var(--success-green)';
                        const deadlineDate = new Date(task.deadline).toLocaleDateString(undefined, {
                            month: 'short', day: 'numeric'
                        });

                        // Calculate days left
                        const today = new Date();
                        today.setHours(0, 0, 0, 0);
                        const deadline = new Date(task.deadline);
                        deadline.setHours(0, 0, 0, 0);
                        const diffTime = deadline.getTime() - today.getTime();
                        const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));

                        let statusText = 'SUBMITTED';
                        if (isUpcoming) {
                            if (diffDays < 0) {
                                statusText = `${Math.abs(diffDays)} DAYS OVERDUE`;
                            } else if (diffDays === 0) {
                                statusText = 'DUE TODAY';
                            } else {
                                statusText = `${diffDays} DAYS LEFT`;
                            }
                        }

                        const statusColor = isUpcoming
                            ? (diffDays < 0 ? 'var(--error-red)' : 'var(--warning-yellow)')
                            : 'var(--success-green)';

                        return (
                            <div key={task.id} style={{
                                display: 'flex',
                                gap: '1rem',
                                padding: '0.75rem',
                                backgroundColor: 'var(--bg-color)',
                                borderRadius: '8px',
                                borderLeft: `3px solid ${borderColor}`
                            }}>
                                <div style={{ minWidth: '50px', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', backgroundColor: 'rgba(255,255,255,0.05)', borderRadius: '6px', padding: '0.25rem' }}>
                                    <span style={{ fontSize: '0.7rem', fontWeight: 'bold', color: 'var(--error-red)' }}>DUE</span>
                                    <span style={{ fontSize: '0.9rem', fontWeight: 'bold', color: 'var(--text-primary)' }}>{deadlineDate}</span>
                                </div>
                                <div style={{ flex: 1 }}>
                                    <h4 style={{ fontSize: '0.9rem', marginBottom: '0.25rem', color: 'var(--text-primary)' }}>{task.title}</h4>
                                    <span style={{ fontSize: '0.75rem', color: statusColor }}>
                                        {statusText}
                                    </span>
                                </div>
                            </div>
                        );
                    })}
                </div>
            )}
        </Card>
    );
};

export default TasksCard;
