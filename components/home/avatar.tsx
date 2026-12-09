import Image from "next/image";
import { profile } from "@/lib/site-data";
import { findPhoto } from "@/lib/assets";

/** Your photo if public/profile.* exists; otherwise a designed profile card. Good either way. */
export function Avatar({ size = "lg" }: { size?: "sm" | "lg" }) {
  const photo = findPhoto(profile.photo);
  if (photo) {
    return (
      <div className={`avatar avatar--${size}`}>
        <Image src={photo} alt={`Portrait of ${profile.name}`} fill sizes={size === "lg" ? "480px" : "80px"} priority className="avatar-img" />
      </div>
    );
  }
  return (
    <div className="pcard">
      <div className="pcard-top">
        <span className="pcard-mark">{profile.initials}</span>
        <span className="pcard-status">{profile.available}</span>
      </div>
      <div>
        <div className="pcard-name">{profile.name}</div>
        <div className="pcard-role">{profile.role}</div>
        <div className="pcard-loc">{profile.location}</div>
      </div>
      <div className="chip-row" style={{ marginTop: 0 }}>{profile.stack.map((t) => <span className="chip" key={t}>{t}</span>)}</div>
    </div>
  );
}
