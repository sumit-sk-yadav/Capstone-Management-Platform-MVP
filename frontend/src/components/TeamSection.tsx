import React from 'react';
import { Card } from './ui';
import type { Team, TeamMember } from '../types';

interface TeamSectionProps {
    team: Team;
}

const TeamSection: React.FC<TeamSectionProps> = ({ team }) => {
    return (
        <Card>
            <h3 style={{ marginBottom: '1rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                👥 My Team: {team.name}
            </h3>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '1rem' }}>
                {team.members.map((member: TeamMember) => (
                    <div
                        key={member.id}
                        style={{
                            padding: '0.75rem',
                            backgroundColor: 'var(--bg-secondary)',
                            borderRadius: '8px',
                            border: '1px solid var(--border-color)'
                        }}
                    >
                        <div style={{ fontWeight: '600', marginBottom: '0.25rem' }}>
                            {member.user.first_name || member.user.last_name
                                ? `${member.user.first_name} ${member.user.last_name}`.trim()
                                : member.user.username}
                        </div>
                        <div style={{ fontSize: '0.875rem', color: 'var(--text-secondary)' }}>
                            @{member.user.username}
                        </div>
                        <div style={{ fontSize: '0.75rem', color: 'var(--text-secondary)', marginTop: '0.5rem' }}>
                            {member.user.email}
                        </div>
                    </div>
                ))}
            </div>
        </Card>
    );
};

export default TeamSection;
