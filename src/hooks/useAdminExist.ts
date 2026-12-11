import { useEffect, useState } from "react";
import { api } from "../api/axiosConfig";

export const useAdminExists = () => {
  const [adminExists, setAdminExists] = useState(false);

  useEffect(() => {
    api
      .get("/auth/admin-exists")
      .then((res) => setAdminExists(res.data.exists))
      .catch((err) => {
        console.error("Admin check failed:", err);
        setAdminExists(false);
      });
  }, []);

  return adminExists;
};
