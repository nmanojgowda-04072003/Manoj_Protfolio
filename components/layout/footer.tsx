import Link from "next/link";
import { navItems, profile } from "@/lib/site-data";

export function Footer() {
  return (
    <footer className="footer">
      <div className="footer-inner">
        <div>
          <strong>{profile.name}</strong>
          <p className="muted" style={{ marginTop: 8, maxWidth: 320 }}>{profile.role} based in {profile.location}.</p>
        </div>
        <div>
          <h4>Pages</h4>
          <ul>{navItems.map((i) => <li key={i.href}><Link href={i.href}>{i.label}</Link></li>)}</ul>
        </div>
        <div>
          <h4>Connect</h4>
          <ul>
            <li><a href={`mailto:${profile.email}`}>Email</a></li>
            <li><a href={profile.linkedin} target="_blank" rel="noreferrer">LinkedIn</a></li>
            <li><a href={profile.github} target="_blank" rel="noreferrer">GitHub</a></li>
            <li><a href={profile.resume} target="_blank" rel="noreferrer">Resume</a></li>
          </ul>
        </div>
      </div>
      <div className="footer-note"><span>© {new Date().getFullYear()} {profile.name}</span><span>Built with Next.js</span></div>
    </footer>
  );
}
