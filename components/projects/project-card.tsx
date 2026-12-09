import { ArrowUpRight, Github } from "lucide-react";
import Image from "next/image";
import type { Project } from "@/lib/site-data";

function host(url: string) {
  try { return new URL(url).host; } catch { return url; }
}

export function ProjectCard({ project, image }: { project: Project; image?: string | undefined }) {
  const { title, kicker, period, description, highlights, tags, liveUrl, repoUrl } = project;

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
            {liveUrl && <a className="btn btn-primary" href={liveUrl} target="_blank" rel="noreferrer">Visit website <ArrowUpRight size={15} /></a>}
            {repoUrl && <a className="btn btn-ghost" href={repoUrl} target="_blank" rel="noreferrer"><Github size={16} /> Code</a>}
          </div>
        )}
      </div>

    </article>
  );
}
