const API_URL = process.env.NEXT_PUBLIC_API_URL || "http://127.0.0.1:8000/api";

const TOKEN_KEY = "popcorn_token";

export function getToken() {
  if (typeof window === "undefined") return null;
  return localStorage.getItem(TOKEN_KEY);
}

export function setToken(token: string) {
  if (typeof window === "undefined") return;
  localStorage.setItem(TOKEN_KEY, token);
}

export function clearToken() {
  if (typeof window === "undefined") return;
  localStorage.removeItem(TOKEN_KEY);
}

function looksPaginated(obj: any) {
  if (!obj || typeof obj !== "object") return false;
  if ("current_page" in obj || "last_page" in obj || "total" in obj) return true;
  if ("meta" in obj && obj.meta && typeof obj.meta === "object") return true;
  if ("links" in obj && obj.links) return true;
  return false;
}

export async function api<T>(path: string, options?: RequestInit): Promise<T> {


  const token = getToken();

  const headers: Record<string, string> = {
    Accept: "application/json",
    ...(options?.headers as Record<string, string>),
  };

  const isFormData =
    typeof FormData !== "undefined" && options?.body instanceof FormData;

  if (!isFormData && options?.body && !("Content-Type" in headers)) {
    headers["Content-Type"] = "application/json";
  }

  if (token) headers["Authorization"] = `Bearer ${token}`;

  const res = await fetch(`${API_URL}${path}`, {
    ...options,
    headers,
  });

  if (res.status === 401) clearToken();

  const text = await res.text().catch(() => "");

  if (!res.ok) {
    try {
      const j: any = text ? JSON.parse(text) : null;

      const message =
        (j && (j.message || j.error)) ||
        (() => {
          const errs = j?.errors;
          if (!errs || typeof errs !== "object") return null;
          const first = Object.values(errs)[0];
          if (Array.isArray(first) && first.length) return first[0];
          if (typeof first === "string") return first;
          return null;
        })();

      throw new Error(message ? String(message) : `API Error ${res.status}: ${text}`);
    } catch {
      throw new Error(`API Error ${res.status}: ${text}`);
    }
  }

  const json = text ? JSON.parse(text) : null;

  if (looksPaginated(json)) return json as T;

  if (json && typeof json === "object" && "data" in json) return (json as any).data as T;

  return json as T;
}
