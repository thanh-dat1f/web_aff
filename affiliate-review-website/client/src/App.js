import React, { Suspense, lazy } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { ToastContainer } from 'react-toastify';
import { AuthProvider } from './context/AuthContext';
import ErrorBoundary from './components/common/ErrorBoundary';
import { Spinner } from './components/common/Loading';
import 'react-toastify/dist/ReactToastify.css';
import './App.css';

// Eager load critical components
import Header from './components/layout/Header';
import Footer from './components/layout/Footer';

// Lazy load pages for code splitting
const Home = lazy(() => import('./pages/Home'));
const ProductDetailPage = lazy(() => import('./pages/ProductDetailPage'));
const CategoryPage = lazy(() => import('./pages/CategoryPage'));
const SearchResultsPage = lazy(() => import('./pages/SearchResultsPage'));
const DealsPage = lazy(() => import('./pages/DealsPage'));
const LoginPage = lazy(() => import('./pages/LoginPage'));
const RegisterPage = lazy(() => import('./pages/RegisterPage'));
const ProfilePage = lazy(() => import('./pages/ProfilePage'));
const AdminLayout = lazy(() => import('./components/admin/AdminLayout'));
const AdminDashboard = lazy(() => import('./pages/admin/AdminDashboard'));

// Loading fallback component
const PageLoader = () => (
    <div style={{
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center',
        minHeight: '60vh'
    }}>
        <Spinner size="large" />
    </div>
);

function App() {
    return (
        <ErrorBoundary>
            <Router>
                <AuthProvider>
                    <div className="App">
                        <ToastContainer
                            position="top-right"
                            autoClose={3000}
                            hideProgressBar={false}
                            newestOnTop={true}
                            closeOnClick
                            pauseOnHover
                        />

                        <Suspense fallback={<PageLoader />}>
                            <Routes>
                                {/* Public Routes */}
                                <Route path="/" element={<><Header /><Home /><Footer /></>} />
                                <Route path="/products/:slug" element={<><Header /><ProductDetailPage /><Footer /></>} />
                                <Route path="/categories/:slug" element={<><Header /><CategoryPage /><Footer /></>} />
                                <Route path="/search" element={<><Header /><SearchResultsPage /><Footer /></>} />
                                <Route path="/deals" element={<><Header /><DealsPage /><Footer /></>} />

                                {/* Auth Routes */}
                                <Route path="/login" element={<LoginPage />} />
                                <Route path="/register" element={<RegisterPage />} />

                                {/* Protected Routes */}
                                <Route path="/profile" element={<><Header /><ProfilePage /><Footer /></>} />

                                {/* Admin Routes */}
                                <Route path="/admin" element={<AdminLayout />}>
                                    <Route index element={<AdminDashboard />} />
                                </Route>
                            </Routes>
                        </Suspense>
                    </div>
                </AuthProvider>
            </Router>
        </ErrorBoundary>
    );
}

export default App;
