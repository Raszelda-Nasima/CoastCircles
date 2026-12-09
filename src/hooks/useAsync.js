import { useCallback, useEffect, useState } from 'react';

// Runs an async loader and exposes the loading, data, error and retry states (spec 17.21).
// Results are keyed by attempt, so "loading" is derived rather than set inside the effect.
export default function useAsync(loader, deps = []) {
  const [attempt, setAttempt] = useState(0);
  const [result, setResult] = useState(null);

  useEffect(() => {
    let active = true;
    loader()
      .then((data) => active && setResult({ key: attempt, status: 'success', data, error: null }))
      .catch((error) => active && setResult({ key: attempt, status: 'error', data: null, error }));
    return () => {
      active = false;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [attempt, ...deps]);

  const retry = useCallback(() => setAttempt((count) => count + 1), []);
  const current = result && result.key === attempt ? result : null;
  const status = current ? current.status : 'loading';

  return {
    status,
    data: current?.data ?? null,
    error: current?.error ?? null,
    retry,
    loading: status === 'loading',
  };
}
