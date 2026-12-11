import { useState, useEffect } from "react";
import { isAxiosError } from "axios";
import { api } from "../api/axiosConfig";

export interface Student {
  id: number;
  first_name: string;
  last_name: string;
  student_id_no: string;
  year_level?: number | string;
}

export interface ProgramData {
  id?: number;
  code: string;
  name: string;
  students?: number;
  studentList?: Student[];
}

const getErrorMessage = (err: unknown, fallback: string): string => {
  if (isAxiosError(err) && err.response?.data?.detail) {
    return String(err.response.data.detail);
  }
  return fallback;
};

export const usePrograms = () => {
  const [programs, setPrograms] = useState<ProgramData[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchPrograms = async () => {
      setLoading(true);
      try {
        const { data } = await api.get<ProgramData[]>("/programs/counts", {
          withCredentials: true,
        });

        const programsWithStudents = await Promise.all(
          data.map(async (prog) => {
            try {
              const { data: students } = await api.get<Student[]>(
                `/programs/${prog.code}/students`,
                { withCredentials: true },
              );
              return { ...prog, studentList: students };
            } catch {
              return { ...prog, studentList: [] };
            }
          }),
        );

        setPrograms(programsWithStudents);
        setError(null);
      } catch (err: unknown) {
        console.error("Failed to fetch program data:", err);
        setError("Something went wrong");
      } finally {
        setLoading(false);
      }
    };

    fetchPrograms();
  }, []);

  return { programs, loading, error };
};

export const useAddProgram = () => {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const addProgram = async (code: string, name: string) => {
    setLoading(true);
    setError(null);

    try {
      const { data } = await api.post<ProgramData>(
        "/programs/",
        { code, name },
        { withCredentials: true },
      );
      return data;
    } catch (err) {
      const message = getErrorMessage(err, "Something went wrong");
      setError(message);
      throw err;
    } finally {
      setLoading(false);
    }
  };

  return { addProgram, loading, error };
};

export const useEditProgram = () => {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const editProgram = async (id: number, code: string, name: string) => {
    setLoading(true);
    setError(null);

    try {
      const { data } = await api.put<ProgramData>(
        `/programs/${id}`,
        { code, name },
        { withCredentials: true },
      );
      return data;
    } catch (err) {
      const message = getErrorMessage(err, "Something went wrong");
      setError(message);
      throw err;
    } finally {
      setLoading(false);
    }
  };

  return { editProgram, loading, error };
};

export const useDeleteProgram = () => {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const deleteProgram = async (id: number) => {
    setLoading(true);
    setError(null);

    try {
      await api.delete(`/programs/${id}`, {
        withCredentials: true,
      });
    } catch (err) {
      const message = getErrorMessage(err, "Something went wrong");
      setError(message);
      throw err;
    } finally {
      setLoading(false);
    }
  };

  return { deleteProgram, loading, error };
};
