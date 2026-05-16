import type { Metadata } from "next";
import { GeistMono, GeistSans } from "geist/font";
import "@/app/globals.css";
import { InteractiveAura } from "@/components/animations/InteractiveAura";
import { LenisProvider } from "@/components/LenisProvider";

export const metadata: Metadata = {
  title: "Abel Dereje | Web Developer Portfolio",
  description: "Portfolio for Abel Dereje, an electrical and computer engineer, web developer, instructor, and IT manager."
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className="dark scroll-smooth">
      <body className={`${GeistSans.variable} ${GeistMono.variable} bg-background font-sans text-foreground antialiased`}>
        <LenisProvider>
          <InteractiveAura />
          {children}
        </LenisProvider>
      </body>
    </html>
  );
}
