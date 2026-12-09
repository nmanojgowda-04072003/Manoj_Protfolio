import type { Metadata } from "next";

export const siteConfig = {
  name: "Manoj Gowda N",
  description: "Software Development Engineer building thoughtful, scalable full-stack applications.",
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000",
  creator: "Manoj Gowda N",
  authors: [{ name: "Manoj Gowda N" }],
  keywords: ["Manoj Gowda", "Software Engineer", "Full Stack Developer", "React", "TypeScript", "Node.js"],
} as const;

export const baseMetadata: Metadata = {
  metadataBase: new URL(siteConfig.url),
  title: { default: "Manoj Gowda N | Software Development Engineer", template: "%s | Manoj Gowda N" },
  description: siteConfig.description,
  keywords: [...siteConfig.keywords],
  authors: [...siteConfig.authors],
  creator: siteConfig.creator,
  robots: { index: true, follow: true },
  openGraph: { type: "website", locale: "en_IN", url: siteConfig.url, title: siteConfig.name, description: siteConfig.description },
};

export function createMetadata({ title, description, path = "/" }: { title?: string; description?: string; path?: string }): Metadata {
  return { title, description: description ?? siteConfig.description, alternates: { canonical: path }, openGraph: { title: title ?? siteConfig.name, description: description ?? siteConfig.description, url: `${siteConfig.url}${path}` } };
}
