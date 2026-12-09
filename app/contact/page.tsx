import { ArrowUpRight } from "lucide-react";
import type { Metadata } from "next";
import { createMetadata } from "@/lib/metadata";
import { profile } from "@/lib/site-data";

export const metadata: Metadata = createMetadata({ title: "Contact", path: "/contact", description: "Contact Manoj Gowda N about software engineering opportunities." });

const links = [
  { title: "Email", text: profile.email, href: `mailto:${profile.email}` },
  { title: "LinkedIn", text: "Connect professionally", href: profile.linkedin },
  { title: "GitHub", text: "Code and repositories", href: profile.github },
  { title: "Resume", text: "Latest PDF", href: profile.resume },
];

export default function ContactPage() {
  return (
    <main id="main-content" className="page container">
      <header className="page-intro">
        <p className="eyebrow">Contact</p>
        <h1 className="h1">Let’s start a conversation.</h1>
        <p className="lead">An opportunity, a product idea or a technical problem? I’d be glad to hear it. Based in {profile.location}.</p>
      </header>
      <div className="rows">
        {links.map((l, i) => (
          <a key={l.title} className="row" href={l.href} target={l.href.startsWith("http") || l.href.endsWith(".pdf") ? "_blank" : undefined} rel="noreferrer">
            <span className="row-num">0{i + 1}</span>
            <div><h3>{l.title}</h3><p>{l.text}</p></div>
            <ArrowUpRight className="row-arrow" size={26} />
          </a>
        ))}
      </div>
    </main>
  );
}
