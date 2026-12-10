import Image from "next/image";
import { profile } from "@/lib/site-data";
import { findPhoto, publicAsset } from "@/lib/assets";
import { PortraitReveal } from "./portrait-reveal";

/** Your photo if public/profile.* exists; otherwise a designed profile card. Good either way. */
export function Avatar({ size = "lg", demo = false }: { size?: "sm" | "lg"; demo?: boolean }) {
  const photo = findPhoto(profile.photo);
  const colorPhoto = publicAsset(profile.photoColor);
  const alt = `Portrait of ${profile.name}`;
  if (photo && colorPhoto && size === "lg") {
    return <PortraitReveal src={photo} colorSrc={colorPhoto} alt={alt} sizes="(max-width: 900px) 460px, 640px" demo={demo} />;
  }
  if (photo) {
    return (
      <div className={`avatar avatar--${size}`}>
        <Image src={photo} alt={alt} fill sizes={size === "lg" ? "480px" : "80px"} priority className="avatar-img" />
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
