import React from 'react';
import { Card } from './ui';

const LatestFeedback: React.FC = () => {
    return (
        <Card style={{ padding: '2.5rem' }}>
            <div className="feedback-header">
                <h3 className="card-title">Latest Feedback</h3>
                <span style={{ fontSize: '0.875rem', color: 'var(--text-muted)' }}>Updated 4h ago</span>
            </div>

            <div className="mentor-block">
                <div className="mentor-avatar">
                    🎓
                </div>
                <div className="mentor-info">
                    <h4>Dr. Helena Vance <span className="mentor-role">Senior Mentor</span></h4>
                    <p className="feedback-context">Review on Submission: Strategic Analysis PDF</p>
                </div>
            </div>

            <div className="feedback-content">
                <p className="feedback-text">
                    "Your structural approach to the competitive landscape is excellent. For the next iteration, please ensure the fiscal projections align with the new market entry constraints discussed in the seminar."
                </p>
            </div>

            <a href="#" className="reply-link">
                Reply to Mentor <span>→</span>
            </a>
        </Card>
    );
};

export default LatestFeedback;
