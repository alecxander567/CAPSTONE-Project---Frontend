import { useCallback, useEffect, useState } from "react";
import { api } from "../api/axiosConfig";

export interface EventTitle {
  id: number;
  name: string;
  is_active: boolean;
}

export const useEventTitles = () => {
  const [titles, setTitles] = useState<EventTitle[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const fetchTitles = useCallback(async () => {
    setLoading(true);
    try {
      const res = await api.get<EventTitle[]>("/event-titles/");
      setTitles(res.data);
      setError(null);
    } catch (err) {
      console.error(err);
      setError("Failed to load event titles.");
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchTitles();
  }, [fetchTitles]);

  const createTitle = async (name: string): Promise<EventTitle> => {
    const res = await api.post<EventTitle>("/event-titles/", { name });
    setTitles((prev) =>
      [...prev, res.data].sort((a, b) => a.name.localeCompare(b.name)),
    );
    return res.data;
  };

  return { titles, loading, error, createTitle, refetch: fetchTitles };
};
