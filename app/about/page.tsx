import type { Metadata } from "next";
import { Avatar } from "@/components/home/avatar";
import { createMetadata } from "@/lib/metadata";
import { education, profile, recognition, skillGroups } from "@/lib/site-data";

export const metadata: Metadata = createMetadata({ title: "About", path: "/about", description: "Background, education and technical skills of Manoj Gowda N." });

export default function AboutPage() {
  return (
    <main id="main-content" className="page container">
      <section className="hero about-hero">
        <div>
          <p className="eyebrow">About</p>
          <h1 className="h1">Engineering thoughtful digital experiences.</h1>
          <p className="lead">I’m a {profile.role.toLowerCase()} working across frontend and backend. I turn product requirements into maintainable software, reusable architecture and measurable quality.</p>
          <p className="muted" style={{ marginTop: 18, maxWidth: "52ch" }}>I value clear requirements, modular code, thoughtful API integration and practical performance measurement. I’ve worked directly with clients and led frontend work, from architecture to code review.</p>
        </div>
        <div className="hero-visual"><Avatar /></div>
      </section>

      <section className="section">
        <div className="section-head"><h2 className="h2">Skills</h2></div>
        <div className="skills">{skillGroups.map((g) => <div className="skill-row" key={g.title}><h3>{g.title}</h3><p>{g.items.join("  ·  ")}</p></div>)}</div>
      </section>

      <section className="section">
        <div className="section-head"><h2 className="h2">Education</h2></div>
        <div className="card"><h3>{education.degree}</h3><p className="muted">{education.school}</p><div className="chip-row"><span className="chip">{education.period}</span><span className="chip">{education.score}</span></div></div>
      </section>

      <section className="section">
        <div className="section-head"><h2 className="h2">Certifications & recognition</h2></div>
        <div className="rows">{recognition.map((r) => <div className="row" key={r.title} style={{ gridTemplateColumns: "1fr auto", padding: "20px 4px" }}><strong style={{ fontWeight: 500 }}>{r.title}</strong><span className="muted">{r.by}</span></div>)}</div>
      </section>
    </main>
  );
}
