import React from 'react';
import { Card } from './ui';
import type { Team, TeamMember } from '../types';

interface TeamSectionProps {
    team: Team;
}

const TeamSection: React.FC<TeamSectionProps> = ({ team }) => {
    return (
        <Card style={{ padding: '2.5rem' }}>
            <h3 className="card-title" style={{ marginBottom: '2rem' }}>
                Team Collaboration
            </h3>

            <div className="team-list">
                {team.members.map((member: TeamMember, index) => (
                    <div key={member.id} className="team-member">
                        <div className="member-info-group">
                            {/* Avatar Placeholder */}
                            <div className="member-avatar" style={{
                                backgroundImage: `url(https://ui-avatars.com/api/?name=${member.user.first_name}+${member.user.last_name}&background=random)`
                            }}></div>

                            <div>
                                <div className="member-name">
                                    {member.user.first_name} {member.user.last_name}
                                </div>
                                <div className="member-role">
                                    {index === 0 ? 'Project Lead' : 'Team Member'} {/* Mock Role */}
                                </div>
                            </div>
                        </div>

                        {/* Status Indicator */}
                        <div className={`status-dot ${index % 2 === 0 ? 'active' : ''}`}></div>
                    </div>
                ))}
            </div>

            <button className="btn-directory">
                Team Directory
            </button>
        </Card>
    );
};

export default TeamSection;
