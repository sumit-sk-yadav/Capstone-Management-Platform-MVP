import React from 'react';
import { Card } from './ui';

const ProjectTasks: React.FC = () => {
    // Mock Data based on reference image
    const tasks = [
        { id: 1, title: 'Finalize methodology framework', due: 'Due in 2 days', tag: 'High Priority', completed: true },
        { id: 2, title: 'Draft executive summary (V1)', due: 'Due Oct 24', tag: 'Middle Management Review', completed: false },
        { id: 3, title: 'Data visualization cleanup', due: 'Due Oct 28', tag: 'Asset refinement', completed: false },
    ];

    return (
        <Card style={{ padding: '0', overflow: 'hidden' }}>
            <div className="card-header">
                <h3 className="card-title">Project Tasks</h3>
                <button className="btn-text">View Roadmap</button>
            </div>

            <div style={{ padding: '0 2.5rem' }}>
                {tasks.map((task) => (
                    <div key={task.id} className="task-item">
                        {/* Radio/Checkbox Mock */}
                        <div className={`task-checkbox ${task.completed ? 'completed' : ''}`}></div>

                        <div className="task-content">
                            <h4 className="task-title">
                                {task.title}
                            </h4>
                            <div className="task-meta">
                                <span className={task.completed ? 'task-date highlight' : ''}>{task.due}</span>
                                <span style={{ margin: '0 0.5rem' }}>•</span>
                                {task.tag}
                            </div>
                        </div>

                        <div style={{ color: '#cbd5e1', cursor: 'pointer', fontSize: '1.5rem', lineHeight: 0.5 }}>...</div>
                    </div>
                ))}
            </div>
        </Card>
    );
};

export default ProjectTasks;
