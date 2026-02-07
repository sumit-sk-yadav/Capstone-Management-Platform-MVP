import React from 'react';
import { Link } from 'react-router-dom';

const Home: React.FC = () => {
    return (
        <div style={{ padding: '50px', textAlign: 'center' }}>
            <h1>Capstone Management Platform</h1>
            <p>Welcome to the platform.</p>
            <div style={{ marginTop: '20px', display: 'flex', flexDirection: 'column', gap: '10px', alignItems: 'center' }}>
                <Link to="/login" style={{ fontSize: '1.2em' }}>Login</Link>
                <div style={{ marginTop: '20px' }}>
                    <h3>Register as:</h3>
                    <div style={{ display: 'flex', gap: '20px', justifyContent: 'center' }}>
                        <Link to="/register/learner">Learner</Link>
                        <Link to="/register/professor">Professor</Link>
                        <Link to="/register/admin">Admin</Link>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Home;
