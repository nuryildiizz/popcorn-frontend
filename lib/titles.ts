import { api } from "./api";

export async function getFavorites() {
  return api<any[]>("/me/favorites");
}
export async function getWatchlist() {
  return api<any[]>("/me/watchlist");
}
export async function getWatched() {
  return api<any[]>("/me/watched");
}

export async function addFavorite(titleId: number) {
  return api(`/me/favorites/${titleId}`, { method: "POST" });
}
export async function addWatchlist(titleId: number) {
  return api(`/me/watchlist/${titleId}`, { method: "POST" });
}
export async function addWatched(titleId: number) {
  return api(`/me/watched/${titleId}`, { method: "POST" });
}
export async function removeFavorite(titleId: number) {
  return api(`/me/favorites/${titleId}`, { method: "DELETE" });
}

export async function removeWatchlist(titleId: number) {
  return api(`/me/watchlist/${titleId}`, { method: "DELETE" });
}

export async function removeWatched(titleId: number) {
  return api(`/me/watched/${titleId}`, { method: "DELETE" });
}