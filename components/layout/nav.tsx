"use client";

import { Menu, Moon, Sun, X } from "lucide-react";
import { useTheme } from "next-themes";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState, type ReactNode } from "react";
import { navItems, profile } from "@/lib/site-data";

export function Nav(): ReactNode {
  const pathname = usePathname();
  const { resolvedTheme, setTheme } = useTheme();
  const [open, setOpen] = useState(false);
  const dark = resolvedTheme !== "light";

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    document.addEventListener("keydown", onKey);
    return () => { document.body.style.overflow = ""; document.removeEventListener("keydown", onKey); };
  }, [open]);
  return (
    <header className="nav-wrap">
      <nav className={open ? "nav nav--open" : "nav"} aria-label="Primary navigation">
        <Link href="/" className="brand" onClick={() => setOpen(false)}>
          <span className="brand-mark">{profile.initials}</span>
          <span>{profile.name}</span>
        </Link>
        <div className={`nav-links ${open ? "nav-links--open" : ""}`}>
          {navItems.map((item) => {
            const active = item.href === "/" ? pathname === "/" : pathname.startsWith(item.href);
            return (
              <Link key={item.href} href={item.href} aria-current={active ? "page" : undefined} className={active ? "nav-link nav-link--active" : "nav-link"} onClick={() => setOpen(false)}>
                {item.label}
              </Link>
            );
          })}
          <a className="nav-link nav-link--resume" href={profile.resume} target="_blank" rel="noreferrer" onClick={() => setOpen(false)}>Resume ↗</a>
        </div>
        <div className="nav-actions">
          <a className="btn btn-ghost btn-sm nav-resume" href={profile.resume} target="_blank" rel="noreferrer">Resume</a>
          <button className="icon-btn" type="button" aria-label="Toggle color theme" onClick={() => setTheme(dark ? "light" : "dark")}>{dark ? <Sun size={17} /> : <Moon size={17} />}</button>
          <button className="icon-btn menu-btn" type="button" aria-label={open ? "Close menu" : "Open menu"} aria-expanded={open} onClick={() => setOpen(!open)}>{open ? <X size={18} /> : <Menu size={18} />}</button>
        </div>
      </nav>
    </header>
  );
}
