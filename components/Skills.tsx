import type { IconType } from "react-icons";
import {
  FaCss3Alt,
  FaCubes,
  FaDatabase,
  FaGitAlt,
  FaJava,
  FaServer,
  FaSitemap,
} from "react-icons/fa";
import {
  SiC,
  SiFigma,
  SiHtml5,
  SiJavascript,
  SiMongodb,
  SiMysql,
  SiReact,
  SiTailwindcss,
} from "react-icons/si";
import { Container } from "@/components/Container";
import { Reveal } from "@/components/Reveal";
import { SectionHeading } from "@/components/SectionHeading";
import { portfolioData, type SkillIconKey } from "@/data/portfolio";

const skillIconMap: Record<SkillIconKey, IconType> = {
  java: FaJava,
  c: SiC,
  html5: SiHtml5,
  css3: FaCss3Alt,
  tailwind: SiTailwindcss,
  javascript: SiJavascript,
  react: SiReact,
  mysql: SiMysql,
  sql: FaDatabase,
  mongodb: SiMongodb,
  dsa: FaSitemap,
  oop: FaCubes,
  dbms: FaServer,
  git: FaGitAlt,
  figma: SiFigma,
};

export function Skills() {
  const { skills } = portfolioData;

  return (
    <section
      id="skills"
      className="rounded-t-[2rem] border-t border-border/80 bg-primary-soft/50 py-16 sm:rounded-t-[3rem] sm:py-20 lg:py-24"
    >
      <Container>
        <Reveal>
          <div className="flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between">
            <SectionHeading
              eyebrow={skills.eyebrow}
              titlePrefix={skills.titlePrefix}
              titleHighlight={skills.titleHighlight}
            />
            <p className="max-w-md text-sm leading-relaxed text-muted-foreground sm:text-base lg:text-right">
              {skills.intro}
            </p>
          </div>
        </Reveal>

        <div className="mt-10 grid grid-cols-2 gap-3.5 sm:grid-cols-4 lg:grid-cols-7">
          {skills.items.map((skill, index) => {
            const Icon = skillIconMap[skill.iconKey];
            return (
              <Reveal key={skill.name} delay={index * 0.03} className="h-full">
                <div className="group flex h-full flex-col items-center justify-center gap-2.5 rounded-2xl border border-border bg-white px-3 py-5 text-center shadow-card transition-all duration-200 hover:-translate-y-1 motion-reduce:hover:translate-y-0 hover:border-primary hover:shadow-[0_10px_24px_-4px_rgba(245,181,10,0.28)]">
                  <span className="flex size-11 items-center justify-center rounded-xl bg-primary-soft/70 text-foreground transition-colors group-hover:bg-primary-soft group-hover:text-amber-700">
                    <Icon className="size-6" aria-hidden="true" />
                  </span>
                  <div className="flex flex-col items-center gap-0.5">
                    <span className="text-sm font-bold text-foreground">
                      {skill.name}
                    </span>
                    {skill.level ? (
                      <span className="text-[11px] font-medium text-muted-foreground">
                        ({skill.level})
                      </span>
                    ) : null}
                  </div>
                </div>
              </Reveal>
            );
          })}
        </div>
      </Container>
    </section>
  );
}
