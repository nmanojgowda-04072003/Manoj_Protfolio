import { projects } from "@/lib/site-data";
import { publicAsset } from "@/lib/assets";
import { ProjectCard } from "./project-card";

export function ProjectList({ limit }: { limit?: number }) {
  const list = limit ? projects.slice(0, limit) : projects;
  return <div>{list.map((p) => <ProjectCard key={p.slug} project={p} image={publicAsset(p.image)} />)}</div>;
}
