"use client";

import { ArrowUpRight, Eye, Github, X } from "lucide-react";
import Image from "next/image";
import { useEffect, useState } from "react";
import type { Project } from "@/lib/site-data";

function host(url: string) {
  try { return new URL(url).host; } catch { return url; }
}

export function ProjectCard({ project, image }: { project: Project; image?: string | undefined }) {
  const [preview, setPreview] = useState(false);
  const { title, kicker, period, description, highlights, tags, liveUrl, repoUrl } = project;

  useEffect(() => {
    if (!preview) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setPreview(false);
    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => { document.removeEventListener("keydown", onKey); document.body.style.overflow = ""; };
  }, [preview]);

  return (
    <article className="project-card">
      <div className="browser">
        <div className="browser-bar">
          <span /><span /><span />
          <em>{liveUrl ? host(liveUrl) : "private / internal product"}</em>
        </div>
        <div className="browser-body">
          {image ? (
            <Image src={image} alt={`${title} screenshot`} fill sizes="(max-width:800px) 100vw, 520px" className="browser-img" />
          ) : (
            <div className="cover" aria-hidden="true">
              <span className="cover-kicker">{kicker}</span>
              <span className="cover-title">{title}</span>
              <span className="cover-foot">{tags.slice(0, 3).join("  /  ")}</span>
            </div>
          )}
        </div>
      </div>

      <div className="project-body">
        <div className="meta-row"><span>{kicker}</span><span>{period}</span></div>
        <h3 className="project-title">{title}</h3>
        <p className="muted">{description}</p>
        {highlights.length > 0 && (
          <ul className="check-list">{highlights.map((h) => <li key={h}>{h}</li>)}</ul>
        )}
        <div className="chip-row">{tags.map((t) => <span className="chip" key={t}>{t}</span>)}</div>

        {(liveUrl || repoUrl) && (
          <div className="project-actions">
            {liveUrl && (
              <>
                <button type="button" className="btn btn-primary" onClick={() => setPreview(true)}><Eye size={16} /> Live preview</button>
                <a className="btn btn-ghost" href={liveUrl} target="_blank" rel="noreferrer">Visit site <ArrowUpRight size={15} /></a>
              </>
            )}
            {repoUrl && <a className="btn btn-ghost" href={repoUrl} target="_blank" rel="noreferrer"><Github size={16} /> Code</a>}
          </div>
        )}
      </div>

      {preview && liveUrl && (
        <div className="modal" role="dialog" aria-modal="true" aria-label={`${title} live preview`} onClick={() => setPreview(false)}>
          <div className="modal-card" onClick={(e) => e.stopPropagation()}>
            <div className="modal-head">
              <strong>{title}</strong>
              <span className="muted">{host(liveUrl)}</span>
              <a className="btn btn-ghost btn-sm" href={liveUrl} target="_blank" rel="noreferrer">Open in new tab <ArrowUpRight size={14} /></a>
              <button type="button" className="icon-btn" aria-label="Close preview" onClick={() => setPreview(false)}><X size={18} /></button>
            </div>
            <iframe src={liveUrl} title={`${title} preview`} loading="lazy" />
            <p className="modal-note">Some sites block embedding. If the preview stays blank, use “Open in new tab”.</p>
          </div>
        </div>
      )}
    </article>
  );
}
