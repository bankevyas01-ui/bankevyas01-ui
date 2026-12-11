import { Container } from "@/components/Container";
import { ProjectCard } from "@/components/ProjectCard";
import { Reveal } from "@/components/Reveal";
import { SectionHeading } from "@/components/SectionHeading";
import { portfolioData } from "@/data/portfolio";

export function Projects() {
  const { projects } = portfolioData;

  return (
    <section id="projects" className="py-16 sm:py-20 lg:py-24">
      <Container>
        <Reveal>
          <SectionHeading
            eyebrow={projects.eyebrow}
            titlePrefix={projects.titlePrefix}
            titleHighlight={projects.titleHighlight}
          />
        </Reveal>

        <div className="mt-10 grid grid-cols-1 gap-6 lg:grid-cols-2">
          {projects.items.map((project, index) => (
            <Reveal key={project.title} delay={index * 0.1} className="h-full">
              <ProjectCard
                project={project}
                liveDemoLabel={projects.liveDemoLabel}
                viewCodeLabel={projects.viewCodeLabel}
              />
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  );
}
