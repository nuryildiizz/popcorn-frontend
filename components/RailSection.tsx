import TitleRail from "@/components/ui/TitleRail";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { Title } from "@/types/title";

export default function RailSection({
  title,
  subtitle,
  href,
  items,
}: {
  title: string;
  subtitle?: string;
  href?: string;
  items: Title[];
}) {
  return (
    <section className="space-y-4">
      <SectionHeader title={title} subtitle={subtitle} href={href} />
      <TitleRail items={items} />
    </section>
  );
}
