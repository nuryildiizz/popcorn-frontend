"use client";

import React, { createContext, useContext, useMemo, useState, useCallback } from "react";

type ToastType = "success" | "error" | "info";

type ToastItem = {
  id: string;
  message: string;
  type: ToastType;
};

type ToastCtx = {
  toast: (message: string, type?: ToastType) => void;
};

const Ctx = createContext<ToastCtx | null>(null);

function uid() {
  return Math.random().toString(36).slice(2) + Date.now().toString(36);
}

export function ToastProvider({ children }: { children: React.ReactNode }) {
  const [items, setItems] = useState<ToastItem[]>([]);

  const toast = useCallback((message: string, type: ToastType = "success") => {
    const id = uid();
    setItems((prev) => [...prev, { id, message, type }]);
    setTimeout(() => {
      setItems((prev) => prev.filter((x) => x.id !== id));
    }, 1800);
  }, []);

  const value = useMemo(() => ({ toast }), [toast]);

  return (
    <Ctx.Provider value={value}>
      {children}

      <div className="fixed bottom-5 left-1/2 -translate-x-1/2 z-[9999] space-y-2">
        {items.map((t) => (
          <div
            key={t.id}
            className={[
              "min-w-[260px] max-w-[92vw]",
              "rounded-2xl border border-white/10 bg-black/70 backdrop-blur-xl",
              "px-4 py-3 shadow-[0_18px_60px_rgba(0,0,0,0.45)]",
              "text-sm font-semibold text-paper",
              t.type === "success" ? "ring-1 ring-green-500/30" : "",
              t.type === "error" ? "ring-1 ring-red-500/30" : "",
              t.type === "info" ? "ring-1 ring-ticket/30" : "",
            ].join(" ")}
          >
            {t.message}
          </div>
        ))}
      </div>
    </Ctx.Provider>
  );
}

export function useToast() {
  const ctx = useContext(Ctx);
  if (!ctx) throw new Error("ToastProvider missing");
  return ctx;
}
export function shouldToastOff(): boolean {
  if (typeof window === "undefined") return false;
  return localStorage.getItem("popcorn_toast_off_cache") === "1";
}
