import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { MemoryRouter, Routes, Route } from 'react-router-dom';
import { ThemeProvider } from '../context/ThemeContext';
import { ToastProvider } from '../context/ToastContext';
import { AuthProvider } from '../context/AuthContext';
import { StudentDataProvider } from '../context/StudentDataContext';
import ProtectedRoute from '../components/ProtectedRoute';
import LoginPage from '../pages/LoginPage';

function renderWithRouter(initialEntries = ['/app/dashboard']) {
  return render(
    <MemoryRouter initialEntries={initialEntries} future={{ v7_startTransition: true, v7_relativeSplatPath: true }}>
      <ThemeProvider>
        <ToastProvider>
          <AuthProvider>
            <StudentDataProvider>
              <Routes>
                <Route path="/login" element={<LoginPage />} />
                <Route
                  path="/app/dashboard"
                  element={
                    <ProtectedRoute>
                      <div>Protected Dashboard Content</div>
                    </ProtectedRoute>
                  }
                />
              </Routes>
            </StudentDataProvider>
          </AuthProvider>
        </ToastProvider>
      </ThemeProvider>
    </MemoryRouter>
  );
}

describe('Authentication & Protected Routes', () => {
  beforeEach(() => {
    window.localStorage.clear();
    window.sessionStorage.clear();
  });

  test('redirects unauthenticated user from protected route to login page', () => {
    renderWithRouter(['/app/dashboard']);
    expect(screen.getByRole('heading', { name: /student login/i })).toBeInTheDocument();
  });

  test('validates login form and logs in using demo student account', async () => {
    const user = userEvent.setup();
    renderWithRouter(['/login']);

    await user.click(screen.getByRole('button', { name: /login to dashboard/i }));
    expect(screen.getByText(/email address is required/i)).toBeInTheDocument();

    await user.click(screen.getByRole('button', { name: /use demo account/i }));
    await user.click(screen.getByRole('button', { name: /login to dashboard/i }));

    expect(screen.getByText(/protected dashboard content/i)).toBeInTheDocument();
  });
});
