import "./globals.css";
import Header from "@/components/Header";
import FooterTicket from "@/components/FooterTicket";
import { ToastProvider } from "@/components/ui/Toast";
export const metadata = {
  title: "POPCORN",
  description: "Mood'a göre film öneri platformu",
};


export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="tr">
      <body className="min-h-screen bg-black text-white">
        <div className="relative min-h-screen overflow-hidden">
          
          <div className="pointer-events-none absolute inset-0 -z-10">
        
            <div className="absolute inset-0 bg-[#020202]" />

          
            <div
              className="absolute inset-0"
              style={{
                background:
                  "radial-gradient(circle at 50% 18%, rgba(220,0,0,0.35), transparent 45%)",
              }}
            />

       
            <div
              className="absolute inset-0"
              style={{
                background:
                  "linear-gradient(180deg, rgba(0,0,0,0.7), rgba(25,0,0,0.4), rgba(0,0,0,0.9))",
              }}
            />

           
            <div
              className="absolute inset-0"
              style={{
                background:
                  "radial-gradient(ellipse at center, transparent 30%, rgba(0,0,0,0.85) 70%, rgba(0,0,0,0.98) 100%)",
              }}
            />

        
            <div
              className="absolute inset-0 opacity-[0.08] mix-blend-overlay"
              style={{
                backgroundImage:
                  "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='120' height='120'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.8' numOctaves='2'/%3E%3C/filter%3E%3Crect width='120' height='120' filter='url(%23n)' opacity='0.5'/%3E%3C/svg%3E\")",
              }}
            />
          </div>

     
          <Header />
           <ToastProvider>{children}</ToastProvider>
          <FooterTicket />
        </div>
      </body>
    </html>
  );
}
