import { existsSync } from "node:fs";
import path from "node:path";

/** Server-only: returns the public URL if the file exists in /public, otherwise undefined. */
export function publicAsset(url?: string): string | undefined {
  if (!url) return undefined;
  const file = path.join(process.cwd(), "public", url.replace(/^\//, ""));
  return existsSync(file) ? url : undefined;
}

/** Tries the configured path, then common extensions (jpg/jpeg/png/webp). */
export function findPhoto(url: string): string | undefined {
  const base = url.replace(/\.[a-z]+$/i, "");
  for (const ext of [url.slice(base.length), ".jpg", ".jpeg", ".png", ".webp"]) {
    const candidate = `${base}${ext}`;
    if (publicAsset(candidate)) return candidate;
  }
  return undefined;
}
