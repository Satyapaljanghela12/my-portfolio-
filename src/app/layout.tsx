import type { Metadata } from "next";
import { Geist, Geist_Mono, Unbounded } from "next/font/google";
import "./globals.css";
import "./motion.css";

const sans = Geist({ variable: "--font-geist", subsets: ["latin"] });
const mono = Geist_Mono({ variable: "--font-geist-mono", subsets: ["latin"] });
const display = Unbounded({ variable: "--font-display", subsets: ["latin"] });

export const metadata: Metadata = {
  title: "Satyapal Janghela | Full Stack Developer",
  description: "From an in-browser IDE to farm management and animal rescue. Web applications by Satyapal Janghela, a full stack developer in Bhopal, India.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html
      lang="en"
      data-scroll-behavior="smooth"
      className={`${sans.variable} ${mono.variable} ${display.variable} antialiased`}
      suppressHydrationWarning
    >
      <head>
        <script dangerouslySetInnerHTML={{
          __html: `try {
            const root = document.documentElement;
            root.classList.toggle('light', localStorage.getItem('theme') === 'light');
            if (location.pathname === '/' && !location.hash && !matchMedia('(prefers-reduced-motion: reduce)').matches) {
              root.classList.add('opening');
              setTimeout(() => root.classList.remove('opening'), 5500);
            }
          } catch {}`,
        }} />
      </head>
      <body>{children}</body>
    </html>
  );
}
