import { useState, useEffect } from "react";
import { api } from "../api/axiosConfig";

export function useStudentsPerProgram(year: string = "all") {
  const [data, setData] = useState<{ program: string; students: number }[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const params = year !== "all" ? { year } : {};
    api
      .get("/attendance/students-per-program", { params })
      .then((res) => {
        setData(res.data);
        setLoading(false);
      })
      .catch((err) => {
        setError(err.message);
        setLoading(false);
      });
  }, [year]);

  return { data, loading, error };
}
