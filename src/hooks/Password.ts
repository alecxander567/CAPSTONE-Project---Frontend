import { useState } from "react";
import { isAxiosError } from "axios";
import { api } from "../api/axiosConfig";

export const usePassword = () => {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const forgotPassword = async (email: string) => {
    setLoading(true);
    setError(null);

    try {
      const cleanedEmail = email.trim().toLowerCase();

      const res = await api.post("/auth/forgot-password", {
        email: cleanedEmail,
      });

      // Backend now emails the reset link directly and returns only a
      // generic confirmation message — no token in the response anymore.
      return res.data; // { message: "..." }
    } catch (err: unknown) {
      let message = "Something went wrong. Please try again.";

      if (isAxiosError(err)) {
        message = err.response?.data?.detail ?? message;
      } else if (err instanceof Error) {
        message = err.message;
      }

      setError(message);
      throw err;
    } finally {
      setLoading(false);
    }
  };

  const resetPassword = async (token: string, newPassword: string) => {
    setLoading(true);
    setError(null);

    try {
      const response = await api.post("/auth/reset-password", {
        token: token,
        new_password: newPassword,
      });

      return response.data;
    } catch (err: unknown) {
      let message = "Reset failed. Please try again.";

      if (isAxiosError(err)) {
        message = err.response?.data?.detail ?? message;
      } else if (err instanceof Error) {
        message = err.message;
      }

      setError(message);
      throw err;
    } finally {
      setLoading(false);
    }
  };

  return {
    forgotPassword,
    resetPassword,
    loading,
    error,
  };
};
