import { apiFetch } from "./client.js";

export function getSfuSections(term, dept, number) {
  const params = new URLSearchParams({ term });
  if (dept) params.set("dept", dept);
  if (number) params.set("number", number);
  return apiFetch(`/sfu/sections?${params.toString()}`, { auth: false });
}
