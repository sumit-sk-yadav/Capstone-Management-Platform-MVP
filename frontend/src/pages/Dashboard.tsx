import React from 'react';
import { useAuth } from '../context/AuthContext';
import { Button } from '../components/ui';
import api from '../api/axios';
import type { Team } from '../types';
import TeamSection from '../components/TeamSection';
import TeamSubmissions from '../components/TeamSubmissions';
import Sidebar from '../components/Sidebar';
import ProjectTasks from '../components/ProjectTasks';
import LatestFeedback from '../components/LatestFeedback';
import '../styles/Dashboard.css';

const Dashboard: React.FC = () => {
    const { user } = useAuth();

    const [team, setTeam] = React.useState<Team | null>(null);

    React.useEffect(() => {
        if (user?.role === 'LEARNER') {
            api.get('/teams/my-team/')
                .then(response => {
                    setTeam(response.data);
                })
                .catch(error => {
                    if (error.response && error.response.status === 404) {
                        setTeam(null);
                    } else {
                        console.error("Failed to fetch team:", error);
                    }
                });
        }
    }, [user]);

    return (
        <div className="dashboard-container">
            <Sidebar />

            <main className="dashboard-main">
                <div className="dashboard-content">
                    <header className="dashboard-header">
                        <div className="header-title-group">
                            <h4>Executive Dashboard</h4>
                            <h1>Capstone Management</h1>
                        </div>

                        <div className="header-actions">
                            <span className="project-status">
                                Project Status: Phase 2 / Execution
                            </span>
                            <Button className="milestone-btn">
                                Submit Milestone
                            </Button>
                        </div>
                    </header>

                    <div className="dashboard-grid">
                        {/* Left Column */}
                        <div className="dashboard-column">
                            <ProjectTasks />
                            <LatestFeedback />
                        </div>

                        {/* Right Column */}
                        <div className="dashboard-column">
                            {team && <TeamSection team={team} />}
                            {team && <TeamSubmissions />}
                        </div>
                    </div>
                </div>
            </main>
        </div>
    );
};

export default Dashboard;
