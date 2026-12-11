import { Award, ChevronRight, GraduationCap } from "lucide-react";
import { Container } from "@/components/Container";
import { Reveal } from "@/components/Reveal";
import { SectionHeading } from "@/components/SectionHeading";
import { portfolioData } from "@/data/portfolio";

export function EducationCertifications() {
  const { education, certifications } = portfolioData;

  return (
    <div className="py-16 sm:py-20 lg:py-24">
      <Container>
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-2 lg:gap-10">
          <section id="education" className="flex flex-col gap-6">
            <Reveal>
              <SectionHeading
                eyebrow={education.eyebrow}
                titlePrefix={education.titlePrefix}
                titleHighlight={education.titleHighlight}
              />
            </Reveal>

            <div className="flex flex-col gap-4">
              {education.items.map((item, index) => (
                <Reveal key={item.degree} delay={index * 0.08}>
                  <article className="rounded-3xl border border-border bg-white p-6 shadow-card transition-all duration-200 hover:-translate-y-1 motion-reduce:hover:translate-y-0 hover:border-primary/70 hover:shadow-card-hover">
                    <div className="flex items-start gap-4">
                      <span className="flex size-11 shrink-0 items-center justify-center rounded-2xl bg-primary-soft text-amber-700">
                        <GraduationCap className="size-5" aria-hidden="true" />
                      </span>

                      <div className="min-w-0 flex-1">
                        <div className="flex flex-col gap-1 sm:flex-row sm:items-start sm:justify-between sm:gap-4">
                          <h3 className="text-base font-extrabold leading-snug text-foreground">
                            {item.degree}
                          </h3>
                          <span className="w-fit shrink-0 rounded-full bg-primary-soft px-3 py-0.5 text-xs font-bold text-amber-800">
                            {item.year}
                          </span>
                        </div>

                        <p className="mt-1.5 text-sm font-medium text-muted-foreground">
                          {item.college}
                        </p>

                        <p className="mt-2 text-xs font-bold uppercase tracking-wide text-amber-700">
                          {item.score}
                        </p>
                      </div>
                    </div>
                  </article>
                </Reveal>
              ))}
            </div>
          </section>

          <section id="certificates" className="flex flex-col gap-6">
            <Reveal>
              <SectionHeading
                eyebrow={certifications.eyebrow}
                titlePrefix={certifications.titlePrefix}
                titleHighlight={certifications.titleHighlight}
              />
            </Reveal>

            <div className="flex flex-col gap-4">
              {certifications.items.map((cert, index) => {
                const content = (
                  <div className="flex items-center gap-4">
                    <span className="flex size-11 shrink-0 items-center justify-center rounded-2xl bg-primary-soft text-amber-700">
                      <Award className="size-5" aria-hidden="true" />
                    </span>

                    <div className="min-w-0 flex-1">
                      <h3 className="text-base font-extrabold leading-snug text-foreground">
                        {cert.title}
                      </h3>
                      <p className="mt-1 text-sm text-muted-foreground">
                        {cert.subtitle}
                      </p>
                      <p className="mt-1.5 text-xs font-semibold uppercase tracking-wider text-amber-700">
                        {cert.issuer}
                      </p>
                    </div>

                    <ChevronRight
                      className="size-5 shrink-0 text-muted-foreground transition-transform duration-200 group-hover:translate-x-1 group-hover:text-amber-700"
                      aria-hidden="true"
                    />
                  </div>
                );

                if (cert.url) {
                  return (
                    <Reveal key={cert.title} delay={index * 0.08}>
                      <a
                        href={cert.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="group block rounded-3xl border border-border bg-white p-6 shadow-card transition-all duration-200 hover:-translate-y-1 motion-reduce:hover:translate-y-0 hover:border-primary/70 hover:shadow-card-hover focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2"
                      >
                        {content}
                      </a>
                    </Reveal>
                  );
                }

                return (
                  <Reveal key={cert.title} delay={index * 0.08}>
                    <article className="group rounded-3xl border border-border bg-white p-6 shadow-card transition-all duration-200 hover:-translate-y-1 motion-reduce:hover:translate-y-0 hover:border-primary/70 hover:shadow-card-hover">
                      {content}
                    </article>
                  </Reveal>
                );
              })}
            </div>
          </section>
        </div>
      </Container>
    </div>
  );
}
