"use client";

import { cn } from "@/lib/cn";
import { Title } from "@/types/title";
import { addFavorite, addWatchlist, addWatched } from "@/lib/titles";
import { useToast } from "@/components/ui/Toast";

function genreName(x: any): string {
  if (!x) return "";
  if (typeof x === "string") return x;
  return x.name ?? x.title ?? x.label ?? x.genre?.name ?? x.genre?.title ?? "";
}

function genresText(genres: any, max = 2): string {
  if (!genres || !Array.isArray(genres)) return "";
  return genres
    .map((g) => genreName(g))
    .filter(Boolean)
    .slice(0, max)
    .join(", ");
}

function yearFromReleaseDate(d?: string | null) {
  if (!d) return null;
  const y = String(d).slice(0, 4);
  return /^\d{4}$/.test(y) ? y : null;
}

function slugToTitleCase(slug?: string) {
  if (!slug) return "";
  return slug
    .split("-")
    .map((w) => (w ? w[0].toUpperCase() + w.slice(1) : ""))
    .join("");
}

function titleName(x: any): string {
  return x?.name ?? x?.title ?? x?.original_title ?? x?.originalTitle ?? "Başlıksız";
}

function preferredLocalPosterFromSlug(slug?: string) {
  const base = slugToTitleCase(slug);
  if (!base) return "/images/placeholder-poster.jpg";
  return `/images/${base}.jpg`;
}

export function TicketCard({
  item,
  compact = false,
  onSave,
  onOpen,
}: {
  item: Title;
  compact?: boolean;
  onSave?: () => void;
  onOpen?: (item: Title) => void;
}) {
  const { toast } = useToast();

  const year =
    (item as any).year != null
      ? String((item as any).year)
      : yearFromReleaseDate((item as any).release_date);

  const genres = genresText((item as any).genres, 2);

  const primaryPoster =
    (item as any).poster_url ||
    (item as any).posterUrl ||
    preferredLocalPosterFromSlug((item as any).slug);

  return (
    <div
      className={cn(
        "group overflow-hidden rounded-2xl bg-paper text-coal",
        "border border-dashed border-ticket/40",
        "shadow-[0_12px_40px_rgba(0,0,0,0.18)]"
      )}
    >
      <div
        role="button"
        tabIndex={0}
        className="block cursor-pointer select-none"
        onClick={() => onOpen?.(item)}
        onKeyDown={(e) => {
          if (e.key === "Enter" || e.key === " ") {
            e.preventDefault();
            onOpen?.(item);
          }
        }}
      >
        <div className={cn("relative w-full", compact ? "h-[380px]" : "h-[550px]")}>
          <img
            src={primaryPoster}
            alt={titleName(item)}
            className="h-full w-full object-cover"
            onError={(e) => {
              (e.currentTarget as HTMLImageElement).src = "/images/placeholder-poster.jpg";
            }}
          />

          <div className="absolute inset-0 bg-gradient-to-t from-black/55 via-black/10 to-transparent opacity-0 group-hover:opacity-100 transition" />

          {(item as any).seasonsCount ? (
            <div className="absolute left-3 top-3 rounded-full bg-coal/85 px-3 py-1 text-xs font-semibold text-paper">
              {(item as any).seasonsCount} Sezon
            </div>
          ) : null}

          {typeof (item as any).rating === "number" ? (
            <div className="absolute right-3 top-3 rounded-full bg-paper px-3 py-1 text-xs font-bold text-coal">
              ⭐ {(item as any).rating.toFixed(1)}
            </div>
          ) : null}
        </div>

        <div className="px-4">
          <div className="my-3 border-t border-dashed border-ticket/40" />
        </div>

        <div className="px-4 pb-2">
          <h3 className="font-extrabold leading-snug line-clamp-1">{titleName(item)}</h3>
          <p className="mt-1 text-sm text-coal/70 line-clamp-1">
            {[year, genres].filter(Boolean).join(" • ")}
          </p>
        </div>
      </div>

      <div className="px-4 pb-4">
        <div className="grid grid-cols-3 gap-2">
          <button
            type="button"
            className="rounded-xl border border-white/10 bg-red-500/15 hover:bg-red-500/25 text-red-200 text-xs font-semibold py-2 transition"
            onClick={async (e) => {
              e.stopPropagation();
              await addFavorite((item as any).id);
              toast("Favorilere eklendi ✅", "success");
              onSave?.();
            }}
          >
            ❤️ Favori
          </button>

          <button
            type="button"
            className="rounded-xl border border-white/10 bg-yellow-500/15 hover:bg-yellow-500/25 text-yellow-200 text-xs font-semibold py-2 transition"
            onClick={async (e) => {
              e.stopPropagation();
              await addWatchlist((item as any).id);
              toast("İzleme listene eklendi ✅", "success");
              onSave?.();
            }}
          >
            🕒 Sonra
          </button>

          <button
            type="button"
            className="rounded-xl border border-white/10 bg-green-500/15 hover:bg-green-500/25 text-green-200 text-xs font-semibold py-2 transition"
            onClick={async (e) => {
              e.stopPropagation();
              await addWatched((item as any).id);
              toast("İzlenenlere eklendi ✅", "success");
              onSave?.();
            }}
          >
            👀 İzledim
          </button>
        </div>
      </div>
    </div>
  );
}
