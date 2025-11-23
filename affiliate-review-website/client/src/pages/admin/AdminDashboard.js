import React, { useState, useEffect } from 'react';
import { Line, Bar } from 'react-chartjs-2';
import { FaBox, FaUsers, FaStar, FaDollarSign, FaTrendingUp, FaTrendingDown } from 'react-icons/fa';
import './AdminDashboard.css';

const AdminDashboard = () => {
    const [stats, setStats] = useState({
        totalProducts: 142,
        totalUsers: 8523,
        totalReviews: 1247,
        revenue: 45230
    });

    const [topProducts, setTopProducts] = useState([
        { id: 1, name: 'MacBook Pro 14"', clicks: 2341, conversions: 45, revenue: 12500 },
        { id: 2, name: 'iPhone 15 Pro', clicks: 1923, conversions: 38, revenue: 9800 },
        { id: 3, name: 'Sony WH-1000XM5', clicks: 1542, conversions: 52, revenue: 8200 }
    ]);

    const [activities, setActivities] = useState([
        { id: 1, type: 'review', user: 'John Doe', action: 'posted a review', time: '2 hours ago' },
        { id: 2, type: 'product', user: 'Admin', action: 'added new product', time: '4 hours ago' },
        { id: 3, type: 'user', user: 'Jane Smith', action: 'registered', time: '5 hours ago' }
    ]);

    const revenueData = {
        labels: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun'],
        datasets: [
            {
                label: 'Revenue ($)',
                data: [3200, 4500, 3800, 5200, 4800, 5600],
                borderColor: 'rgb(26, 125, 255)',
                backgroundColor: 'rgba(26, 125, 255, 0.1)',
                tension: 0.4
            }
        ]
    };

    const clicksData = {
        labels: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'],
        datasets: [
            {
                label: 'Clicks',
                data: [320, 450, 380, 520, 480, 560, 610],
                backgroundColor: 'rgba(143, 52, 255, 0.8)'
            }
        ]
    };

    const StatCard = ({ icon, label, value, change, trend }) => (
        <div className="stat-card">
            <div className="stat-icon">{icon}</div>
            <div className="stat-info">
                <div className="stat-label">{label}</div>
                <div className="stat-value">{value}</div>
                {change && (
                    <div className={`stat-change ${trend}`}>
                        {trend === 'up' ? <FaTrendingUp /> : <FaTrendingDown />}
                        {change}%
                    </div>
                )}
            </div>
        </div>
    );

    return (
        <div className="admin-dashboard">
            <h2 className="page-title">Dashboard Overview</h2>

            {/* Stats Cards */}
            <div className="stats-grid">
                <StatCard
                    icon={<FaBox />}
                    label="Total Products"
                    value={stats.totalProducts}
                    change={12}
                    trend="up"
                />
                <StatCard
                    icon={<FaUsers />}
                    label="Total Users"
                    value={stats.totalUsers.toLocaleString()}
                    change={8}
                    trend="up"
                />
                <StatCard
                    icon={<FaStar />}
                    label="Total Reviews"
                    value={stats.totalReviews.toLocaleString()}
                    change={15}
                    trend="up"
                />
                <StatCard
                    icon={<FaDollarSign />}
                    label="Revenue"
                    value={`$${stats.revenue.toLocaleString()}`}
                    change={23}
                    trend="up"
                />
            </div>

            {/* Charts Row */}
            <div className="charts-row">
                <div className="chart-card">
                    <h3>Revenue Trend</h3>
                    <Line data={revenueData} options={{ responsive: true, maintainAspectRatio: false }} />
                </div>
                <div className="chart-card">
                    <h3>Clicks This Week</h3>
                    <Bar data={clicksData} options={{ responsive: true, maintainAspectRatio: false }} />
                </div>
            </div>

            {/* Tables Row */}
            <div className="tables-row">
                <div className="table-card">
                    <h3>Top Products</h3>
                    <table className="data-table">
                        <thead>
                            <tr>
                                <th>Product</th>
                                <th>Clicks</th>
                                <th>Conversions</th>
                                <th>Revenue</th>
                            </tr>
                        </thead>
                        <tbody>
                            {topProducts.map(product => (
                                <tr key={product.id}>
                                    <td>{product.name}</td>
                                    <td>{product.clicks}</td>
                                    <td>{product.conversions}</td>
                                    <td>${product.revenue.toLocaleString()}</td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>

                <div className="table-card">
                    <h3>Recent Activities</h3>
                    <div className="activities-list">
                        {activities.map(activity => (
                            <div key={activity.id} className="activity-item">
                                <div className="activity-info">
                                    <strong>{activity.user}</strong> {activity.action}
                                </div>
                                <div className="activity-time">{activity.time}</div>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </div>
    );
};

export default AdminDashboard;
