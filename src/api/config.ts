// Single source of truth for the backend URL.
// Previously every file read import.meta.env.VITE_API_URL itself, and one
// fallback produced the literal string "undefined" in request URLs.
const raw = import.meta.env.VITE_API_URL as string | undefined;

if (!raw) {
  // Surfaced at runtime instead of silently requesting "undefined/...".
  console.error(
    "[api] VITE_API_URL is not set. API requests will use relative URLs.",
  );
}

export const API_BASE_URL = (raw ?? "").replace(/\/+$/, "");
