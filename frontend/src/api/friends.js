import { apiFetch } from "./client.js";

export function searchFriend(email) {
  return apiFetch(`/friends/search?email=${encodeURIComponent(email)}`);
}

export function requestFriend(recipientId) {
  return apiFetch("/friends/request", { method: "POST", body: { recipientId } });
}

export function acceptFriend(friendRequestId) {
  return apiFetch(`/friends/${friendRequestId}/accept`, { method: "PUT" });
}

export function getFriends() {
  return apiFetch("/friends/");
}

export function getFriendRequests() {
  return apiFetch("/friends/requestList");
}
