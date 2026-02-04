"use client";

import { cn } from "@/lib/cn";

type Variant = "primary" | "secondary" | "ghost";

export function Button({
  variant = "primary",
  className,
  ...props
}: React.ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: Variant;
}) {
  const base =
    "inline-flex items-center justify-center gap-2 rounded-xl px-4 py-2 text-sm font-semibold transition active:scale-[0.98] disabled:opacity-60 disabled:pointer-events-none";

  const styles: Record<Variant, string> = {
    primary:
      "bg-ticket text-white shadow-[0_10px_30px_rgba(225,6,0,0.25)] hover:brightness-95",
    secondary:
      "bg-paper text-coal border border-dashed border-ticket hover:bg-[#f2e2c9]",
    ghost:
      "bg-transparent text-paper hover:bg-white/10 border border-white/10",
  };

  return (
    <button className={cn(base, styles[variant], className)} {...props} />
  );
}
