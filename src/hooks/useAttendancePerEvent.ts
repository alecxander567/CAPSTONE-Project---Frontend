import { useState, useEffect } from "react";
import { api } from "../api/axiosConfig";

export function useAttendancePerEvent(year: string = "all") {
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const params = year !== "all" ? { year } : {};
    api
      .get("/attendance/per-event", { params })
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
