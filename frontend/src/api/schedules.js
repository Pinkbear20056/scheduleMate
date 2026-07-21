import { apiFetch } from "./client.js";

export function getUserSemesters(userId) {
  return apiFetch(`/schedules/user/${userId}/semesters`);
}

export function getScheduleByUserId(userId, semester) {
  const query = semester ? `?semester=${encodeURIComponent(semester)}` : "";
  return apiFetch(`/schedules/user/${userId}${query}`);
}

export function createSchedule(semester, courses = [], customs = []) {
  return apiFetch("/schedules/", { method: "POST", body: { semester, courses, customs } });
}

export function updateSchedule(scheduleId, courses, customs) {
  return apiFetch(`/schedules/${scheduleId}`, { method: "PUT", body: { courses, customs } });
}

export function deleteSchedule(scheduleId) {
  return apiFetch(`/schedules/${scheduleId}`, { method: "DELETE" });
}
