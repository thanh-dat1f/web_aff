import React, { useState } from 'react';
import { Navigate } from 'react-router-dom';
import { FaUser, FaCamera } from 'react-icons/fa';
import { useAuth } from '../context/AuthContext';
import Button from '../components/common/Button';
import ReviewCard from '../components/review/ReviewCard';
import ProductCard from '../components/product/ProductCard';
import './ProfilePage.css';

const ProfilePage = () => {
    const { user, isAuthenticated, updateUser, logout } = useAuth();
    const [activeTab, setActiveTab] = useState('reviews');
    const [isEditing, setIsEditing] = useState(false);
    const [formData, setFormData] = useState({
        name: user?.name || '',
        email: user?.email || '',
        currentPassword: '',
        newPassword: '',
        confirmPassword: ''
    });
    const [loading, setLoading] = useState(false);

    if (!isAuthenticated) {
        return <Navigate to="/login" replace />;
    }

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData(prev => ({ ...prev, [name]: value }));
    };

    const handleProfileUpdate = async (e) => {
        e.preventDefault();
        setLoading(true);
        const result = await updateUser({
            name: formData.name,
            email: formData.email
        });
        setLoading(false);

        if (result.success) {
            setIsEditing(false);
        }
    };

    const handlePasswordChange = async (e) => {
        e.preventDefault();

        if (formData.newPassword !== formData.confirmPassword) {
            alert('Passwords do not match');
            return;
        }

        setLoading(true);
        const result = await updateUser({
            currentPassword: formData.currentPassword,
            newPassword: formData.newPassword
        });
        setLoading(false);

        if (result.success) {
            setFormData(prev => ({
                ...prev,
                currentPassword: '',
                newPassword: '',
                confirmPassword: ''
            }));
        }
    };

    const handleAvatarUpload = (e) => {
        const file = e.target.files[0];
        if (file) {
            // Handle avatar upload
            console.log('Upload avatar:', file);
        }
    };

    return (
        <div className="profile-page-wrapper">
            <div className="container">
                <div className="profile-layout">
                    {/* Sidebar */}
                    <aside className="profile-sidebar">
                        <div className="profile-card">
                            <div className="profile-avatar-wrapper">
                                <img
                                    src={user?.avatar || '/images/default-avatar.png'}
                                    alt={user?.name}
                                    className="profile-avatar"
                                />
                                <label className="avatar-upload-btn">
                                    <FaCamera />
                                    <input
                                        type="file"
                                        accept="image/*"
                                        onChange={handleAvatarUpload}
                                        style={{ display: 'none' }}
                                    />
                                </label>
                            </div>
                            <h2 className="profile-name">{user?.name}</h2>
                            <p className="profile-email">{user?.email}</p>
                            <div className="profile-stats">
                                <div className="stat-item">
                                    <span className="stat-value">0</span>
                                    <span className="stat-label">Reviews</span>
                                </div>
                                <div className="stat-item">
                                    <span className="stat-value">0</span>
                                    <span className="stat-label">Bookmarks</span>
                                </div>
                            </div>
                            <Button variant="outline" fullWidth onClick={logout}>
                                Logout
                            </Button>
                        </div>
                    </aside>

                    {/* Main Content */}
                    <main className="profile-main">
                        <div className="profile-tabs">
                            <button
                                className={`tab-btn ${activeTab === 'reviews' ? 'active' : ''}`}
                                onClick={() => setActiveTab('reviews')}
                            >
                                My Reviews
                            </button>
                            <button
                                className={`tab-btn ${activeTab === 'bookmarks' ? 'active' : ''}`}
                                onClick={() => setActiveTab('bookmarks')}
                            >
                                Bookmarked Products
                            </button>
                            <button
                                className={`tab-btn ${activeTab === 'settings' ? 'active' : ''}`}
                                onClick={() => setActiveTab('settings')}
                            >
                                Settings
                            </button>
                        </div>

                        <div className="profile-content">
                            {activeTab === 'reviews' && (
                                <div className="tab-pane">
                                    <h3>My Reviews</h3>
                                    <div className="empty-state">
                                        <p>You haven't written any reviews yet.</p>
                                        <Button variant="primary">Write a Review</Button>
                                    </div>
                                </div>
                            )}

                            {activeTab === 'bookmarks' && (
                                <div className="tab-pane">
                                    <h3>Bookmarked Products</h3>
                                    <div className="empty-state">
                                        <p>You haven't bookmarked any products yet.</p>
                                    </div>
                                </div>
                            )}

                            {activeTab === 'settings' && (
                                <div className="tab-pane">
                                    <div className="settings-section">
                                        <h3>Profile Information</h3>
                                        <form onSubmit={handleProfileUpdate}>
                                            <div className="form-group">
                                                <label>Name</label>
                                                <input
                                                    type="text"
                                                    name="name"
                                                    value={formData.name}
                                                    onChange={handleChange}
                                                    disabled={!isEditing}
                                                />
                                            </div>
                                            <div className="form-group">
                                                <label>Email</label>
                                                <input
                                                    type="email"
                                                    name="email"
                                                    value={formData.email}
                                                    onChange={handleChange}
                                                    disabled={!isEditing}
                                                />
                                            </div>
                                            <div className="form-actions">
                                                {!isEditing ? (
                                                    <Button type="button" onClick={() => setIsEditing(true)}>
                                                        Edit Profile
                                                    </Button>
                                                ) : (
                                                    <>
                                                        <Button type="submit" loading={loading}>
                                                            Save Changes
                                                        </Button>
                                                        <Button
                                                            type="button"
                                                            variant="outline"
                                                            onClick={() => setIsEditing(false)}
                                                        >
                                                            Cancel
                                                        </Button>
                                                    </>
                                                )}
                                            </div>
                                        </form>
                                    </div>

                                    <div className="settings-section">
                                        <h3>Change Password</h3>
                                        <form onSubmit={handlePasswordChange}>
                                            <div className="form-group">
                                                <label>Current Password</label>
                                                <input
                                                    type="password"
                                                    name="currentPassword"
                                                    value={formData.currentPassword}
                                                    onChange={handleChange}
                                                />
                                            </div>
                                            <div className="form-group">
                                                <label>New Password</label>
                                                <input
                                                    type="password"
                                                    name="newPassword"
                                                    value={formData.newPassword}
                                                    onChange={handleChange}
                                                />
                                            </div>
                                            <div className="form-group">
                                                <label>Confirm New Password</label>
                                                <input
                                                    type="password"
                                                    name="confirmPassword"
                                                    value={formData.confirmPassword}
                                                    onChange={handleChange}
                                                />
                                            </div>
                                            <Button type="submit" loading={loading}>
                                                Update Password
                                            </Button>
                                        </form>
                                    </div>
                                </div>
                            )}
                        </div>
                    </main>
                </div>
            </div>
        </div>
    );
};

export default ProfilePage;
