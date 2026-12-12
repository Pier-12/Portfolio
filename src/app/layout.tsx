import type { Metadata } from "next";
import Link from "next/link";
import { Space_Grotesk, JetBrains_Mono } from "next/font/google";
import "lenis/dist/lenis.css";
import "./globals.css";
import SmoothScroll from "@/components/SmoothScroll";
import Background from "@/components/Background";
import OrbitLogo from "@/components/OrbitLogo";
import MissionHud from "@/components/MissionHud";
import ThemeToggle from "@/components/ThemeToggle";
import LangToggle from "@/components/LangToggle";
import PaletteTrigger from "@/components/PaletteTrigger";
import CommandPalette from "@/components/CommandPalette";
import Terminal from "@/components/Terminal";

const display = Space_Grotesk({
  subsets: ["latin"],
  variable: "--font-display-family",
});

const mono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-mono-family",
});

export const metadata: Metadata = {
  title: "Pierre Peschard — Développeur Web Full-Stack",
  description:
    "Portfolio de Pierre Peschard, développeur web full-stack. Applications rapides, accessibles et soignées, de Symfony à React.",
};

// Applique le thème et la langue mémorisés avant l'affichage, pour éviter un flash
const themeScript = `
try {
  var saved = localStorage.getItem("theme");
  document.documentElement.dataset.theme = saved === "light" ? "light" : "dark";
} catch (e) {
  document.documentElement.dataset.theme = "dark";
}
try {
  if (localStorage.getItem("lang") === "en") document.documentElement.lang = "en";
} catch (e) {}
`;

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="fr"
      className={`${display.variable} ${mono.variable}`}
      suppressHydrationWarning
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
      </head>
      <body className="bg-night font-display text-white antialiased">
        <SmoothScroll>
          <Background />

          <div className="relative z-10">
            <header className="absolute inset-x-0 top-0 z-40 flex items-center justify-between gap-3 px-6 py-6 sm:px-12">
              <OrbitLogo />
              <div className="flex items-center gap-3">
                <MissionHud />
                <Link
                  href="/cv"
                  className="hidden h-8.5 items-center rounded-xl border border-white/10 bg-black/40 px-3 font-mono text-[11px] uppercase tracking-wider text-white/70 backdrop-blur-md transition-colors hover:border-accent/60 hover:text-white sm:flex"
                >
                  CV
                </Link>
                <LangToggle />
                <ThemeToggle />
                <PaletteTrigger />
              </div>
            </header>

            {children}
          </div>

          <CommandPalette />
          <Terminal />
        </SmoothScroll>
      </body>
    </html>
  );
}
