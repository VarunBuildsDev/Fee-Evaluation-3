import { render, screen, waitFor, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { MemoryRouter } from 'react-router-dom';
import { ToastProvider } from '../context/ToastContext';
import { StudentDataProvider } from '../context/StudentDataContext';
import AssignmentTrackerPage from '../pages/AssignmentTrackerPage';
import NotesPage from '../pages/NotesPage';

function renderWithProviders(ui) {
  return render(
    <MemoryRouter future={{ v7_startTransition: true, v7_relativeSplatPath: true }}>
      <ToastProvider>
        <StudentDataProvider>{ui}</StudentDataProvider>
      </ToastProvider>
    </MemoryRouter>
  );
}

describe('Productivity CRUD: AssignmentTrackerPage & NotesPage', () => {
  beforeEach(() => {
    window.localStorage.clear();
  });

  test('AssignmentTrackerPage creates, displays overdue badge, and deletes assignment', async () => {
    const user = userEvent.setup();
    renderWithProviders(<AssignmentTrackerPage />);

    // Pre-seeded overdue item should be flagged
    expect(screen.getByText(/overdue!/i)).toBeInTheDocument();

    // Open Add Modal and create a new assignment
    await user.click(screen.getByRole('button', { name: /\+ add assignment \/ exam/i }));
    await user.type(screen.getByLabelText(/subject name/i), 'AI Fundamentals');
    await user.type(screen.getByLabelText(/assignment \/ exam title/i), 'Search Algorithms Report');
    await user.click(screen.getByRole('button', { name: /^add item$/i }));

    expect(screen.getByText('Search Algorithms Report')).toBeInTheDocument();

    // Delete newly created assignment
    const createdCard = screen.getByText('Search Algorithms Report').closest('article');
    await user.click(within(createdCard).getByRole('button', { name: /delete/i }));

    await waitFor(() => {
      expect(screen.queryByText('Search Algorithms Report')).not.toBeInTheDocument();
    });
  });

  test('NotesPage creates a note and filters with debounced search', async () => {
    const user = userEvent.setup();
    renderWithProviders(<NotesPage />);

    await user.click(screen.getByRole('button', { name: /\+ create note/i }));
    await user.type(screen.getByLabelText(/note title/i), 'Jest Testing Cheat Sheet');
    await user.type(screen.getByLabelText(/note content/i), 'Use screen.getByRole for accessible queries.');
    await user.click(screen.getByRole('button', { name: /^create note$/i }));

    expect(screen.getByText('Jest Testing Cheat Sheet')).toBeInTheDocument();

    const searchInput = screen.getByLabelText(/search personal notes/i);
    await user.type(searchInput, 'Jest Testing');

    await waitFor(() => {
      expect(screen.getByText('Jest Testing Cheat Sheet')).toBeInTheDocument();
      expect(screen.queryByText('DFS vs BFS Complexity')).not.toBeInTheDocument();
    });
  });
});
