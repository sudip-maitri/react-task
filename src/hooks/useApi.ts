import { useState, useEffect } from 'react';

export const useApi = <T>(url: string) => {
  const [data, setData] = useState<T | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const fetchData = () => {
    setLoading(true);
    fetch(url)
      .then(res => res.json())
      .then(json => setData(json))
      .catch(err => setError(err.message))
      .finally(() => setLoading(false));
  };

  const postData = async (newItem: any) => {
    try {
      const res = await fetch(url, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(newItem),
      });
      const json = await res.json();
      setData(prev => prev ? [...prev, json] : [json]);
      return json;
    } catch (err: any) { setError(err.message); throw err; }
  };

  useEffect(() => { fetchData(); }, [url]);

  return { data, loading, error, fetchData, postData };
};