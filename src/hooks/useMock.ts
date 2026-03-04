import { useState, useEffect } from 'react';

export function useMock<T>(data: T, delay = 350) {
  const [result, setResult] = useState<T | null>(null);
  const [loading, setLoading] = useState(true);
  useEffect(() => {
    const t = setTimeout(() => { setResult(data); setLoading(false); }, delay);
    return () => clearTimeout(t);
  }, []);
  return { data: result, loading };
}
