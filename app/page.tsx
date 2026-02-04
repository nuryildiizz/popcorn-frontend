import HomeBanner from "@/components/HomeBanner";
import OneCikanFilm from "@/components/OneCikanFilm";

export default function HomePage() {
  return (
    <main className="min-h-screen  ">
      <div className="max-w-[1400px] mx-auto px-4 py-8 space-y-12">
        <HomeBanner />
        
        <OneCikanFilm />
        
       
      </div>
    </main>
  );
}
