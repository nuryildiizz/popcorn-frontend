"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { useAuth } from "@/hooks/useAuth";
import { SearchModal } from "./ui/SeacrhModal";
import { Search } from "lucide-react";
import { api } from "@/lib/api";
import { Title } from "@/types/title";

export default function Header() {
  const pathname = usePathname();
  const { isLoggedIn } = useAuth();

  const [open, setOpen] = useState(false);
  const [value, setValue] = useState("");
  const [results, setResults] = useState<Title[]>([]);
  const [loading, setLoading] = useState(false);

  // debounce (kütüphanesiz)
  useEffect(() => {
    if (!open) return;

    const q = value.trim();
    if (!q) {
      setResults([]);
      return;
    }

    const t = setTimeout(async () => {
      try {
        setLoading(true);

        const res = await api<any>(`/search?q=${encodeURIComponent(q)}`);

        const list = Array.isArray(res) ? res : (res?.results ?? []);
        setResults(list);
      } catch (err: any) {
        console.error("Search error:", err);
        setResults([]);
      } finally {
        setLoading(false);
      }
    }, 300);

    return () => clearTimeout(t);
  }, [value, open]);

  return (
    <>
      <header className="sticky top-0 z-50 border-b border-white/10 bg-coal/70 backdrop-blur">
        <div className="max-w-[1200px] mx-auto px-4 py-4 flex items-center justify-between">
          <Link href="/" className="font-extrabold text-paper text-lg">
            POPCORN<span className="text-ticket">.</span>
          </Link>

          <div className="flex items-center gap-4">
            {!isLoggedIn ? (
              <>
                <Link
                  href="/login"
                  className="text-sm font-semibold text-paper/80 hover:text-paper"
                >
                  Giriş
                </Link>
                <Link
                  href="/register"
                  className="text-sm font-semibold text-paper/80 hover:text-paper"
                >
                  Kayıt
                </Link>
              </>
            ) : (
              <Link
                href="/profile"
                className="text-sm font-semibold text-paper border-b border-dashed border-ticket pb-1"
              >
                Profil
              </Link>
            )}

            <button
              type="button"
              onClick={() => setOpen(true)}
              className="flex items-center gap-2 text-paper/70 hover:text-paper transition"
            >
              <Search size={18} />
              <span className="text-sm font-semibold text-paper/80">Ara</span>
            </button>
          </div>
        </div>
      </header>

      <SearchModal
        open={open}
        onClose={() => setOpen(false)}
        value={value}
        onChange={setValue}
        results={results}
        loading={loading}
      />
    </>
  );
}
