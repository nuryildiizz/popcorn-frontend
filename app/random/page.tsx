"use client";

import { useEffect, useState } from "react";
import { api } from "@/lib/api";
import { Title } from "@/types/title";
import { TicketCard } from "@/components/ui/TicketCard";
import { Button } from "@/components/ui/Button";

function pickRandom<T>(arr: T[]): T | null {
  if (!arr.length) return null;
  const i = Math.floor(Math.random() * arr.length);
  return arr[i] ?? null;
}

function titleName(x: any): string {
  return x?.name ?? x?.title ?? x?.original_title ?? x?.originalTitle ?? "Başlıksız";
}

function yearFromReleaseDate(d?: string | null) {
  if (!d) return null;
  const y = String(d).slice(0, 4);
  return /^\d{4}$/.test(y) ? y : null;
}

function genreName(x: any): string {
  if (!x) return "";
  if (typeof x === "string") return x;
  return x.name ?? x.title ?? x.label ?? x.genre?.name ?? x.genre?.title ?? "";
}

function genresText(genres: any, max = 4): string {
  if (!genres || !Array.isArray(genres)) return "";
  return genres
    .map((g) => genreName(g))
    .filter(Boolean)
    .slice(0, max)
    .join(", ");
}

export default function RandomPage() {
  const [items, setItems] = useState<Title[]>([]);
  const [item, setItem] = useState<Title | null>(null);
  const [loading, setLoading] = useState(false);

  const [open, setOpen] = useState(false);
  const [selected, setSelected] = useState<Title | null>(null);

  const close = () => {
    setOpen(false);
    setSelected(null);
  };

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") close();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  async function loadMovies() {
    try {
      setLoading(true);
      const res = await api<any>("/titles?type=movie&limit=50");

      const list: Title[] = res.data ?? res ?? [];

      setItems(list);
      setItem(pickRandom(list));
    } catch (e: any) {
      setItems([]);
      setItem(null);
      alert(e?.message || "Filmler çekilemedi ");
    } finally {
      setLoading(false);
    }
  }

  function spinAgain() {
    const next = pickRandom(items);
    setItem(next);
  }

  useEffect(() => {
    loadMovies();
  }, []);

  const x = selected as any;
  const year = x?.year != null ? String(x.year) : yearFromReleaseDate(x?.release_date);
  const genres = genresText(x?.genres, 4);
  const poster =
    x?.poster_url || x?.posterUrl || x?.poster_path || "/images/placeholder-poster.jpg";
  const overview = x?.overview || x?.description || x?.tagline || x?.plot || "";

  return (
    <main className="min-h-screen bg-coal flex items-center justify-center px-4">
      <div className="max-w-[420px] w-full space-y-6 text-center">
        <h1 className="text-3xl font-bold text-paper">Şansına çıkan bilet</h1>

        {loading && <div className="text-paper/60 text-sm">Biletler hazırlanıyor…</div>}

        {!loading && !item && (
          <div className="text-paper/60 text-sm">
            Henüz film yok. Admin’den “Siteye Ekle” ile birkaç film ekle.
          </div>
        )}

        {item && (
          <TicketCard
            item={item}
            onOpen={(it) => {
              setSelected(it);
              setOpen(true);
            }}
          />
        )}

        <Button
          variant="primary"
          onClick={spinAgain}
          className="w-full"
          disabled={loading || items.length === 0}
        >
          Tekrar Çevir
        </Button>
      </div>

      {open && selected ? (
        <div className="fixed inset-0 z-[999]">
          <button
            type="button"
            className="absolute inset-0 bg-black/65"
            onClick={close}
            aria-label="Kapat"
          />
          <div className="absolute inset-0 flex items-center justify-center p-4">
            <div className="w-full max-w-[860px] overflow-hidden rounded-3xl border border-white/10 bg-coal text-paper shadow-[0_30px_120px_rgba(0,0,0,0.6)]">
              <div className="relative grid grid-cols-1 md:grid-cols-[320px_1fr]">
                <div className="relative bg-black">
                  <img
                    src={poster}
                    alt={titleName(selected)}
                    className="h-full w-full object-cover md:min-h-[520px]"
                    onError={(e) => {
                      (e.currentTarget as HTMLImageElement).src = "/images/placeholder-poster.jpg";
                    }}
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/10 to-transparent" />
                </div>

                <div className="p-6 md:p-8">
                  <div className="flex items-start justify-between gap-4">
                    <div className="min-w-0">
                      <h2 className="text-2xl md:text-3xl font-extrabold leading-tight line-clamp-2">
                        {titleName(selected)}
                      </h2>
                      <p className="mt-2 text-paper/70 text-sm">
                        {[year, genres].filter(Boolean).join(" • ")}
                      </p>
                    </div>

                    <button
                      type="button"
                      onClick={close}
                      className="shrink-0 rounded-xl border border-white/10 bg-white/5 px-3 py-2 text-paper/90 hover:bg-white/10 transition"
                      aria-label="Kapat"
                    >
                      ✕
                    </button>
                  </div>

                  {overview ? (
                    <p className="mt-5 text-paper/80 leading-relaxed">{overview}</p>
                  ) : (
                    <p className="mt-5 text-paper/60 leading-relaxed">
                      Açıklama yok. Bu bilet biraz gizemliymiş.
                    </p>
                  )}

                  <div className="mt-6">
                    <button
                      type="button"
                      onClick={close}
                      className="w-full rounded-2xl bg-paper text-coal font-bold py-3 hover:opacity-90 transition"
                    >
                      Kapat
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      ) : null}
    </main>
  );
}
