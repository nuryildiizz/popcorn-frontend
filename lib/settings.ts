import { api } from "@/lib/api";

export type Settings = {
  hide_email: boolean;
  hide_role: boolean;
  toast_off: boolean;
  compact_cards: boolean;
};

export async function getSettings(): Promise<Settings> {
  const res = await api<{ settings: Settings }>("/me/settings", { method: "GET" });
  return res.settings;
}

export async function updateSettings(patch: Partial<Settings>): Promise<Settings> {
  const res = await api<{ settings: Settings }>("/me/settings", {
    method: "PUT",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(patch),
  });
  return res.settings;
}
