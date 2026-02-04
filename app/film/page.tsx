import { api } from "@/lib/api";
import { Title } from "@/types/title";
import { FilterBar } from "@/components/ui/FilterBar";
import { SectionHeader } from "@/components/ui/SectionHeader";
import FilmGridClient from "@/components/FilmGridClient";

type PageProps = {
  searchParams: Promise<{
    genres?: string;
    page?: string;
  }>;
};

function normalizePagination(res: any) {
  const data =
    res?.data?.data ??
    res?.data ??
    res?.items ??
    res?.results ??
    res ??
    [];

  const currentPage =
    res?.current_page ??
    res?.meta?.current_page ??
    res?.data?.current_page ??
    res?.data?.meta?.current_page ??
    1;

  const lastPage =
    res?.last_page ??
    res?.meta?.last_page ??
    res?.data?.last_page ??
    res?.data?.meta?.last_page ??
    1;

  return {
    data: Array.isArray(data) ? data : [],
    currentPage: Number(currentPage) || 1,
    lastPage: Number(lastPage) || 1,
  };
}

export default async function FilmPage({ searchParams }: PageProps) {
  const params = await searchParams;

  const genres = (params.genres || "").trim();
  const page = Number(params.page || "1") || 1;

  const qs = new URLSearchParams();
  qs.set("type", "movie");
  qs.set("page", String(page));
  qs.set("limit", "24");
  qs.set("per_page", "24");

  if (genres.length) {
    qs.set("genres", genres);
  }

  const url = `/titles?${qs.toString()}`;
  console.log("API CALL:", url);

  const res = await api<any>(url);
  const { data, currentPage, lastPage } = normalizePagination(res);
  const movies: Title[] = data;

  return (
    <main className="px-4 py-8">
      <div className="max-w-[1200px] mx-auto space-y-6">
        <SectionHeader title="Filmler" subtitle="Bütün biletler burada." />

        <FilterBar />

        <FilmGridClient key={`${genres}-${currentPage}`} movies={movies} />

        <div className="flex items-center justify-between pt-4">
          <a
            className={`text-sm ${currentPage <= 1 ? "opacity-40 pointer-events-none" : ""}`}
            href={`/film?${genres ? `genres=${encodeURIComponent(genres)}&` : ""}page=${currentPage - 1}`}
          >
            ← Önceki
          </a>

          <div className="text-sm text-paper/70">
            {currentPage} / {lastPage}
          </div>

          <a
            className={`text-sm ${currentPage >= lastPage ? "opacity-40 pointer-events-none" : ""}`}
            href={`/film?${genres ? `genres=${encodeURIComponent(genres)}&` : ""}page=${currentPage + 1}`}
          >
            Sonraki →
          </a>
        </div>
      </div>
    </main>
  );
}
