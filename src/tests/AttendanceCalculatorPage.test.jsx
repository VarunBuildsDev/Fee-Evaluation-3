import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { MemoryRouter } from 'react-router-dom';
import { ToastProvider } from '../context/ToastContext';
import { StudentDataProvider } from '../context/StudentDataContext';
import AttendanceCalculatorPage from '../pages/AttendanceCalculatorPage';

function renderAttendancePage() {
  return render(
    <MemoryRouter future={{ v7_startTransition: true, v7_relativeSplatPath: true }}>
      <ToastProvider>
        <StudentDataProvider>
          <AttendanceCalculatorPage />
        </StudentDataProvider>
      </ToastProvider>
    </MemoryRouter>
  );
}

describe('AttendanceCalculatorPage', () => {
  beforeEach(() => {
    window.localStorage.clear();
  });

  test('updates attendance percentage and displays classes needed when below 75%', async () => {
    const user = userEvent.setup();
    renderAttendancePage();

    const totalInput = screen.getByLabelText(/total classes conducted/i);
    const attendedInput = screen.getByLabelText(/classes attended/i);

    await user.clear(totalInput);
    await user.type(totalInput, '40');
    await user.clear(attendedInput);
    await user.type(attendedInput, '25');

    expect(screen.getByText('62.5%')).toBeInTheDocument();
    expect(screen.getByText(/below 75%!/i)).toBeInTheDocument();
  });
});
