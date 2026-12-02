import Image from "next/image";
import type { Project } from "@/data/projects";

interface ProjectThumbnailProps {
  project: Project;
  preload?: boolean;
  loading?: "eager" | "lazy";
  sizes?: string;
  className?: string;
}

export function ProjectThumbnail({
  project,
  preload = false,
  loading,
  sizes = "(min-width: 768px) 36rem, 100vw",
  className = "",
}: ProjectThumbnailProps) {
  return (
    <div className={`relative overflow-hidden rounded-2xl bg-lavender ${className}`}>
      <Image
        src={project.imageUrl}
        alt={`Screenshot of ${project.title}`}
        fill
        preload={preload}
        loading={loading}
        sizes={sizes}
        className="object-cover object-top"
      />
    </div>
  );
}
