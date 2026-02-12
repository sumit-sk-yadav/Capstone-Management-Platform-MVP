import React from 'react';
import { useAuth } from '../../context/AuthContext';

const Sidebar: React.FC = () => {
    const { user } = useAuth();

    return (
        <aside style={{
            width: '260px',
            backgroundColor: 'var(--card-bg)',
            borderRight: '1px solid var(--card-border)',
            display: 'flex',
            flexDirection: 'column',
            padding: '2rem 1.5rem',
            position: 'fixed',
            top: 0,
            left: 0,
            height: '100vh',
            zIndex: 10
        }}>
            {/* Logo */}
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginBottom: '3rem' }}>
                <div style={{ width: '32px', height: '32px', backgroundColor: 'var(--primary-blue)', borderRadius: '8px', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#fff', fontWeight: 'bold' }}>C</div>
                <h1 style={{ fontSize: '1.25rem', fontWeight: 'bold', color: '#fff', margin: 0 }}>Capstone</h1>
            </div>

            {/* Main Menu */}
            <div style={{ marginBottom: '2rem' }}>
                <h3 style={{ fontSize: '0.75rem', color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '0.05em', marginBottom: '1rem' }}>Main Menu</h3>
                <nav style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                    <NavItem icon="📊" label="Dashboard" active />
                    <NavItem icon="📂" label="My Project" />
                    <NavItem icon="📁" label="Resources" />
                    <NavItem icon="👥" label="Team Chat" />
                </nav>
            </div>

            {/* Account */}
            <div style={{ marginBottom: 'auto' }}>
                <h3 style={{ fontSize: '0.75rem', color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '0.05em', marginBottom: '1rem' }}>Account</h3>
                <nav style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                    <NavItem icon="⚙️" label="Settings" />
                </nav>
            </div>

            {/* User Profile / Logout */}
            <div style={{
                marginTop: 'auto',
                paddingTop: '1rem',
                borderTop: '1px solid var(--card-border)',
                display: 'flex',
                alignItems: 'center',
                gap: '0.75rem'
            }}>
                <div style={{ width: '40px', height: '40px', borderRadius: '50%', backgroundColor: '#334155', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                    👤
                </div>
                <div style={{ flex: 1, overflow: 'hidden' }}>
                    <div style={{ fontSize: '0.9rem', color: 'var(--text-primary)', fontWeight: '500', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>{user?.username}</div>
                    <div style={{ fontSize: '0.75rem', color: 'var(--text-secondary)' }}>Student</div>
                </div>
            </div>
        </aside>
    );
};

const NavItem: React.FC<{ icon: string; label: string; active?: boolean }> = ({ icon, label, active }) => (
    <div style={{
        display: 'flex',
        alignItems: 'center',
        gap: '0.75rem',
        padding: '0.75rem 1rem',
        borderRadius: '8px',
        cursor: 'pointer',
        backgroundColor: active ? 'var(--primary-blue)' : 'transparent',
        color: active ? '#fff' : 'var(--text-secondary)',
        transition: 'all 0.2s'
    }}>
        <span>{icon}</span>
        <span style={{ fontSize: '0.9rem', fontWeight: '500' }}>{label}</span>
    </div>
);

export default Sidebar;
