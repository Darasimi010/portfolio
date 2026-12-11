import type { Metadata } from "next";
import type { ReactNode } from "react";
import { SITE } from "@/lib/site";

const description = `Explore ${SITE.name}’s software engineering experience, selected work, education, technical skills and professional background.`;

export const metadata: Metadata = {
  title: "Resume",
  description,
  alternates: {
    canonical: "/resume",
  },
  openGraph: {
    title: `${SITE.name} — Resume`,
    description,
    url: `${SITE.url}/resume`,
    siteName: SITE.name,
    type: "website",
  },
  twitter: {
    card: "summary",
    title: `${SITE.name} — Resume`,
    description,
  },
};

export default function ResumeLayout({ children }: { children: ReactNode }) {
  return children;
}
