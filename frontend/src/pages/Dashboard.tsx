import React, { useEffect, useState } from 'react';
import { useAuth } from '../context/AuthContext';
import api from '../api/axios';

// New Components
import Sidebar from '../components/dashboard/Sidebar';
import ProjectOverviewCard from '../components/dashboard/ProjectOverviewCard';
import NextActionCard from '../components/dashboard/NextActionCard';
import ProgressTrackerCard from '../components/dashboard/ProgressTrackerCard';
import TasksCard from '../components/dashboard/TasksCard';
import DocumentCard from '../components/dashboard/DocumentCard';
import PlaceholderCard from '../components/dashboard/PlaceholderCard';

const Dashboard: React.FC = () => {
    const { } = useAuth();
    const [progressPercentage, setProgressPercentage] = useState(0);

    // Fetch progress for the overview bar
    useEffect(() => {
        const fetchProgress = async () => {
            try {
                const response = await api.get('/students/progress/');
                // Safely handle if response.data is null or missing
                if (response.data && typeof response.data.percentage === 'number') {
                    setProgressPercentage(response.data.percentage);
                }
            } catch (err) {
                console.error("Failed to fetch progress percentage", err);
            }
        };
        fetchProgress();
    }, []);

    return (
        <div style={{ minHeight: '100vh', backgroundColor: 'var(--bg-color)', display: 'flex' }}>

            {/* Left Panel: Sidebar */}
            <Sidebar />

            {/* Main Content Area */}
            <div style={{ flex: 1, marginLeft: '260px', padding: '2rem' }}>

                {/* Top Header (Simplistic for now, aligned with reference) */}
                <header style={{ marginBottom: '2rem', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                    {/* Search Bar Placeholder */}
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

                        {/* Column 1: Advisor Feedback & File Submissions */}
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
                                <div style={{ display: 'flex', gap: '1rem' }}>
                                    <div style={{ width: '32px', height: '32px', borderRadius: '50%', backgroundColor: '#475569', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '0.75rem', color: '#fff' }}>PC</div>
                                    <div>
                                        <div style={{ fontSize: '0.9rem', fontWeight: '600', color: 'var(--text-primary)' }}>Prof. Chen</div>
                                        <div style={{ fontSize: '0.75rem', color: 'var(--text-secondary)', marginBottom: '0.5rem' }}>Yesterday</div>
                                        <p style={{ fontSize: '0.875rem', color: 'var(--text-muted)', lineHeight: '1.4' }}>
                                            Please review the attached updated guidelines for the final submission.
                                        </p>
                                    </div>
                                </div>
                            </PlaceholderCard>

                        </div>

                        {/* Column 2: Upcoming Deadlines & File Submissions */}
                        <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
                            <TasksCard />
                            <PlaceholderCard title="📂 File Submissions">
                                <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
                                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '0.75rem', backgroundColor: 'var(--bg-color)', borderRadius: '8px' }}>
                                        <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                                            <span>📄</span>
                                            <span style={{ fontSize: '0.9rem', color: 'var(--text-primary)' }}>Literature_Review_v2.pdf</span>
                                        </div>
                                        <span style={{ fontSize: '0.75rem', color: 'var(--success-green)', fontWeight: 'bold' }}>APPROVED</span>
                                    </div>
                                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '0.75rem', backgroundColor: 'var(--bg-color)', borderRadius: '8px' }}>
                                        <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                                            <span>📄</span>
                                            <span style={{ fontSize: '0.9rem', color: 'var(--text-primary)' }}>Research_Plan.docx</span>
                                        </div>
                                        <span style={{ fontSize: '0.75rem', color: 'var(--warning-yellow)', fontWeight: 'bold' }}>REVIEWING</span>
                                    </div>
                                </div>
                            </PlaceholderCard>
                        </div>

                        {/* Column 3: Team Members */}
                        <div style={{ height: '100%' }}>
                            <PlaceholderCard title="👥 Team Members">
                                <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem', height: '100%' }}>
                                    {[
                                        { name: 'Elena Rodriguez', role: 'Frontend Lead', status: 'online' },
                                        { name: 'Marcus Thorne', role: 'Backend Dev', status: 'offline' },
                                        { name: 'Sofia Vergara', role: 'UI Designer', status: 'online' },
                                        { name: 'Alex Chen', role: 'Data Analyst', status: 'online' },
                                    ].map((member, i) => (
                                        <div key={i} style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                                            <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                                                <div style={{ width: '40px', height: '40px', borderRadius: '50%', backgroundColor: '#334155', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#fff' }}>
                                                    {member.name.charAt(0)}
                                                </div>
                                                <div>
                                                    <div style={{ fontSize: '0.9rem', color: 'var(--text-primary)', fontWeight: '500' }}>{member.name}</div>
                                                    <div style={{ fontSize: '0.75rem', color: 'var(--text-secondary)' }}>{member.role}</div>
                                                </div>
                                            </div>
                                            <div style={{ width: '8px', height: '8px', borderRadius: '50%', backgroundColor: member.status === 'online' ? 'var(--success-green)' : 'var(--text-muted)' }} />
                                        </div>
                                    ))}
                                    <div style={{ marginTop: 'auto', paddingTop: '1.5rem', textAlign: 'center' }}>
                                        <button style={{
                                            width: '100%',
                                            padding: '0.75rem',
                                            backgroundColor: 'transparent',
                                            border: '1px solid var(--card-border)',
                                            color: 'var(--text-primary)',
                                            borderRadius: '8px',
                                            fontSize: '0.8rem',
                                            cursor: 'pointer',
                                            fontWeight: '500',
                                            transition: 'var(--transition)'
                                        }}>
                                            Manage Team
                                        </button>
                                    </div>
                                </div>
                            </PlaceholderCard>
                        </div>

                    </div>
                </main>
            </div>
        </div>
    );
};

export default Dashboard;
