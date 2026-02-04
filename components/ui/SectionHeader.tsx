import Link from "next/link";

export function SectionHeader({
  title,
  subtitle,
  href,
  ctaText = "Tümü",
}: {
  title: string;
  subtitle?: string;
  href?: string;
  ctaText?: string;
}) {
  return (
    <div className="flex items-end justify-between gap-4">
      <div>
        <h2 className="text-xl md:text-2xl font-bold text-paper">
          {title}
        </h2>
        {subtitle ? (
          <p className="mt-1 text-sm text-paper/70">
            {subtitle}
          </p>
        ) : null}
      </div>

      {href ? (
        <Link
          href={href}
          className="text-sm font-semibold text-paper/80 hover:text-paper border-b border-dashed border-ticket/70 hover:border-ticket transition"
        >
          {ctaText} →
        </Link>
      ) : null}
    </div>
  );
}
