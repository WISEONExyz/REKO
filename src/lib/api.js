export const API_BASE =
  import.meta.env.VITE_API_URL || "http://localhost:8787/api";

export async function api(path, options = {}) {
  const token = localStorage.getItem("reko-session-token");
  const response = await fetch(`${API_BASE}${path}`, {
    ...options,
    headers: {
      "content-type": "application/json",
      ...(token ? { authorization: `Bearer ${token}` } : {}),
      ...(options.headers || {}),
    },
  });
  const body = await response.json().catch(() => ({}));
  if (!response.ok) throw new Error(body.error || "API request failed");
  return body;
}
