import type { Metadata, Viewport } from "next";
import type { ReactNode } from "react";
import Script from "next/script";
import { Inter } from "next/font/google";
import "./globals.css";
import { ThemeProvider } from "@/components/theme/ThemeProvider";
import { SITE } from "@/lib/site";

const inter = Inter({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-inter",
});

const description =
  "Software engineer focused on dependable product experiences, complex workflows, backend API integration, and reliable user interfaces.";

export const metadata: Metadata = {
  metadataBase: new URL(SITE.url),
  title: {
    default: `${SITE.name} — ${SITE.role}`,
    template: `%s | ${SITE.name}`,
  },
  description,
  keywords: [
    "Software Engineer",
    "Frontend Engineering",
    "React",
    "Next.js",
    "TypeScript",
    "API Integration",
    "Application State",
    "Product Engineering",
    "Reliable User Interfaces",
    "Tailwind CSS",
    "TanStack Query",
    "React Developer",
  ],
  authors: [{ name: SITE.name, url: SITE.url }],
  creator: SITE.name,
  alternates: {
    canonical: "/",
  },
  openGraph: {
    title: `${SITE.name} — ${SITE.role}`,
    description,
    url: SITE.url,
    siteName: SITE.name,
    type: "website",
  },
  twitter: {
    card: "summary",
    title: `${SITE.name} — ${SITE.role}`,
    description,
  },
};

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#f8fafc" },
    { media: "(prefers-color-scheme: dark)", color: "#0b0f19" },
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <Script id="portfolio-theme-preference" strategy="beforeInteractive">
          {`(() => {
            let saved = null;
            try {
              saved = window.localStorage.getItem("portfolio-theme");
            } catch (_) {}

            const prefersDark = window.matchMedia("(prefers-color-scheme: dark)").matches;
            const isDark = saved === "dark" || (saved !== "light" && prefersDark);
            document.documentElement.classList.toggle("dark", isDark);
          })();`}
        </Script>
      </head>
      <body
        className={`${inter.className} ${inter.variable} min-h-screen bg-[var(--bg-page)] text-[var(--text-main)] antialiased selection:bg-emerald-500/20 selection:text-emerald-900 dark:selection:text-emerald-200`}
      >
        <ThemeProvider>{children}</ThemeProvider>
      </body>
    </html>
  );
}
