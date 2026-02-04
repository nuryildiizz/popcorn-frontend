"use client";

import { useEffect, useState } from "react";
import { Title } from "@/types/title";
import { TicketCard } from "@/components/ui/TicketCard";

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

export default function FilmGridClient({ movies }: { movies: Title[] }) {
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

  const item = selected as any;

  const year =
    item?.year != null ? String(item.year) : yearFromReleaseDate(item?.release_date);

  const genres = genresText(item?.genres, 4);

  const poster =
    item?.poster_url || item?.posterUrl || item?.poster_path || "/images/placeholder-poster.jpg";

  const overview = item?.overview || item?.description || item?.tagline || item?.plot || "";

  return (
    <>
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {movies.map((m: any) => (
          <TicketCard
            key={m.id ?? m.slug ?? titleName(m)}
            item={m}
            onOpen={(x) => {
              setSelected(x);
              setOpen(true);
            }}
          />
        ))}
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
    </>
  );
}
