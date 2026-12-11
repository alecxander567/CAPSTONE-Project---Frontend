import { useState, useEffect } from "react";
import { api } from "../api/axiosConfig";

export interface ProgramAttendance {
  program: string;
  present: number;
  total_students: number;
  percentage: number;
}

export function useAttendancePerProgram() {
  const [data, setData] = useState<ProgramAttendance[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    api
      .get("/attendance/per-program")
      .then((res) => setData(res.data))
      .catch((err) => setError(err.message))
      .finally(() => setLoading(false));
  }, []);

  return { data, loading, error };
}
