const BASE_URL = import.meta.env.VITE_API_URL || (import.meta.env.MODE === "development" ? "http://localhost:5000/api" : "/api");

export const TOKEN_KEY = "scheduleMate_token";

export async function apiFetch(path, { method = "GET", body, auth = true } = {}) {
  const token = localStorage.getItem(TOKEN_KEY);

  const res = await fetch(`${BASE_URL}${path}`, {
    method,
    headers: {
      "Content-Type": "application/json",
      ...(auth && token ? { Authorization: `Bearer ${token}` } : {}),
    },
    body: body ? JSON.stringify(body) : undefined,
  });

  let data = null;
  try {
    data = await res.json();
  } catch {
    // non-JSON response body
  }

  if (!res.ok) {
    if (res.status === 401 && auth) {
      localStorage.removeItem(TOKEN_KEY);
    }
    const error = new Error(data?.message || "Request failed");
    error.status = res.status;
    throw error;
  }

  return data;
}
