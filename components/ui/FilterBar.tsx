"use client";

import { useMemo } from "react";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { cn } from "@/lib/cn";

const GENRES = [
  "Aksiyon",
  "Macera",
  "Animasyon",
  "Komedi",
  "Suç",
  "Drama",
  "Aile",
  "Fantastik",
  "Tarih",
  "Korku",
  "Gizem",
  "Romantik",
  "Bilim Kurgu",
  "Gerilim",
  "Savaş",
];

export function FilterBar() {
  const router = useRouter();
  const pathname = usePathname();
  const sp = useSearchParams();

  const selected = (sp.get("genres") ?? "").trim();

  const active = useMemo(() => {
  const g = (sp.get("genres") || "").trim();
  if (!g) return new Set<string>();
  return new Set(
    g.split(",")
      .map((x) => x.trim())
      .filter(Boolean)
  );
}, [sp]);


  function commit(next: Set<string>) {
    const qs = new URLSearchParams(sp.toString());
    qs.set("page", "1");
    if (next.size === 0) {
      qs.delete("genres");
    } else {
      qs.set("genres", Array.from(next).join(","));
    }
    router.push(`${pathname}?${qs.toString()}`);
  }

  function toggleGenre(g: string) {
    const next = new Set(active);
    if (next.has(g)) next.delete(g);
    else next.add(g);
    commit(next);
  }

  function clear() {
    const qs = new URLSearchParams(sp.toString());
    qs.set("page", "1");
    qs.delete("genres");
    router.replace(`${pathname}?${qs.toString()}`);

  }

  return (
    <div className="rounded-2xl border border-white/10 bg-white/5 backdrop-blur-xl p-4">
      <div className="flex items-center justify-between gap-3">
        <div className="text-paper font-extrabold">Kategori</div>

        <button
          type="button"
          onClick={clear}
          className={cn(
            "text-xs font-bold rounded-full px-3 py-1 transition",
            active.size ? "bg-paper text-coal hover:opacity-90" : "bg-white/10 text-paper/60 cursor-not-allowed"
          )}
          disabled={!active.size}
        >
          Temizle
        </button>
      </div>

      <div className="mt-3 flex flex-wrap gap-2">
        {GENRES.map((g) => {
          const on = active.has(g);
          return (
            <button
              key={g}
              type="button"
              onClick={() => toggleGenre(g)}
              className={cn(
                "px-4 py-2 rounded-full text-sm font-semibold border border-dashed transition",
                on
                  ? "bg-ticket text-coal border-ticket"
                  : "bg-paper text-coal border-red-900 hover:bg-red-100 hover:scale-[1.03]"
              )}
            >
              {g}
            </button>
          );
        })}
      </div>
    </div>
  );
}
