import { BentoCard } from "@/components/ui/bento-grid";
import type { Project } from "@/lib/data";
import { cn } from "@/lib/utils";

export function ProjectCard({
  project,
  className,
}: {
  project: Project;
  className?: string;
}) {
  return (
    <BentoCard
      name={project.title}
      description={project.category}
      href={`/projects/${project.slug}`}
      cta="View project"
      className={cn("h-full", className)}
      background={
        <img
          src={project.thumbnail}
          alt=""
          className={cn(
            "h-full w-full object-cover transition-transform duration-300 group-hover:scale-105",
            project.thumbnailPosition === "top" && "object-top",
          )}
          style={
            project.thumbnailPosition &&
            project.thumbnailPosition !== "top"
              ? { objectPosition: project.thumbnailPosition }
              : undefined
          }
          loading="lazy"
        />
      }
    />
  );
}
