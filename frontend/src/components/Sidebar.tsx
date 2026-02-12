import React from 'react';
import { NavLink } from 'react-router-dom';

const Sidebar: React.FC = () => {
    const navItems = [
        { name: 'Home', path: '/dashboard', icon: <path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"></path> },
        { name: 'Tasks', path: '/tasks', icon: <path d="M9 11l3 3L22 4"></path> }, // Checkmark like
        { name: 'Files', path: '/files', icon: <path d="M13 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V9z"></path> },
        { name: 'Feed', path: '/feed', icon: <path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z"></path> },
    ];

    return (
        <aside className="sidebar">
            <div className="sidebar-logo">
                A
            </div>

            <nav className="sidebar-nav">
                {navItems.map((item) => (
                    <NavLink
                        key={item.name}
                        to={item.path}
                        className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`}
                    >
                        {({ isActive }) => (
                            <>
                                <svg
                                    xmlns="http://www.w3.org/2000/svg"
                                    width="24"
                                    height="24"
                                    viewBox="0 0 24 24"
                                    fill="none"
                                    stroke="currentColor"
                                    strokeWidth={isActive ? "2.5" : "2"}
                                    strokeLinecap="round"
                                    strokeLinejoin="round"
                                >
                                    {item.icon}
                                </svg>
                                <span>{item.name.toUpperCase()}</span>
                            </>
                        )}
                    </NavLink>
                ))}
            </nav>

            <div className="sidebar-footer">
                <div className="user-avatar-small"></div>
            </div>
        </aside>
    );
};

export default Sidebar;
