import Link from "next/link";

export default function FooterTicket() {
  const serial = "5648521457";
  

  return (
    <footer className="mt-14">
      <div className="max-w-[1200px] mx-auto px-4 pb-10">
        <div className="ticket-wrap bg-[var(--ticket-cream)]">
          <div className="absolute inset-x-0 top-0 h-[64px] bg-[var(--ticket-red)] z-[7]" />
          <div className="absolute inset-x-0 top-[64px] h-[2px] bg-black/10 z-[7]" />
          <div className="absolute right-0 top-0 h-full w-[80px] bg-[var(--ticket-red)] z-[6]" />

          <div className="hidden md:block ticket-perf" />

          <div className="relative grid grid-cols-1 md:grid-cols-[34%_66%]">
      
            <div className="relative bg-[var(--ticket-cream)] px-6 py-7 md:py-8">

       
              <div className="relative z-[8] pt-2">
                <div className="flex items-center gap-2">
                  <span className="text-white font-extrabold tracking-widest text-sm">
                    POPCORN
                  </span>
                  <span className="text-white font-extrabold tracking-widest text-sm">
                    TICKET
                  </span>
                </div>
              </div>

              <div className="mt-[72px]">
 
                <div className="rounded-md bg-white px-4 py-4 shadow-[0_10px_25px_rgba(0,0,0,0.18)]">
                  <div
                    className="h-14 w-full rounded"
                    style={{
                      background:
                        "repeating-linear-gradient(90deg,#111 0 2px,transparent 2px 5px,#111 5px 6px,transparent 6px 10px)",
                    }}
                  />
                  <div className="mt-2 text-[13px] font-black tracking-wider text-black">
                    {serial}
                  </div>
                </div>

      
                <div className="mt-4 space-y-1 text-[13px] text-black">
                  <div className="flex gap-2">
                    <span className="font-black">date:</span>
                    <span className="font-semibold">01/02/2018</span>
                  </div>
                  <div className="flex gap-2">
                    <span className="font-black">theater:</span>
                    <span className="font-semibold">7</span>
                  </div>
                  <div className="flex gap-2">
                    <span className="font-black">seat:</span>
                    <span className="font-semibold">15/1</span>
                  </div>
                </div>
              </div>
            </div>

        
            <div className="relative px-7 py-7 md:px-10 md:py-8">

              <div className="relative z-[8] pt-2 flex items-center justify-between">
                <div className="text-white font-black tracking-widest text-lg ">
                  ★ ★ ★ ★ ★
                </div>

                <div
                  className="hidden sm:block text-white font-black tracking-widest text-xs"
                  style={{
                    writingMode: "vertical-rl" as any,
                    transform: "rotate(180deg)",
                  }}
                >
                  {serial}
                </div>
              </div>

     
              <div className="mt-[72px]">

                <div className="flex items-center gap-5">
                  <div className="shrink-0">
                    <svg
                      width="62"
                      height="62"
                      viewBox="0 0 64 64"
                      xmlns="http://www.w3.org/2000/svg"
                    >
                      <circle cx="18" cy="28" r="7" fill="var(--ticket-red)" />
                      <circle cx="30" cy="28" r="7" fill="var(--ticket-red)" />
                      <rect
                        x="10"
                        y="32"
                        width="30"
                        height="18"
                        rx="4"
                        fill="var(--ticket-red)"
                      />
                      <path
                        d="M42 35 L58 26 V54 L42 45 Z"
                        fill="var(--ticket-red)"
                      />
                    </svg>
                  </div>

                  <div className="leading-none">
                    <div className="text-[34px] md:text-[44px] font-black text-[var(--ticket-red)] tracking-tight">
                      POPCORN
                    </div>
                    <div className="mt-1 text-[34px] md:text-[44px] font-black text-[var(--ticket-red)] tracking-tight">
                      TICKET
                    </div>
                  </div>
                </div>

     
                <div className="mt-5 flex flex-wrap items-center gap-x-10 gap-y-2 text-[13px] text-black">
                  <div className="flex gap-2">
                    <span className="font-black">date:</span>
                    <span className="font-semibold">01/02/2018</span>
                  </div>
                  <div className="flex gap-2">
                    <span className="font-black">theater:</span>
                    <span className="font-semibold">7</span>
                  </div>
                  <div className="flex gap-2">
                    <span className="font-black">seat:</span>
                    <span className="font-semibold">15/1</span>
                  </div>
                </div>

        
                <div className="mt-6 flex flex-wrap items-center gap-3 text-sm font-semibold">
                  <Link
                    className="text-black/80 hover:text-[var(--ticket-red)] transition"
                    href="/mood"
                  >
                    Mod
                  </Link>
                  <span className="text-black/25">•</span>
                  <Link
                    className="text-black/80 hover:text-[var(--ticket-red)] transition"
                    href="/random"
                  >
                    Rastgele
                  </Link>
                 
                </div>

                <div className="mt-6 flex items-center justify-between text-xs text-black">
                  <span>support@popcorn.com</span>
                  <span>© {new Date().getFullYear()} Popcorn</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
