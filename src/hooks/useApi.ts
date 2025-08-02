import { useState, useEffect } from 'react';
import axios, { AxiosRequestConfig } from 'axios';

export function useApi<T>(endpoint: string, config?: AxiosRequestConfig) {
  const [data, setData] = useState<T | null>(null);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchData = async () => {
      try {
        setLoading(true);
        const response = await axios.get<T>(endpoint, config);
        setData(response.data);
      } catch (err) {
        setError('An error occurred while fetching data');
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, [endpoint, config]);

  return { data, loading, error };
}