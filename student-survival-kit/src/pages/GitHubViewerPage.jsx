import { useState, useEffect, useRef, useCallback } from 'react';
import { fetchGitHubProfile, getDemoGitHubProfile } from '../services/githubService';
import Button from '../components/Button';
import LoadingSpinner from '../components/LoadingSpinner';
import SearchBar from '../components/SearchBar';

const QUICK_USERNAMES = ['octocat', 'vercel', 'facebook', 'gaearon'];

export default function GitHubViewerPage() {
  const [usernameInput, setUsernameInput] = useState('octocat');
  const [searchedUser, setSearchedUser] = useState('octocat');
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [visibleRepos, setVisibleRepos] = useState(4);
  const [reloadTick, setReloadTick] = useState(0);
  const loadMoreRef = useRef(null);

  useEffect(() => {
    if (!searchedUser) {
      setResult(null);
      setError('');
      setLoading(false);
      return;
    }

    const controller = new AbortController();
    let mounted = true;

    async function loadProfile() {
      setLoading(true);
      setError('');
      setVisibleRepos(4);
      try {
        const data = await fetchGitHubProfile(searchedUser, controller.signal);
        if (mounted) {
          setResult(data);
        }
      } catch (err) {
        if (mounted && err.name !== 'AbortError') {
          setResult(null);
          setError(err.message || 'Unable to fetch GitHub profile.');
        }
      } finally {
        if (mounted) {
          setLoading(false);
        }
      }
    }

    loadProfile();
    return () => {
      mounted = false;
      controller.abort();
    };
  }, [searchedUser, reloadTick]);

  // Progressive repository reveal (infinite-scroll trigger when sentinel enters view)
  useEffect(() => {
    const target = loadMoreRef.current;
    if (!target || !result?.repos || visibleRepos >= result.repos.length) return;
    if (typeof IntersectionObserver === 'undefined') return;

    const observer = new IntersectionObserver((entries) => {
      if (entries[0]?.isIntersecting) {
        setVisibleRepos((prev) => Math.min(prev + 4, result.repos.length));
      }
    });

    observer.observe(target);
    return () => observer.disconnect();
  }, [result, visibleRepos]);

  const handleSubmit = (e) => {
    e.preventDefault();
    const trimmed = usernameInput.trim();
    if (!trimmed) {
      setSearchedUser('');
      return;
    }
    setSearchedUser(trimmed);
  };

  const handleRetry = useCallback(() => {
    setReloadTick((prev) => prev + 1);
  }, []);

  const handleLoadDemo = () => {
    setError('');
    setResult(getDemoGitHubProfile(usernameInput || 'octocat'));
  };

  return (
    <div className="stack-md">
      <div className="page-header">
        <div>
          <h1 className="page-title">GitHub Profile Viewer</h1>
          <p className="page-subtitle">
            Search GitHub developer profiles using the REST Fetch API, <code>async/await</code>, loading/error states, and retry.
          </p>
        </div>
      </div>

      <form onSubmit={handleSubmit} className="toolbar">
        <SearchBar
          value={usernameInput}
          onChange={(val) => {
            setUsernameInput(val);
            if (!val.trim()) setSearchedUser('');
          }}
          placeholder="Enter a GitHub username (e.g. octocat, vercel)..."
          ariaLabel="Search GitHub username"
        />
        <Button type="submit">Search Profile</Button>
        {searchedUser && (
          <Button type="button" variant="secondary" onClick={handleRetry}>
            Retry
          </Button>
        )}
      </form>

      <div className="row-wrap">
        {QUICK_USERNAMES.map((name) => (
          <Button
            key={name}
            size="sm"
            variant={searchedUser.toLowerCase() === name ? 'primary' : 'secondary'}
            onClick={() => {
              setUsernameInput(name);
              setSearchedUser(name);
            }}
          >
            @{name}
          </Button>
        ))}
      </div>

      {!searchedUser && !loading && !result && (
        <div className="empty-state">
          Enter a GitHub username above to view avatar, bio, followers, and public repositories.
        </div>
      )}

      {loading && <LoadingSpinner text={`Fetching GitHub profile for @${searchedUser}...`} />}

      {!loading && error && (
        <div className="alert alert-danger row-between" style={{ flexWrap: 'wrap' }} role="alert">
          <span>{error}</span>
          <div className="row-wrap">
            <Button size="sm" variant="secondary" onClick={handleRetry}>
              Retry
            </Button>
            <Button size="sm" variant="outline" onClick={handleLoadDemo}>
              Load Demo Fallback
            </Button>
          </div>
        </div>
      )}

      {!loading && !error && result?.profile && (
        <div className="stack-md">
          {result.isDemo && (
            <div className="alert alert-info">
              Showing sample GitHub demo profile because live GitHub API was skipped or unavailable.
            </div>
          )}

          <section className="card github-profile-card">
            <img
              src={result.profile.avatar_url}
              alt={`${result.profile.login} avatar`}
              className="github-avatar"
            />
            <div style={{ flex: 1 }}>
              <div className="row-between" style={{ flexWrap: 'wrap' }}>
                <div>
                  <h2 style={{ fontSize: '1.4rem' }}>{result.profile.name || result.profile.login}</h2>
                  <p style={{ color: 'var(--color-text-muted)', fontSize: '0.92rem' }}>
                    @{result.profile.login} {result.profile.location ? `• ${result.profile.location}` : ''}
                  </p>
                </div>
                <a href={result.profile.html_url} target="_blank" rel="noreferrer">
                  <Button size="sm" variant="outline">Open on GitHub ↗</Button>
                </a>
              </div>

              {result.profile.bio && (
                <p style={{ marginTop: '0.65rem', color: 'var(--color-text-secondary)' }}>
                  {result.profile.bio}
                </p>
              )}

              <div className="row-wrap" style={{ marginTop: '0.9rem' }}>
                <span className="badge badge-primary">
                  Repositories: {result.profile.public_repos}
                </span>
                <span className="badge badge-info">
                  Followers: {result.profile.followers}
                </span>
                <span className="badge badge-neutral">
                  Following: {result.profile.following}
                </span>
              </div>
            </div>
          </section>

          <section className="stack-sm">
            <h3 style={{ fontSize: '1.15rem' }}>
              Recent Public Repositories ({result.repos.length})
            </h3>

            {result.repos.length === 0 ? (
              <div className="empty-state">No public repositories found for this user.</div>
            ) : (
              <>
                <div className="grid-2">
                  {result.repos.slice(0, visibleRepos).map((repo) => (
                    <article key={repo.id} className="card card-hover stack-sm">
                      <div className="row-between">
                        <strong style={{ fontSize: '1rem' }}>{repo.name}</strong>
                        <span className="badge badge-warning">★ {repo.stargazers_count}</span>
                      </div>
                      <p style={{ fontSize: '0.86rem', color: 'var(--color-text-secondary)' }}>
                        {repo.description || 'No description provided.'}
                      </p>
                      <div className="row-between" style={{ marginTop: 'auto' }}>
                        <span className="badge badge-neutral">{repo.language || 'Code'}</span>
                        <a href={repo.html_url} target="_blank" rel="noreferrer">
                          <Button size="sm" variant="ghost">View Repo ↗</Button>
                        </a>
                      </div>
                    </article>
                  ))}
                </div>

                {visibleRepos < result.repos.length && (
                  <div ref={loadMoreRef} style={{ textAlign: 'center', paddingTop: '0.5rem' }}>
                    <Button
                      size="sm"
                      variant="secondary"
                      onClick={() => setVisibleRepos((prev) => prev + 4)}
                    >
                      Load More Repositories
                    </Button>
                  </div>
                )}
              </>
            )}
          </section>
        </div>
      )}
    </div>
  );
}
