"use client";

import { useRouter } from "next/navigation";
import { useEffect, useMemo, useState } from "react";
import { useAuth } from "@/hooks/useAuth";
import { Button } from "@/components/ui/Button";
import { logout } from "@/lib/auth";
import {
  getFavorites,
  getWatched,
  getWatchlist,
  removeFavorite,
  removeWatchlist,
  removeWatched,
} from "@/lib/titles";
import type { Title } from "@/types/title";
import { SettingsPanel } from "@/components/ui/SettingsPanel";
import { getSettings, type Settings } from "@/lib/settings";

type TabKey = "liked" | "watched" | "later" | "settings";

const TABS: { key: TabKey; label: string }[] = [
  { key: "liked", label: "Favori Filmler" },
  { key: "watched", label: "İzlenenler" },
  { key: "later", label: "İzleme Listem" },
  { key: "settings", label: "Ayarlar" },
];

function initials(name?: string) {
  if (!name) return "P";
  const parts = name.trim().split(/\s+/);
  const a = parts[0]?.[0] ?? "P";
  const b = parts[1]?.[0] ?? "";
  return (a + b).toUpperCase();
}

function normalizeTitles(input: any): Title[] {
  if (!input) return [];
  if (Array.isArray(input)) return input.map((x) => (x?.title ? x.title : x)).filter(Boolean);

  // laravel paginate: { data: [...] }
  if (typeof input === "object" && Array.isArray(input.data))
    return input.data.map((x: any) => (x?.title ? x.title : x)).filter(Boolean);

  // bazen: { data: { data: [...] } }
  if (typeof input === "object" && input.data && Array.isArray((input.data as any).data))
    return (input.data as any).data.map((x: any) => (x?.title ? x.title : x)).filter(Boolean);

  return [];
}

function posterOf(item: any) {
  return item?.poster_url || item?.posterUrl || "/images/placeholder-poster.jpg";
}

function titleName(x: any): string {
  return x?.name ?? x?.title ?? x?.original_title ?? x?.originalTitle ?? "Başlıksız";
}

// ✅ [object Object] fix
function genreText(genres: any): string {
  if (!genres || !Array.isArray(genres) || genres.length === 0) return "";
  const g = genres[0];
  if (typeof g === "string") return g;
  return g?.name ?? g?.title ?? g?.label ?? "";
}

export default function ProfilPage() {
  const router = useRouter();
  const { user, ready } = useAuth();

  const [tab, setTab] = useState<TabKey>("liked");
  const [copied, setCopied] = useState(false);
  const [loggingOut, setLoggingOut] = useState(false);

  const [loadingLists, setLoadingLists] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const [loadingSettings, setLoadingSettings] = useState(false);
  const [settings, setSettings] = useState<Settings>({
    hide_email: false,
    hide_role: false,
    toast_off: false,
    compact_cards: false,
  });

  const [data, setData] = useState<Record<TabKey, Title[]>>({
    liked: [],
    watched: [],
    later: [],
    settings: [],
  });

  const profileSlug = useMemo(() => {
    const base = (user?.name || "kullanici")
      .toLowerCase()
      .replace(/ğ/g, "g")
      .replace(/ü/g, "u")
      .replace(/ş/g, "s")
      .replace(/ı/g, "i")
      .replace(/ö/g, "o")
      .replace(/ç/g, "c")
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/(^-|-$)/g, "");
    return base || "kullanici";
  }, [user?.name]);

  const shareUrl =
    typeof window !== "undefined"
      ? `${window.location.origin}/profil/${profileSlug}`
      : `/profil/${profileSlug}`;

  useEffect(() => {
    if (!user) return;

    let alive = true;
    setError(null);
    setLoadingLists(true);

    Promise.all([getFavorites(), getWatched(), getWatchlist()])
      .then(([likedRaw, watchedRaw, laterRaw]) => {
        if (!alive) return;

        const liked = normalizeTitles(likedRaw);
        const watched = normalizeTitles(watchedRaw);
        const later = normalizeTitles(laterRaw);

        setData((prev) => ({
          ...prev,
          liked,
          watched,
          later,
        }));
      })
      .catch((e) => {
        setError(e?.message ?? "Liste çekme hatası");
      })
      .finally(() => setLoadingLists(false));

    return () => {
      alive = false;
    };
  }, [user]);

  useEffect(() => {
    if (!user) return;

    let alive = true;
    setLoadingSettings(true);

    getSettings()
      .then((s) => {
        if (!alive) return;
        setSettings(s);
        if (typeof window !== "undefined") {
          localStorage.setItem("popcorn_toast_off_cache", s.toast_off ? "1" : "0");
        }
      })
      .finally(() => setLoadingSettings(false));

    return () => {
      alive = false;
    };
  }, [user]);

  if (!ready) return null;

  if (!user) {
    return (
      <main className="min-h-screen bg-coal flex items-center justify-center px-4">
        <div className="text-paper/90 rounded-2xl border border-white/10 bg-white/5 backdrop-blur-xl p-6">
          Giriş yapman gerekiyor.
        </div>
      </main>
    );
  }

  const list = data[tab] ?? [];

  const copyLink = async () => {
    try {
      await navigator.clipboard.writeText(shareUrl);
      setCopied(true);
      setTimeout(() => setCopied(false), 1500);
    } catch {}
  };

  // ✅ silme işlemi (tab’e göre endpoint seçiyor)
  async function handleRemove(item: any) {
    const id = item?.id;
    if (!id) return;

    try {
      if (tab === "liked") await removeFavorite(id);
      if (tab === "later") await removeWatchlist(id);
      if (tab === "watched") await removeWatched(id);

      setData((prev) => ({
        ...prev,
        [tab]: (prev[tab] ?? []).filter((x: any) => x?.id !== id),
      }));
    } catch (e: any) {
      setError(e?.message ?? "Silme hatası");
    }
  }

  return (
    <main className="min-h-screen bg-coal px-4 py-12">
      <div className="w-[min(1100px,92vw)] mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-[320px_1fr] gap-6">
          <aside className="rounded-[28px] border border-white/10 bg-white/5 backdrop-blur-xl overflow-hidden shadow-[0_18px_60px_rgba(0,0,0,0.35),0_0_40px_rgba(255,42,42,0.10)]">
            <div className="p-6">
              <div className="flex items-center justify-center">
                <div className="relative w-32 h-32 rounded-full bg-black/60 border-4 border-white/10 shadow-[0_0_30px_rgba(255,42,42,0.20)] overflow-hidden">
                  <div className="w-full h-full flex items-center justify-center">
                    <span className="text-4xl font-extrabold text-ticket">{initials(user.name)}</span>
                  </div>
                </div>
              </div>

              <div className="mt-4 text-center">
                <div className="text-paper text-xl font-extrabold">{user.name}</div>

                {!settings.hide_email ? (
                  <div className="text-paper/60 text-sm mt-1">{user.email}</div>
                ) : null}

                {!settings.hide_role ? (
                  <div className="mt-3 inline-flex items-center gap-2 rounded-full border border-white/10 bg-black/30 px-3 py-1">
                    <span className="w-2 h-2 rounded-full bg-ticket shadow-[0_0_12px_rgba(255,42,42,0.8)]" />
                    <span className="text-paper/80 text-xs font-semibold">Rol: {user.role}</span>
                  </div>
                ) : null}
              </div>

              <div className="mt-5 grid grid-cols-2 gap-3">
                <div className="rounded-2xl border border-white/10 bg-black/25 p-3 text-center">
                  <div className="text-paper text-lg font-extrabold">{data.liked.length}</div>
                  <div className="text-paper/60 text-xs">Favori</div>
                </div>
                <div className="rounded-2xl border border-white/10 bg-black/25 p-3 text-center">
                  <div className="text-paper text-lg font-extrabold">{data.watched.length}</div>
                  <div className="text-paper/60 text-xs">İzlendi</div>
                </div>
              </div>

              <div className="mt-5 flex flex-col gap-2">
                <button
                  onClick={copyLink}
                  className="rounded-xl border border-white/10 bg-white/10 hover:bg-white/15 px-3 py-2 text-paper text-sm transition"
                >
                  {copied ? "Profil linki kopyalandı ✅" : "Profil linkini kopyala"}
                </button>

                <Button
                  variant="primary"
                  disabled={loggingOut}
                  onClick={async () => {
                    setLoggingOut(true);
                    try {
                      await logout();
                      router.replace("/login");
                      router.refresh();
                    } finally {
                      setLoggingOut(false);
                    }
                  }}
                  className="w-full"
                >
                  {loggingOut ? "Çıkış yapılıyor..." : "Çıkış Yap"}
                </Button>
              </div>
            </div>
          </aside>

          <section className="rounded-[28px] border border-white/10 bg-white/5 backdrop-blur-xl shadow-[0_18px_60px_rgba(0,0,0,0.35)] overflow-hidden">
            <div className="px-4 md:px-6 pt-4">
              <div className="rounded-2xl border border-white/10 bg-black/25 p-2 overflow-x-auto">
                <div className="flex gap-2 min-w-max">
                  {TABS.map((t) => {
                    const active = tab === t.key;
                    return (
                      <button
                        key={t.key}
                        onClick={() => setTab(t.key)}
                        className={[
                          "px-4 py-2 rounded-xl text-sm font-semibold transition whitespace-nowrap",
                          active
                            ? "bg-ticket/20 text-paper border border-ticket/30 shadow-[0_0_20px_rgba(255,42,42,0.18)]"
                            : "bg-white/5 hover:bg-white/10 text-paper/80 border border-white/10",
                        ].join(" ")}
                      >
                        {t.label}
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>

            <div className="px-6 py-6 md:py-8">
              {tab === "settings" ? (
                loadingSettings ? (
                  <div className="rounded-2xl border border-white/10 bg-black/20 p-6 text-paper/80">
                    Ayarlar yükleniyor...
                  </div>
                ) : (
                  <SettingsPanel
                    user={user}
                    onUserChange={(u) => {
                      // burada profile update yapmak istersen ekleriz
                    }}
                    settings={settings}
                    onSettingsChange={(s) => {
                      setSettings(s);
                      if (typeof window !== "undefined") {
                        localStorage.setItem("popcorn_toast_off_cache", s.toast_off ? "1" : "0");
                      }
                    }}
                  />
                )
              ) : loadingLists ? (
                <div className="rounded-2xl border border-white/10 bg-black/20 p-6 text-paper/80">
                  Listeler yükleniyor...
                </div>
              ) : error ? (
                <div className="rounded-2xl border border-red-500/30 bg-red-500/10 p-6 text-red-200">
                  <b>Hata:</b> {error}
                </div>
              ) : list.length === 0 ? (
                <div className="rounded-2xl border border-white/10 bg-black/20 p-6 text-paper/80">
                  <div className="text-paper font-bold mb-2">Bilgi bulunamadı!</div>
                  <div className="text-sm text-paper/60">
                    Henüz burada gösterecek bir şey yok. (Popcorn birazdan patlar 🍿)
                  </div>
                </div>
              ) : (
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                  {list.map((item: any) => (
                    <div
                      key={item.slug ?? String(item?.id)}
                      className={[
                        "rounded-2xl border border-white/10 bg-black/20 hover:bg-black/30 transition",
                        settings.compact_cards ? "p-3" : "p-4",
                      ].join(" ")}
                    >
                      <div className="flex gap-3">
                        <img
                          src={posterOf(item)}
                          alt={titleName(item)}
                          className={[
                            "rounded-lg object-cover border border-white/10 bg-black/30",
                            settings.compact_cards ? "h-[64px] w-[46px]" : "h-[78px] w-[56px]",
                          ].join(" ")}
                          onError={(e) => {
                            (e.currentTarget as HTMLImageElement).src = "/images/placeholder-poster.jpg";
                          }}
                        />

                        <div className="min-w-0 flex-1">
                          <div className="text-paper font-semibold line-clamp-1">{titleName(item)}</div>
                          <div className="text-paper/60 text-sm mt-1">
                            {item?.year ? String(item.year) : ""}
                            {genreText(item?.genres) ? ` • ${genreText(item.genres)}` : ""}
                          </div>
                        </div>

                        <button
                          onClick={() => handleRemove(item)}
                          className="shrink-0 text-xs px-3 py-1 rounded-lg border border-ticket/30 bg-ticket/10 hover:bg-ticket/20 text-paper"
                          title="Listeden kaldır"
                        >
                          Sil
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </section>
        </div>
      </div>
    </main>
  );
}
