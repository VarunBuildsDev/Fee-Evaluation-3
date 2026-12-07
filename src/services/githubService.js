export function getDemoGitHubProfile(username = 'octocat') {
  const cleanName = username.trim() || 'octocat';
  return {
    profile: {
      login: cleanName,
      name: cleanName === 'octocat' ? 'The Octocat' : cleanName,
      avatar_url: 'https://avatars.githubusercontent.com/u/583231?v=4',
      bio: 'Sample GitHub profile shown in Demo Fallback Mode (live GitHub API unavailable or rate-limited).',
      location: 'Campus / Open Source',
      public_repos: 8,
      followers: 14500,
      following: 9,
      html_url: `https://github.com/${encodeURIComponent(cleanName)}`,
    },
    repos: [
      {
        id: 1,
        name: 'student-survival-kit',
        description: 'All-in-one React 18 & Vite campus productivity platform.',
        language: 'JavaScript',
        stargazers_count: 42,
        html_url: `https://github.com/${encodeURIComponent(cleanName)}`,
      },
      {
        id: 2,
        name: 'dsa-practice-sem3',
        description: 'Trees, graphs, sorting, and dynamic programming solutions.',
        language: 'Python',
        stargazers_count: 19,
        html_url: `https://github.com/${encodeURIComponent(cleanName)}`,
      },
      {
        id: 3,
        name: 'react-weather-dashboard',
        description: 'Fetch API weather app with async/await and error states.',
        language: 'CSS',
        stargazers_count: 11,
        html_url: `https://github.com/${encodeURIComponent(cleanName)}`,
      },
    ],
    isDemo: true,
  };
}

/**
 * Fetches a GitHub user's profile and recent public repositories via Fetch API.
 */
export async function fetchGitHubProfile(username, signal) {
  const cleanUser = String(username || '').trim();
  if (!cleanUser) {
    throw new Error('Please enter a GitHub username to search.');
  }

  const userUrl = `https://api.github.com/users/${encodeURIComponent(cleanUser)}`;
  const reposUrl = `https://api.github.com/users/${encodeURIComponent(
    cleanUser
  )}/repos?sort=updated&per_page=12`;

  const userRes = await fetch(userUrl, { signal });

  if (!userRes.ok) {
    if (userRes.status === 404) {
      throw new Error(`GitHub user "${cleanUser}" was not found. Check the username and try again.`);
    }
    if (userRes.status === 403) {
      throw new Error('GitHub API rate limit exceeded. You can retry later or load a demo profile.');
    }
    throw new Error(`GitHub API error (status ${userRes.status}).`);
  }

  const profile = await userRes.json();

  let repos = [];
  try {
    const reposRes = await fetch(reposUrl, { signal });
    if (reposRes.ok) {
      const parsedRepos = await reposRes.json();
      repos = Array.isArray(parsedRepos) ? parsedRepos : [];
    }
  } catch (err) {
    if (err.name === 'AbortError') throw err;
    repos = [];
  }

  return { profile, repos, isDemo: false };
}
