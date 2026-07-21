import { apiFetch } from "./client.js";

export function register(username, email, password) {
  return apiFetch("/auth/register", {
    method: "POST",
    body: { username, email, password },
    auth: false,
  });
}

export function login(email, password) {
  return apiFetch("/auth/login", {
    method: "POST",
    body: { email, password },
    auth: false,
  });
}

export function getMe() {
  return apiFetch("/auth/me");
}

export function updateMe(patch) {
  return apiFetch("/auth/me", { method: "PUT", body: patch });
}

export function getUser(id) {
  return apiFetch(`/auth/users/${id}`);
}
