import type { Metadata } from "next";
import { Orbitron, Rajdhani } from "next/font/google";
import { HashScroll } from "@/components/hash-scroll";
import { RootProvider } from "fumadocs-ui/provider/next";
import "./globals.css";
import { site } from "@/lib/site";

const orbitron = Orbitron({
  variable: "--font-orbitron",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800", "900"],
});

const rajdhani = Rajdhani({
  variable: "--font-rajdhani",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
});

export const metadata: Metadata = {
  title: `${site.name} — Agentic Polymarket Bots`,
  description: site.description,
  openGraph: {
    title: `${site.name} — Agentic Polymarket Bots`,
    description: site.description,
    images: ["/twitter-banner.png"],
  },
  twitter: {
    card: "summary_large_image",
    site: "@catalysm_bot",
    creator: "@catalysm_bot",
    title: `${site.name} — Agentic Polymarket Bots`,
    description: site.description,
    images: ["/twitter-banner.png"],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${orbitron.variable} ${rajdhani.variable} dark h-full antialiased`}
      suppressHydrationWarning
    >
      <body className="flex min-h-full flex-col bg-[#06080f] font-[family-name:var(--font-rajdhani)] text-zinc-100">
        <RootProvider
          theme={{
            defaultTheme: "dark",
            forcedTheme: "dark",
            enableSystem: false,
          }}
        >
          <HashScroll />
          {children}
        </RootProvider>
      </body>
    </html>
  );
}
