"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { Button } from "@/components/ui/Button";
import { register } from "@/lib/auth";

export default function KayitPage() {
  const router = useRouter();

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [password2, setPassword2] = useState("");

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function handleRegister() {
    setError(null);

    if (!name.trim()) return setError("İsim zorunlu.");
    if (!email.trim()) return setError("Email zorunlu.");
    if (password.length < 8) return setError("Şifre en az 8 karakter olmalı.");
    if (password !== password2) return setError("Şifreler aynı değil.");

    setLoading(true);
    try {
      await register({
        name,
        email,
        password,
        password_confirmation: password2,
      });
      router.push("/profile");
    } catch (e: any) {
      setError(e?.message || "Kayıt başarısız.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <main className="min-h-screen bg-coal flex items-center justify-center">
      <div className="bg-paper p-8 rounded-2xl space-y-4 w-[320px] text-center">
        <h1 className="font-bold text-xl">Kayıt Ol</h1>

        <input
          className="w-full rounded-xl border border-black/10 px-3 py-2 outline-none text-black"
          placeholder="İsim"
          value={name}
          onChange={(e) => setName(e.target.value)}
        />

        <input
          className="w-full rounded-xl border border-black/10 px-3 py-2 outline-none text-black"
          placeholder="Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />

        <input
          className="w-full rounded-xl border border-black/10 px-3 py-2 outline-none text-black"
          placeholder="Şifre (min 8)"
          type="password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />

        <input
          className="w-full rounded-xl border border-black/10 px-3 py-2 outline-none text-black"
          placeholder="Şifre tekrar"
          type="password"
          value={password2}
          onChange={(e) => setPassword2(e.target.value)}
        />

        {error ? <p className="text-red-600 text-sm">{error}</p> : null}

        <Button
          variant="primary"
          onClick={handleRegister}
          className="w-full"
          disabled={loading}
        >
          {loading ? "Kayıt yapılıyor..." : "Kayıt Ol"}
        </Button>

        <Link href="/login" className="text-ticket font-bold block">
          Giriş Yap →
        </Link>
      </div>
    </main>
  );
}
