import { useState, useEffect, useCallback } from 'react';

/**
 * Custom hook for async API fetching with loading, error, and retry support.
 */
export function useFetch(asyncFn, deps = []) {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [reloadCount, setReloadCount] = useState(0);

  const retry = useCallback(() => {
    setReloadCount((prev) => prev + 1);
  }, []);

  useEffect(() => {
    const controller = new AbortController();
    let isMounted = true;

    async function runFetch() {
      setLoading(true);
      setError('');
      try {
        const result = await asyncFn(controller.signal);
        if (isMounted) {
          setData(result);
        }
      } catch (err) {
        if (isMounted && err.name !== 'AbortError') {
          setError(err.message || 'Failed to fetch data.');
        }
      } finally {
        if (isMounted) {
          setLoading(false);
        }
      }
    }

    runFetch();

    return () => {
      isMounted = false;
      controller.abort();
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [...deps, reloadCount]);

  return { data, loading, error, retry };
}
