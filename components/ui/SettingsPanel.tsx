"use client";

import { useEffect, useMemo, useState } from "react";
import type { User } from "@/types/user";
import { useToast } from "@/components/ui/Toast";
import { getSettings, updateSettings, type Settings } from "@/lib/settings";
import { setUser as cacheUser } from "@/lib/auth";
import { api } from "@/lib/api";

type Props = {
  user: User;
  onUserChange: (u: User) => void;
  settings: Settings;
  onSettingsChange: (s: Settings) => void;
};

async function updateProfile(patch: Partial<Pick<User, "name" | "email">>) {
  const res = await api<{ user: User }>("/me/profile", {
    method: "PUT",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(patch),
  });
  return res.user;
}

async function changePassword(payload: {
  current_password: string;
  password: string;
  password_confirmation: string;
}) {
  return api<{ ok: boolean }>("/me/password", {
    method: "PUT",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(payload),
  });
}

export function SettingsPanel({
  user,
  onUserChange,
  settings,
  onSettingsChange,
}: Props) {
  const { toast } = useToast();

  const [loading, setLoading] = useState(false);

  const [name, setName] = useState(user.name ?? "");
  const [email, setEmail] = useState(user.email ?? "");
  const [savingProfile, setSavingProfile] = useState(false);

  const [currentPassword, setCurrentPassword] = useState("");
  const [password, setPassword] = useState("");
  const [passwordConfirmation, setPasswordConfirmation] = useState("");
  const [savingPass, setSavingPass] = useState(false);

  useEffect(() => {
    setName(user.name ?? "");
    setEmail(user.email ?? "");
  }, [user.name, user.email]);

  const canSaveProfile = useMemo(() => {
    const n = name.trim();
    const e = email.trim();
    return (
      n.length >= 2 &&
      e.includes("@") &&
      (n !== (user.name ?? "") || e !== (user.email ?? ""))
    );
  }, [name, email, user.name, user.email]);

  const ToggleRow = ({
    title,
    desc,
    k,
  }: {
    title: string;
    desc: string;
    k: keyof Settings;
  }) => {
    const v = !!settings[k];

    return (
      <button
        type="button"
        onClick={async () => {
          const next = { ...settings, [k]: !v };
          onSettingsChange(next);

          setLoading(true);
          try {
            const saved = await updateSettings({ [k]: !v });
            onSettingsChange(saved);

            if (typeof window !== "undefined") {
              localStorage.setItem(
                "popcorn_toast_off_cache",
                saved.toast_off ? "1" : "0"
              );
            }

            if (k === "toast_off") {
              if (!saved.toast_off) toast("Bildirimler açıldı ✅", "success");
            } else {
              toast("Kaydedildi ✅", "success");
            }
          } catch (e: any) {
            onSettingsChange(settings);
            toast(e?.message ?? "Kaydedilemedi", "error");
          } finally {
            setLoading(false);
          }
        }}
        className="w-full text-left rounded-2xl border border-white/10 bg-black/25 hover:bg-black/30 transition p-4 flex items-center justify-between gap-4"
      >
        <div className="min-w-0">
          <div className="text-paper font-extrabold">{title}</div>
          <div className="text-paper/60 text-sm mt-1">{desc}</div>
          {loading ? (
            <div className="text-paper/40 text-xs mt-1">Kaydediliyor…</div>
          ) : null}
        </div>

        <div
          className={[
            "shrink-0 w-12 h-7 rounded-full border border-white/10 transition relative",
            v ? "bg-ticket/40" : "bg-white/10",
          ].join(" ")}
        >
          <div
            className={[
              "absolute top-1 w-5 h-5 rounded-full bg-paper transition",
              v ? "left-6" : "left-1",
            ].join(" ")}
          />
        </div>
      </button>
    );
  };

  return (
    <div className="space-y-4">
      

      <div className="rounded-2xl border border-white/10 bg-black/20 p-5 text-paper">
        <div className="text-base font-extrabold">Kişisel Bilgiler</div>

        <div className="mt-4 grid grid-cols-1 gap-3">
          <div className="rounded-2xl border border-white/10 bg-black/25 p-4">
            <div className="text-paper/60 text-xs font-semibold">Ad Soyad</div>
            <input
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="mt-2 w-full rounded-xl border border-white/10 bg-black/40 px-3 py-2 text-paper outline-none"
            />
          </div>

          <div className="rounded-2xl border border-white/10 bg-black/25 p-4">
            <div className="text-paper/60 text-xs font-semibold">Email</div>
            <input
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="mt-2 w-full rounded-xl border border-white/10 bg-black/40 px-3 py-2 text-paper outline-none"
            />
          </div>

          <button
            type="button"
            disabled={!canSaveProfile || savingProfile}
            onClick={async () => {
              setSavingProfile(true);
              try {
                const updated = await updateProfile({
                  name: name.trim(),
                  email: email.trim(),
                });
                cacheUser(updated);
                onUserChange(updated);
                toast("Profil güncellendi ✅", "success");
              } catch (e: any) {
                toast(e?.message ?? "Profil güncellenemedi", "error");
              } finally {
                setSavingProfile(false);
              }
            }}
            className={[
              "rounded-xl px-4 py-3 font-semibold transition border border-white/10",
              !canSaveProfile || savingProfile
                ? "bg-white/5 text-paper/40"
                : "bg-ticket/20 hover:bg-ticket/30 text-paper",
            ].join(" ")}
          >
            {savingProfile ? "Kaydediliyor..." : "Bilgileri Kaydet"}
          </button>
        </div>
      </div>

      <div className="rounded-2xl border border-white/10 bg-black/20 p-5 text-paper">
        <div className="text-base font-extrabold">Şifre Değiştir</div>

        <div className="mt-4 grid grid-cols-1 gap-3">
          <div className="rounded-2xl border border-white/10 bg-black/25 p-4">
            <div className="text-paper/60 text-xs font-semibold">Mevcut Şifre</div>
            <input
              type="password"
              value={currentPassword}
              onChange={(e) => setCurrentPassword(e.target.value)}
              className="mt-2 w-full rounded-xl border border-white/10 bg-black/40 px-3 py-2 text-paper outline-none"
            />
          </div>

          <div className="rounded-2xl border border-white/10 bg-black/25 p-4">
            <div className="text-paper/60 text-xs font-semibold">Yeni Şifre</div>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="mt-2 w-full rounded-xl border border-white/10 bg-black/40 px-3 py-2 text-paper outline-none"
            />
          </div>

          <div className="rounded-2xl border border-white/10 bg-black/25 p-4">
            <div className="text-paper/60 text-xs font-semibold">Yeni Şifre (Tekrar)</div>
            <input
              type="password"
              value={passwordConfirmation}
              onChange={(e) => setPasswordConfirmation(e.target.value)}
              className="mt-2 w-full rounded-xl border border-white/10 bg-black/40 px-3 py-2 text-paper outline-none"
            />
          </div>

          <button
            type="button"
            disabled={savingPass}
            onClick={async () => {
              if (!currentPassword || !password || !passwordConfirmation) {
                toast("Tüm alanları doldur", "error");
                return;
              }
              if (password.length < 8) {
                toast("Yeni şifre en az 8 karakter olmalı", "error");
                return;
              }
              if (password !== passwordConfirmation) {
                toast("Yeni şifreler aynı değil", "error");
                return;
              }

              setSavingPass(true);
              try {
                await changePassword({
                  current_password: currentPassword,
                  password,
                  password_confirmation: passwordConfirmation,
                });
                setCurrentPassword("");
                setPassword("");
                setPasswordConfirmation("");
                toast("Şifre değiştirildi ✅", "success");
              } catch (e: any) {
                toast(e?.message ?? "Şifre değiştirilemedi", "error");
              } finally {
                setSavingPass(false);
              }
            }}
            className={[
              "rounded-xl px-4 py-3 font-semibold transition border border-white/10",
              savingPass
                ? "bg-white/5 text-paper/40"
                : "bg-ticket/20 hover:bg-ticket/30 text-paper",
            ].join(" ")}
          >
            {savingPass ? "Değiştiriliyor..." : "Şifreyi Değiştir"}
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-3">
        <ToggleRow
          title="Profilimde email gizli olsun"
          desc="Profil kartında email satırını kapatır."
          k="hide_email"
        />
       
      </div>
    </div>
  );
}
