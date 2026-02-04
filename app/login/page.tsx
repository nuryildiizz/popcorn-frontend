"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { login } from "@/lib/auth";
import { Button } from "@/components/ui/Button";

export default function GirisPage() {
  const router = useRouter();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function handleLogin() {
    setError(null);
    setLoading(true);

    try {
      await login({ email, password });
      router.push("/profile");
    } catch (e: any) {
      setError(e?.message || "Giriş başarısız.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <main className="min-h-screen bg-coal flex items-center justify-center">
      <div className="bg-paper p-8 rounded-2xl space-y-4 w-[320px] text-center">
        <h1 className="font-bold text-xl">Giriş Yap</h1>

        <input
          className="w-full rounded-xl border border-black/10 px-3 py-2 outline-none text-black"
          placeholder="Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />

        <input
          className="w-full rounded-xl border border-black/10 px-3 py-2 outline-none text-black"
          placeholder="Şifre"
          type="password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />

        {error ? <p className="text-red-600 text-sm">{error}</p> : null}

        <Button
          variant="primary"
          onClick={handleLogin}
          className="w-full"
          disabled={loading}
        >
          {loading ? "Giriş yapılıyor..." : "Giriş Yap"}
        </Button>
      </div>
    </main>
  );
}
