import React, { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import api from '../api/axios';
import { useNavigate } from 'react-router-dom';
import AuthLayout from '../layouts/AuthLayout';
import { Card, Input, Button } from '../components/ui';

const Login: React.FC = () => {
    const [username, setUsername] = useState('');
    const [password, setPassword] = useState('');
    const { login } = useAuth();
    const navigate = useNavigate();
    const [error, setError] = useState('');
    const [loading, setLoading] = useState(false);

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setError('');
        setLoading(true);
        try {
            await api.post('/auth/login/', { username, password });
            // Fetch user details after successful login (cookies are set)
            const userResponse = await api.get('/auth/me/');
            login(userResponse.data);
            navigate('/dashboard');
        } catch (err: any) {
            setError('Invalid credentials. Please try again.');
            console.error(err);
        } finally {
            setLoading(false);
        }
    };

    return (
        <AuthLayout>
            <div className="auth-container">
                <Card className="auth-card" style={{ textAlign: 'center' }}>
                    <h1 className="auth-title">Welcome Back</h1>
                    <p className="auth-subtitle">
                        Enter your credentials to manage your projects.
                    </p>

                    {error && <div className="error-text" style={{ marginBottom: '1.5rem' }}>{error}</div>}

                    <form onSubmit={handleSubmit} className="auth-form">
                        <Input
                            label="Username or Email"
                            name="username"
                            value={username}
                            onChange={e => setUsername(e.target.value)}
                            placeholder="e.g. student@university.edu"
                            required
                        />

                        <div style={{ position: 'relative' }}>
                            <div className="password-header">
                                <label className="label">Password</label>
                                <a href="#" className="forgot-password-link">Forgot password?</a>
                            </div>
                            <Input
                                label=""
                                type="password"
                                name="password"
                                value={password}
                                onChange={e => setPassword(e.target.value)}
                                placeholder="••••••••"
                                required
                            />
                        </div>

                        <Button type="submit" disabled={loading} className="submit-btn">
                            {loading ? 'Signing In...' : 'Sign In'}
                        </Button>
                    </form>
                </Card>
            </div>
        </AuthLayout>
    );
};

export default Login;
