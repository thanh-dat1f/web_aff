import React, { createContext, useState, useContext, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { toast } from 'react-toastify';
import api from '../services/api';

const AuthContext = createContext();

export const useAuth = () => {
    const context = useContext(AuthContext);
    if (!context) {
        throw new Error('useAuth must be used within an AuthProvider');
    }
    return context;
};

export const AuthProvider = ({ children }) => {
    const [user, setUser] = useState(null);
    const [loading, setLoading] = useState(true);
    const navigate = useNavigate();

    useEffect(() => {
        // Check if user is logged in on mount
        const token = localStorage.getItem('token');
        const savedUser = localStorage.getItem('user');

        if (token && savedUser) {
            setUser(JSON.parse(savedUser));
            api.defaults.headers.common['Authorization'] = `Bearer ${token}`;
        }
        setLoading(false);
    }, []);

    const login = async (email, password, remember = false) => {
        try {
            const response = await api.post('/auth/login', { email, password });
            const { token, data } = response.data;

            localStorage.setItem('token', token);
            localStorage.setItem('user', JSON.stringify(data));

            if (!remember) {
                // Set session expiry
                sessionStorage.setItem('sessionActive', 'true');
            }

            setUser(data);
            api.defaults.headers.common['Authorization'] = `Bearer ${token}`;

            toast.success('Login successful!');
            return { success: true };
        } catch (error) {
            const message = error.response?.data?.error || 'Login failed';
            toast.error(message);
            return { success: false, error: message };
        }
    };

    const register = async (userData) => {
        try {
            const response = await api.post('/auth/register', userData);
            const { token, data } = response.data;

            localStorage.setItem('token', token);
            localStorage.setItem('user', JSON.stringify(data));

            setUser(data);
            api.defaults.headers.common['Authorization'] = `Bearer ${token}`;

            toast.success('Registration successful!');
            return { success: true };
        } catch (error) {
            const message = error.response?.data?.error || 'Registration failed';
            toast.error(message);
            return { success: false, error: message };
        }
    };

    const logout = () => {
        localStorage.removeItem('token');
        localStorage.removeItem('user');
        sessionStorage.removeItem('sessionActive');
        delete api.defaults.headers.common['Authorization'];
        setUser(null);
        toast.info('Logged out successfully');
        navigate('/');
    };

    const updateUser = async (userData) => {
        try {
            const response = await api.put('/auth/updateprofile', userData);
            const { data } = response.data;

            localStorage.setItem('user', JSON.stringify(data));
            setUser(data);

            toast.success('Profile updated successfully!');
            return { success: true };
        } catch (error) {
            const message = error.response?.data?.error || 'Update failed';
            toast.error(message);
            return { success: false, error: message };
        }
    };

    const value = {
        user,
        loading,
        login,
        register,
        logout,
        updateUser,
        isAuthenticated: !!user
    };

    return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};
