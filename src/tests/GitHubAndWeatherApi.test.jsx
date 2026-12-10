import { render, screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { MemoryRouter } from 'react-router-dom';
import GitHubViewerPage from '../pages/GitHubViewerPage';
import WeatherPage from '../pages/WeatherPage';

describe('REST API Integration: GitHubViewerPage & WeatherPage', () => {
  const originalFetch = global.fetch;

  afterEach(() => {
    global.fetch = originalFetch;
    jest.restoreAllMocks();
  });

  test('GitHubViewerPage renders profile & repos on success, handles 404 error, and supports retry', async () => {
    const user = userEvent.setup();

    global.fetch = jest.fn((url) => {
      if (url.includes('/users/unknown-user-xyz')) {
        return Promise.resolve({ ok: false, status: 404, json: async () => ({}) });
      }
      if (url.includes('/repos')) {
        return Promise.resolve({
          ok: true,
          status: 200,
          json: async () => [
            {
              id: 101,
              name: 'awesome-student-repo',
              description: 'Campus project repo',
              language: 'JavaScript',
              stargazers_count: 15,
              html_url: 'https://github.com/octocat/awesome-student-repo',
            },
          ],
        });
      }
      return Promise.resolve({
        ok: true,
        status: 200,
        json: async () => ({
          login: 'octocat',
          name: 'The Octocat',
          avatar_url: 'https://avatars.githubusercontent.com/u/583231?v=4',
          bio: 'GitHub mascot',
          location: 'San Francisco',
          public_repos: 8,
          followers: 1200,
          following: 9,
          html_url: 'https://github.com/octocat',
        }),
      });
    });

    render(
      <MemoryRouter future={{ v7_startTransition: true, v7_relativeSplatPath: true }}>
        <GitHubViewerPage />
      </MemoryRouter>
    );

    expect(await screen.findByText('The Octocat')).toBeInTheDocument();
    expect(screen.getByText('awesome-student-repo')).toBeInTheDocument();
    expect(screen.getByText(/followers: 1200/i)).toBeInTheDocument();

    // Search invalid user -> 404 error + Retry/Demo buttons
    const searchInput = screen.getByLabelText(/search github username/i);
    await user.clear(searchInput);
    await user.type(searchInput, 'unknown-user-xyz');
    await user.click(screen.getByRole('button', { name: /search profile/i }));

    expect(await screen.findByRole('alert')).toHaveTextContent(/was not found/i);
    expect(screen.getAllByRole('button', { name: /retry/i }).length).toBeGreaterThan(0);

    // Load Demo Fallback button works smoothly
    await user.click(screen.getByRole('button', { name: /load demo fallback/i }));
    await waitFor(() => {
      expect(screen.getByText(/student-survival-kit/i)).toBeInTheDocument();
    });
  });

  test('WeatherPage loads demo fallback weather and switches cities', async () => {
    const user = userEvent.setup();

    render(
      <MemoryRouter future={{ v7_startTransition: true, v7_relativeSplatPath: true }}>
        <WeatherPage />
      </MemoryRouter>
    );

    expect(await screen.findByText(/delhi, in/i)).toBeInTheDocument();
    expect(screen.getByText(/demo fallback active/i)).toBeInTheDocument();

    await user.click(screen.getByRole('button', { name: 'Bengaluru' }));
    expect(await screen.findByText(/bengaluru, in/i)).toBeInTheDocument();
  });
});
