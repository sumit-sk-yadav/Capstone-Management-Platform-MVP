import React, { useEffect, useState } from 'react';
import { useAuth } from '../context/AuthContext';
import api from '../api/axios';
import type { Team } from '../types';

// Components from Redesign
import Sidebar from '../components/dashboard/Sidebar';
import ProjectOverviewCard from '../components/dashboard/ProjectOverviewCard';
import NextActionCard from '../components/dashboard/NextActionCard';
import ProgressTrackerCard from '../components/dashboard/ProgressTrackerCard';
import TasksCard from '../components/dashboard/TasksCard';
import DocumentCard from '../components/dashboard/DocumentCard';
import PlaceholderCard from '../components/dashboard/PlaceholderCard';

// Components from Feature Branch
import TeamSection from '../components/TeamSection';
import TeamSubmissions from '../components/TeamSubmissions';

import '../styles/Dashboard.css';

const Dashboard: React.FC = () => {
    const { user } = useAuth();
    const [progressPercentage, setProgressPercentage] = useState(0);
    const [team, setTeam] = useState<Team | null>(null);

    // Fetch progress and team data
    useEffect(() => {
        const fetchDashboardData = async () => {
            try {
                // Fetch Progress
                const progressRes = await api.get('/students/progress/');
                if (progressRes.data && typeof progressRes.data.percentage === 'number') {
                    setProgressPercentage(progressRes.data.percentage);
                }

                // Fetch Team (if learner)
                if (user?.role === 'LEARNER') {
                    const teamRes = await api.get('/teams/my-team/');
                    setTeam(teamRes.data);
                }
            } catch (err: any) {
                if (err.response && err.response.status === 404) {
                    setTeam(null);
                } else {
                    console.error("Dashboard data fetch error:", err);
                }
            }
        };
        fetchDashboardData();
    }, [user]);

    return (
        <div className="dashboard-container" style={{ minHeight: '100vh', backgroundColor: 'var(--bg-color)', display: 'flex' }}>

            {/* Left Panel: Sidebar */}
            <Sidebar />

            {/* Main Content Area */}
            <div style={{ flex: 1, marginLeft: '260px', padding: '2rem' }}>

                {/* Top Header */}
                <header style={{ marginBottom: '2rem', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                    <div style={{ flex: 1, maxWidth: '400px', position: 'relative' }}>
                        <span style={{ position: 'absolute', left: '1rem', top: '50%', transform: 'translateY(-50%)', color: 'var(--text-muted)' }}>🔍</span>
                        <input
                            type="text"
                            placeholder="Search project..."
                            style={{
                                width: '100%',
                                padding: '0.75rem 1rem 0.75rem 2.5rem',
                                backgroundColor: 'var(--card-bg)',
                                border: '1px solid var(--card-border)',
                                borderRadius: '8px',
                                color: 'var(--text-primary)',
                                outline: 'none'
                            }}
                        />
                    </div>

                    <div style={{ display: 'flex', alignItems: 'center', gap: '1.5rem' }}>
                        <button style={{ background: 'var(--card-bg)', border: '1px solid var(--card-border)', width: '40px', height: '40px', borderRadius: '8px', cursor: 'pointer', color: 'var(--text-secondary)' }}>🔔</button>
                    </div>
                </header>

                <main style={{ maxWidth: '1600px', margin: '0 auto' }}>

                    {/* Executive Header Row: 3-Column Grid */}
                    <div style={{
                        display: 'grid',
                        gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
                        gap: '1.5rem',
                        marginBottom: '2rem'
                    }}>
                        <ProjectOverviewCard progressPercentage={progressPercentage} />
                        <NextActionCard />
                        <DocumentCard />
                    </div>

                    {/* Full-Width Project Status Tracker */}
                    <div style={{ marginBottom: '2rem' }}>
                        <ProgressTrackerCard />
                    </div>

                    {/* Bottom Row: 3-Column Grid */}
                    <div style={{
                        display: 'grid',
                        gridTemplateColumns: 'repeat(3, 1fr)',
                        gap: '1.5rem',
                        gridAutoRows: 'minmax(100px, auto)'
                    }}>

                        {/* Column 1: Advisor Feedback */}
                        <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
                            <PlaceholderCard title="💬 Advisor Feedback">
                                <div style={{ display: 'flex', gap: '1rem', marginBottom: '1.5rem' }}>
                                    <div style={{ width: '32px', height: '32px', borderRadius: '50%', backgroundColor: '#475569', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '0.75rem', color: '#fff' }}>DM</div>
                                    <div>
                                        <div style={{ fontSize: '0.9rem', fontWeight: '600', color: 'var(--text-primary)' }}>Dr. Miller</div>
                                        <div style={{ fontSize: '0.75rem', color: 'var(--text-secondary)', marginBottom: '0.5rem' }}>2h ago</div>
                                        <p style={{ fontSize: '0.875rem', color: 'var(--text-muted)', lineHeight: '1.4' }}>
                                            The methodology section looks solid, but I suggest expanding on the data privacy measures.
                                        </p>
                                    </div>
                                </div>
                            </PlaceholderCard>
                        </div>

                        {/* Column 2: Tasks & Submissions */}
                        <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
                            <TasksCard />
                            {team ? <TeamSubmissions /> : (
                                <PlaceholderCard title="📂 File Submissions">
                                    <p style={{ color: 'var(--text-secondary)', fontStyle: 'italic' }}>Join a team to see submissions.</p>
                                </PlaceholderCard>
                            )}
                        </div>

                        {/* Column 3: Team Members */}
                        <div style={{ height: '100%' }}>
                            {team ? (
                                <TeamSection team={team} />
                            ) : (
                                <PlaceholderCard title="👥 Team Members">
                                    <p style={{ color: 'var(--text-secondary)', fontStyle: 'italic' }}>No team assigned yet.</p>
                                </PlaceholderCard>
                            )}
                        </div>

                    </div>
                </main>
            </div>
        </div>
    );
};

export default Dashboard;
