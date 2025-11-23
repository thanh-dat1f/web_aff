import React from 'react';
import { render, screen, fireEvent, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { BrowserRouter } from 'react-router-dom';
import '@testing-library/jest-dom';
import LoginPage from '../../pages/LoginPage';
import { AuthProvider } from '../../context/AuthContext';

// Mock react-toastify
jest.mock('react-toastify', () => ({
    toast: {
        error: jest.fn(),
        success: jest.fn()
    }
}));

// Mock useNavigate
const mockNavigate = jest.fn();
jest.mock('react-router-dom', () => ({
    ...jest.requireActual('react-router-dom'),
    useNavigate: () => mockNavigate
}));

describe('LoginPage Component', () => {
    const renderLoginPage = () => {
        return render(
            <BrowserRouter>
                <AuthProvider>
                    <LoginPage />
                </AuthProvider>
            </BrowserRouter>
        );
    };

    beforeEach(() => {
        jest.clearAllMocks();
    });

    it('should render login form', () => {
        renderLoginPage();

        expect(screen.getByLabelText(/email/i)).toBeInTheDocument();
        expect(screen.getByLabelText(/password/i)).toBeInTheDocument();
        expect(screen.getByRole('button', { name: /login/i })).toBeInTheDocument();
    });

    it('should display validation errors for empty fields', async () => {
        renderLoginPage();

        const loginButton = screen.getByRole('button', { name: /login/i });
        fireEvent.click(loginButton);

        await waitFor(() => {
            expect(screen.getByText(/email is required/i)).toBeInTheDocument();
            expect(screen.getByText(/password is required/i)).toBeInTheDocument();
        });
    });

    it('should validate email format', async () => {
        renderLoginPage();
        const user = userEvent.setup();

        const emailInput = screen.getByLabelText(/email/i);
        await user.type(emailInput, 'invalid-email');

        const loginButton = screen.getByRole('button', { name: /login/i });
        await user.click(loginButton);

        await waitFor(() => {
            expect(screen.getByText(/valid email/i)).toBeInTheDocument();
        });
    });

    it('should handle login form submission', async () => {
        renderLoginPage();
        const user = userEvent.setup();

        const emailInput = screen.getByLabelText(/email/i);
        const passwordInput = screen.getByLabelText(/password/i);

        await user.type(emailInput, 'test@example.com');
        await user.type(passwordInput, 'Password123!');

        const loginButton = screen.getByRole('button', { name: /login/i });
        await user.click(loginButton);

        await waitFor(() => {
            expect(loginButton).toBeDisabled();
        });
    });

    it('should toggle password visibility', async () => {
        renderLoginPage();
        const user = userEvent.setup();

        const passwordInput = screen.getByLabelText(/password/i);
        expect(passwordInput).toHaveAttribute('type', 'password');

        const toggleButton = screen.getByRole('button', { name: /show password/i });
        await user.click(toggleButton);

        expect(passwordInput).toHaveAttribute('type', 'text');

        await user.click(toggleButton);
        expect(passwordInput).toHaveAttribute('type', 'password');
    });

    it('should display remember me checkbox', () => {
        renderLoginPage();

        const rememberCheckbox = screen.getByLabelText(/remember me/i);
        expect(rememberCheckbox).toBeInTheDocument();
        expect(rememberCheckbox).not.toBeChecked();
    });

    it('should render OAuth buttons', () => {
        renderLoginPage();

        expect(screen.getByText(/continue with google/i)).toBeInTheDocument();
        expect(screen.getByText(/continue with facebook/i)).toBeInTheDocument();
    });

    it('should render links to register and forgot password', () => {
        renderLoginPage();

        expect(screen.getByText(/don't have an account/i)).toBeInTheDocument();
        expect(screen.getByText(/forgot password/i)).toBeInTheDocument();
    });
});
