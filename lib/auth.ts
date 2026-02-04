import type { User } from "@/types/user";
import { api, clearToken, setToken } from "./api";

const USER_KEY = "popcorn_user";

export function getUser(): User | null {
  if (typeof window === "undefined") return null;

  const raw = localStorage.getItem("popcorn_user");
  if (!raw || raw === "undefined" || raw === "null") return null;

  try {
    return JSON.parse(raw) as User;
  } catch {
    localStorage.removeItem("popcorn_user");
    return null;
  }
}


export function setUser(user: User) {
  if (typeof window === "undefined") return;
  localStorage.setItem(USER_KEY, JSON.stringify(user));
}

export async function login(payload: { email: string; password: string }) {
  const data = await api<{ token: string; user: User }>("/auth/login", {
    method: "POST",
    body: JSON.stringify(payload),
  });

  // 🔐 Kaydet
  setToken(data.token);
  localStorage.setItem("popcorn_user", JSON.stringify(data.user));

  return data.user;
}


export async function register(payload: {
  name: string;
  email: string;
  password: string;
  password_confirmation: string;
}) {
  const data = await api<{ token: string; user: User }>("/auth/register", {
    method: "POST",
    body: JSON.stringify(payload),
  });

  setToken(data.token);
  localStorage.setItem("popcorn_user", JSON.stringify(data.user));

  return data.user;
}


export async function me() {
  const user = await api<User>("/me", { method: "GET" });
  setUser(user);
  return user;
}

export function logout() {
  clearToken();
  if (typeof window !== "undefined") localStorage.removeItem(USER_KEY);
}
