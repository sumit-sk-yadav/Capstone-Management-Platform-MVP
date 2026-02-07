import React from 'react';
import { useAuth } from '../context/AuthContext';
import { useNavigate } from 'react-router-dom';

const Dashboard: React.FC = () => {
    const { user, logout } = useAuth();
    const navigate = useNavigate();

    const handleLogout = () => {
        logout();
        navigate('/');
    };

    if (!user) {
        return <p>Loading...</p>;
    }

    return (
        <div style={{ padding: '20px' }}>
            <h1>Dashboard</h1>
            <p>Welcome, <strong>{user.username}</strong>!</p>
            <p>Role: <strong>{user.role}</strong></p>

            <div style={{ marginTop: '20px', border: '1px solid #ccc', padding: '10px' }}>
                <h3>My Details</h3>
                {/* Add more details here later */}
                <p>This is the {user.role.toLowerCase()} dashboard.</p>
            </div>

            <button onClick={handleLogout} style={{ marginTop: '20px' }}>Logout</button>
        </div>
    );
};

export default Dashboard;
