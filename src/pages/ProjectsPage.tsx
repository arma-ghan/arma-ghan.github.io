import { getProjectBySlug } from "@/lib/data";
import { ProjectCard } from "@/components/ProjectCard";
import { PageEnter } from "@/components/motion/PageEnter";
import { Stagger, StaggerItem } from "@/components/motion/Stagger";

const landingProjects = {
  pairTop: ["furugiya", "reflect"] as const,
  featured: "cridget" as const,
  pairBottom: ["mesut", "ergoflow-station"] as const,
};

export function ProjectsPage() {
  const [furugiya, reflect] = landingProjects.pairTop.map((slug) =>
    getProjectBySlug(slug),
  );
  const cridget = getProjectBySlug(landingProjects.featured);
  const [mesut, ergoflow] = landingProjects.pairBottom.map((slug) =>
    getProjectBySlug(slug),
  );

  const projects = [furugiya, reflect, cridget, mesut, ergoflow].filter(
    Boolean,
  );

  if (projects.length !== 5) {
    return null;
  }

  return (
    <PageEnter>
      <main className="page-main page-content">
        <Stagger className="projects-landing-grid">
          <StaggerItem className="projects-landing-tile h-[20rem] sm:h-[22rem]">
            <ProjectCard project={furugiya!} />
          </StaggerItem>
          <StaggerItem className="projects-landing-tile h-[20rem] sm:h-[22rem]">
            <ProjectCard project={reflect!} />
          </StaggerItem>
          <StaggerItem className="projects-landing-tile projects-landing-featured h-[24rem] sm:h-[28rem] lg:h-[32rem]">
            <ProjectCard project={cridget!} />
          </StaggerItem>
          <StaggerItem className="projects-landing-tile h-[20rem] sm:h-[22rem]">
            <ProjectCard project={mesut!} />
          </StaggerItem>
          <StaggerItem className="projects-landing-tile h-[20rem] sm:h-[22rem]">
            <ProjectCard project={ergoflow!} />
          </StaggerItem>
        </Stagger>
      </main>
    </PageEnter>
  );
}
