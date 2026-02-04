"use client";

import Link from "next/link";
import { useEffect, useRef } from "react";
import { X } from "lucide-react";
import { Title } from "@/types/title";

export function SearchModal({
  open,
  onClose,
  value,
  onChange,
  results,
  loading,
}: {
  open: boolean;
  onClose: () => void;
  value: string;
  onChange: (v: string) => void;
  results: Title[];
  loading?: boolean;
}) {
  const inputRef = useRef<HTMLInputElement | null>(null);

  useEffect(() => {
    if (!open) return;
    const t = setTimeout(() => inputRef.current?.focus(), 50);
    return () => clearTimeout(t);
  }, [open]);

  useEffect(() => {
    const onEsc = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    if (open) window.addEventListener("keydown", onEsc);
    return () => window.removeEventListener("keydown", onEsc);
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div className="fixed inset-0 z-[999]">
      <button
        onClick={onClose}
        className="absolute inset-0 bg-black/70 backdrop-blur-sm"
        aria-label="Kapat"
      />

      <div className="relative mx-auto mt-24 w-[min(760px,92vw)] rounded-2xl border border-white/10 bg-coal shadow-[0_25px_100px_rgba(0,0,0,0.7)]">
        <div className="flex items-center gap-3 border-b border-white/10 px-4 py-3">
          <input
            ref={inputRef}
            value={value}
            onChange={(e) => onChange(e.target.value)}
            placeholder="Film / dizi ara…"
            className="w-full bg-transparent outline-none text-paper placeholder:text-paper/40"
          />
          <button
            onClick={onClose}
            className="text-paper/70 hover:text-paper transition"
            aria-label="Kapat"
          >
            <X size={18} />
          </button>
        </div>

        <div className="max-h-[60vh] overflow-auto p-3">
          {loading ? (
            <div className="p-4 text-paper/70 text-sm">Arıyorum…</div>
          ) : results?.length ? (
            <ul className="space-y-2">
              {results.map((r: any) => (
                <li key={r.id ?? r.slug ?? r.tmdb_id ?? r.name}>
                  <Link
               
                    href={r.slug ? `/film?slug=${encodeURIComponent(r.slug)}` : "/tmdb"}
                    onClick={onClose}
                    className="block rounded-xl border border-white/10 bg-white/5 px-4 py-3 hover:bg-white/10 transition"
                  >
                    <div className="text-paper font-semibold line-clamp-1">
                      {r.name ?? r.title ?? "Başlık"}
                    </div>
                    <div className="mt-1 text-xs text-paper/60">
                      {r.type ? String(r.type).toUpperCase() : "TITLE"}
                      {r.year ? ` • ${r.year}` : ""}
                    </div>
                  </Link>
                </li>
              ))}
            </ul>
          ) : value.trim() ? (
            <div className="p-4 text-paper/60 text-sm">
              Sonuç yok. (Bazen hayat da böyle.)
            </div>
          ) : (
            <div className="p-4 text-paper/60 text-sm">
              Bir şey yaz, ben de bulayım.
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
