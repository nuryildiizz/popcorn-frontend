import { api } from "@/lib/api";
import { Title } from "@/types/title";
import { SectionHeader } from "@/components/ui/SectionHeader";
import TitleRail from "@/components/ui/TitleRail";

export default async function OneCikanFilm() {
  const res = await api<any>("/titles?type=movie&sort=popular&limit=10");
  const items: Title[] = res.data ?? res;

  return (
    <section className="space-y-4">
      <SectionHeader
        title="Popüler Biletler"
        subtitle="Bugünün spotlight’ı."
        href="/film?sort=popular"
      />
      <TitleRail items={items.slice(0, 10)} />
    </section>
  );
}
