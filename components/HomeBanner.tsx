import Link from "next/link";

export default function HomeBanner({
  bgImage = "/images/sinema.jpg",
}: {
  bgImage?: string;
}) {
  return (
   <section
  className="relative overflow-hidden rounded-3xl border border-white/10 min-h-[500px] flex items-center justify-center
  shadow-[0_18px_60px_rgba(0,0,0,0.45),0_0_80px_rgba(255,42,42,0.25)]"
>

      <div
        className="absolute inset-0 bg-cover bg-center"
        style={{ backgroundImage: `url('${bgImage}')` }}
      />
      <div className="absolute inset-0 bg-coal/50" />

      <div className="relative z-10 w-full flex items-center justify-center px-6 py-10 md:px-10 md:py-14">
        <div className="text-center max-w-2xl mx-auto">
          <p className="text-paper/60 font-extrabold tracking-wide">
            POPCORN<span className="text-ticket">.</span>
          </p>

          <h1 className="mt-3 text-3xl md:text-5xl font-extrabold text-paper leading-tight">
            Modunu yakala,
            <br />
            <span className="text-paper">biletini seç.</span>
          </h1>

          <p className="mt-4 text-paper/70 max-w-xl mx-auto">
            Mood’a göre önerelim ya da şansa bırakalım. Kararsızlıkla savaşta
            Popcorn her zaman önde.
          </p>

          <div className="mt-6 flex flex-wrap gap-3 justify-center">
            <Link
              href="/mood"
              className="inline-flex items-center justify-center gap-2 rounded-xl px-5 py-3 text-sm font-semibold text-paper border border-white/30 bg-white/10 hover:bg-white/20 transition active:scale-[0.98]"
            >
              Moduna Göre Biletler →
            </Link>

            <Link
              href="/random"
             className="inline-flex items-center justify-center gap-2 rounded-xl px-5 py-3 text-sm font-semibold text-paper border border-white/30 bg-white/10 hover:bg-white/20 transition active:scale-[0.98]"
            >
              Rastgele Biletler →
            </Link>

          </div>

        
        </div>
      </div>
    </section>
  );
}
