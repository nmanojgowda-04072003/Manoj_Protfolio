import { ArrowRight, ArrowUpRight, Github, Linkedin, Mail } from "lucide-react";
import Link from "next/link";
import type { Metadata } from "next";
import { Avatar } from "@/components/home/avatar";
import { RotatingHeadline } from "@/components/home/rotating-headline";
import { ProjectList } from "@/components/projects/project-list";
import { createMetadata } from "@/lib/metadata";
import { experience, profile, projects, skillGroups, stats } from "@/lib/site-data";

export const metadata: Metadata = createMetadata({ title: "Home", path: "/", description: `${profile.name} — ${profile.role}.` });

const pages = [
  { href: "/about", title: "About", text: "Background, skills, education and recognition." },
  { href: "/experience", title: "Experience", text: "Where I've worked and what I shipped there." },
  { href: "/projects", title: "Projects", text: `${projects.length} products, with live previews and source.` },
  { href: "/contact", title: "Contact", text: "Email, LinkedIn, GitHub and resume." },
];

export default function HomePage() {
  return (
    <main id="main-content" className="page container">
      <section className="hero">
        <div>
          <p className="eyebrow">Hello, I’m {profile.name.split(" ")[0]}</p>
          <RotatingHeadline lead={`${profile.role} focused on`} words={profile.stack} />
          <p className="lead">{profile.intro}</p>
          <div className="hero-actions">
            <Link className="btn btn-primary" href="/contact"><Mail size={16} /> Contact</Link>
            <Link className="btn btn-ghost" href="/projects">View My Work <ArrowRight size={16} /></Link>
          </div>
          <div className="social-row">
            <a className="icon-btn" href={profile.linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn"><Linkedin size={17} /></a>
            <a className="icon-btn" href={profile.github} target="_blank" rel="noreferrer" aria-label="GitHub"><Github size={17} /></a>
          </div>
        </div>
        <div className="hero-visual"><Avatar demo /></div>
      </section>

      <section className="stats" aria-label="Highlights" style={{ ["--cols" as string]: stats.length }}>
        {stats.map((s) => <div className="stat" key={s.label}><b>{s.value}</b><span>{s.label}</span></div>)}
      </section>

      <section className="section" aria-labelledby="explore">
        <div className="section-head"><h2 className="h2" id="explore">Explore</h2></div>
        <div className="rows">
          {pages.map((p, i) => (
            <Link key={p.href} href={p.href} className="row">
              <span className="row-num">0{i + 1}</span>
              <div><h3>{p.title}</h3><p>{p.text}</p></div>
              <ArrowUpRight className="row-arrow" size={26} />
            </Link>
          ))}
        </div>
      </section>

      <section className="section">
        <div className="section-head"><h2 className="h2">Selected work</h2><Link href="/projects" className="link-more">All projects <ArrowRight size={15} /></Link></div>
        <ProjectList limit={2} />
      </section>

      <section className="section">
        <div className="section-head"><h2 className="h2">Experience</h2><Link href="/experience" className="link-more">Full timeline <ArrowRight size={15} /></Link></div>
        <div className="rows">
          {experience.map((e) => (
            <Link key={e.company} href="/experience" className="row">
              <span className="row-num" />
              <div><h3>{e.company}</h3><p>{e.role} · {e.period}</p></div>
              <ArrowUpRight className="row-arrow" size={26} />
            </Link>
          ))}
        </div>
      </section>

      <section className="section">
        <div className="section-head"><h2 className="h2">Toolkit</h2><Link href="/about" className="link-more">More about me <ArrowRight size={15} /></Link></div>
        <div className="skills">
          {skillGroups.map((g) => <div className="skill-row" key={g.title}><h3>{g.title}</h3><p>{g.items.join("  ·  ")}</p></div>)}
        </div>
      </section>

      <section className="section">
        <div className="cta">
          <div><h2 className="h2">Let’s work together.</h2><p className="muted" style={{ marginTop: 10 }}>Open to engineering roles and interesting products.</p></div>
          <Link href="/contact" className="btn btn-primary">Get in touch <ArrowRight size={16} /></Link>
        </div>
      </section>
    </main>
  );
}
