import React, { useState } from 'react';
import { Navigate, Outlet, Link, useLocation } from 'react-router-dom';
import { FaHome, FaBox, FaStar, FaChartBar, FaCog, FaBars, FaTimes, FaSignOutAlt } from 'react-icons/fa';
import { useAuth } from '../../context/AuthContext';
import './AdminLayout.css';

const AdminLayout = () => {
    const { user, isAuthenticated, logout } = useAuth();
    const [sidebarOpen, setSidebarOpen] = useState(true);
    const location = useLocation();

    if (!isAuthenticated || user?.role !== 'admin') {
        return <Navigate to="/login" replace />;
    }

    const menuItems = [
        { path: '/admin', icon: <FaHome />, label: 'Dashboard', exact: true },
        { path: '/admin/products', icon: <FaBox />, label: 'Products' },
        { path: '/admin/reviews', icon: <FaStar />, label: 'Reviews' },
        { path: '/admin/analytics', icon: <FaChartBar />, label: 'Analytics' },
        { path: '/admin/settings', icon: <FaCog />, label: 'Settings' }
    ];

    const isActive = (path, exact) => {
        if (exact) {
            return location.pathname === path;
        }
        return location.pathname.startsWith(path);
    };

    return (
        <div className="admin-layout">
            <aside className={`admin-sidebar ${sidebarOpen ? 'open' : 'closed'}`}>
                <div className="sidebar-header">
                    <h2>Admin Panel</h2>
                    <button className="sidebar-toggle desktop" onClick={() => setSidebarOpen(!sidebarOpen)}>
                        <FaBars />
                    </button>
                </div>

                <nav className="sidebar-nav">
                    {menuItems.map((item) => (
                        <Link
                            key={item.path}
                            to={item.path}
                            className={`nav-item ${isActive(item.path, item.exact) ? 'active' : ''}`}
                        >
                            {item.icon}
                            <span>{item.label}</span>
                        </Link>
                    ))}
                </nav>

                <button className="logout-btn" onClick={logout}>
                    <FaSignOutAlt />
                    <span>Logout</span>
                </button>
            </aside>

            <div className="admin-main">
                <header className="admin-header">
                    <button className="sidebar-toggle mobile" onClick={() => setSidebarOpen(!sidebarOpen)}>
                        {sidebarOpen ? <FaTimes /> : <FaBars />}
                    </button>
                    <h1>Welcome, {user?.name}</h1>
                </header>

                <main className="admin-content">
                    <Outlet />
                </main>
            </div>

            {sidebarOpen && (
                <div className="sidebar-overlay" onClick={() => setSidebarOpen(false)} />
            )}
        </div>
    );
};

export default AdminLayout;
