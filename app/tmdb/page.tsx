"use client";

import { useEffect, useMemo, useState } from "react";
import Image from "next/image";
import { api } from "@/lib/api";

type Movie = {
  id: number;
  title: string;
  overview: string;
  poster_path: string | null;
};

export default function TmdbTestPage() {
  const [q, setQ] = useState("");
  const [results, setResults] = useState<Movie[]>([]);

  const [importingId, setImportingId] = useState<number | null>(null);
  const [importedIds, setImportedIds] = useState<Set<number>>(new Set());

  useEffect(() => {
    if (!q.trim()) {
      setResults([]);
      return;
    }

    const t = setTimeout(async () => {
      try {
        const res = await api<any>(`/tmdb/search?q=${encodeURIComponent(q)}`);
        setResults(res.results || []);
      } catch (e) {
        setResults([]);
      }
    }, 400);

    return () => clearTimeout(t);
  }, [q]);

  async function handleImport(tmdbId: number) {
    try {
      setImportingId(tmdbId);

      await api("/admin/titles/import", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ tmdb_id: tmdbId }),
      });

      setImportedIds((prev) => {
        const next = new Set(prev);
        next.add(tmdbId);
        return next;
      });
    } catch (e: any) {
      alert(e?.message || "Eklerken hata oldu (401/403 ise admin token yoktur)");
    } finally {
      setImportingId(null);
    }
  }

  return (
    <main className="min-h-screen bg-coal text-paper p-6">
      <h1 className="text-2xl font-bold mb-4">TMDB Arama Test</h1>

      <input
        className="w-full max-w-xl rounded-lg px-3 py-2 bg-black/50"
        placeholder="Film ara..."
        value={q}
        onChange={(e) => setQ(e.target.value)}
      />

      <div className="mt-6 space-y-3">
        {results.slice(0, 50).map((m) => {
          const importing = importingId === m.id;
          const imported = importedIds.has(m.id);

          return (
            <div key={m.id} className="flex gap-3 p-3 rounded-xl bg-white/5">
              <Image
                src={
                  m.poster_path
                    ? `https://image.tmdb.org/t/p/w185${m.poster_path}`
                    : "/placeholder-poster.png"
                }
                alt={m.title}
                width={60}
                height={90}
                className="rounded-md object-cover"
              />

              <div className="flex-1">
                <div className="font-bold">{m.title}</div>

                <div className="text-sm text-paper/60 line-clamp-2">
                  {m.overview || "Açıklama yok"}
                </div>

                <button
                  className={`mt-2 px-3 py-1 rounded-lg text-sm transition
                    ${
                      imported
                        ? "bg-green-600 text-white"
                        : "bg-white/10 hover:bg-white/20"
                    }
                    ${importing ? "opacity-70 cursor-not-allowed" : ""}
                  `}
                  disabled={importing || imported}
                  onClick={() => handleImport(m.id)}
                >
                  {imported
                    ? "Eklendi ✅"
                    : importing
                    ? "Ekleniyor..."
                    : "Siteye Ekle (Admin)"}
                </button>

                {imported && (
                  <div className="mt-1 text-xs text-paper/60">
                    Artık ana sayfada görünecek.
                  </div>
                )}
              </div>
            </div>
          );
        })}
      </div>
    </main>
  );
}
