import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { MemoryRouter } from 'react-router-dom';
import { ThemeProvider } from '../context/ThemeContext';
import { ToastProvider } from '../context/ToastContext';
import { AuthProvider } from '../context/AuthContext';
import { StudentDataProvider } from '../context/StudentDataContext';
import DashboardPage from '../pages/DashboardPage';
import StudentProfilePage from '../pages/StudentProfilePage';

function renderAuthenticatedPage(ui) {
  window.localStorage.setItem(
    'ssk_session',
    JSON.stringify({
      id: 'stu-demo-1',
      name: 'Aarav Sharma',
      email: 'demo@college.edu',
      branch: 'B.Tech CSE (AI/ML)',
      semester: 3,
      rollNo: '24CSE-AIML-042',
      goal: 'Build React projects',
    })
  );

  return render(
    <MemoryRouter future={{ v7_startTransition: true, v7_relativeSplatPath: true }}>
      <ThemeProvider>
        <ToastProvider>
          <AuthProvider>
            <StudentDataProvider>{ui}</StudentDataProvider>
          </AuthProvider>
        </ToastProvider>
      </ThemeProvider>
    </MemoryRouter>
  );
}

describe('DashboardPage Tabs & StudentProfilePage', () => {
  beforeEach(() => {
    window.localStorage.clear();
  });

  test('DashboardPage switches tabs and saves a Quick Note', async () => {
    const user = userEvent.setup();
    renderAuthenticatedPage(<DashboardPage />);

    expect(screen.getByText(/welcome back, aarav sharma!/i)).toBeInTheDocument();
    expect(screen.getByText(/daily motivational quote/i)).toBeInTheDocument();

    // Switch to Tasks & Assignments tab
    await user.click(screen.getByRole('tab', { name: /tasks & assignments/i }));
    expect(screen.getByText(/today’s to-do tasks/i)).toBeInTheDocument();

    // Switch to Quick Notes & Progress tab and add a Quick Note
    await user.click(screen.getByRole('tab', { name: /quick notes & progress/i }));
    await user.type(screen.getByLabelText(/note title/i), 'Viva Prep Note');
    await user.type(screen.getByLabelText(/content/i), 'Explain Context API and React.memo');
    await user.click(screen.getByRole('button', { name: /save quick note/i }));

    expect(screen.getByText(/viva prep note/i)).toBeInTheDocument();
  });

  test('StudentProfilePage validates and updates student profile name', async () => {
    const user = userEvent.setup();
    renderAuthenticatedPage(<StudentProfilePage />);

    const nameInput = screen.getByLabelText(/full name/i);
    await user.clear(nameInput);
    await user.type(nameInput, 'Vanshika Verma');
    await user.click(screen.getByRole('button', { name: /save profile changes/i }));

    expect(screen.getByRole('heading', { name: 'Vanshika Verma' })).toBeInTheDocument();
  });
});
