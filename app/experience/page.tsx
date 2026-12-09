import { ArrowUpRight } from "lucide-react";
import type { Metadata } from "next";
import { createMetadata } from "@/lib/metadata";
import { experience, profile } from "@/lib/site-data";

export const metadata: Metadata = createMetadata({ title: "Experience", path: "/experience", description: "Professional experience of Manoj Gowda N." });

export default function ExperiencePage() {
  return (
    <main id="main-content" className="page container">
      <header className="page-intro">
        <p className="eyebrow">Experience</p>
        <h1 className="h1">Experience built through delivery.</h1>
        <p className="lead">Teams, products and responsibilities from my resume.</p>
      </header>
      <section className="timeline">
        {experience.map((e) => (
          <article className="card job" key={e.company}>
            <div><div className="job-period">{e.period}</div><h3>{e.company}</h3><p className="muted">{e.role}<br />{e.place}</p></div>
            <ul>{e.points.map((p) => <li key={p}>{p}</li>)}</ul>
          </article>
        ))}
      </section>
      <section className="section">
        <div className="cta">
          <div><h2 className="h2">The full picture.</h2><p className="muted" style={{ marginTop: 10 }}>Download my resume as a PDF.</p></div>
          <a className="btn btn-primary" href={profile.resume} target="_blank" rel="noreferrer">Open resume <ArrowUpRight size={16} /></a>
        </div>
      </section>
    </main>
  );
}
