import {
  ArrowRight,
  Award,
  GraduationCap,
  Mail,
  MapPin,
  Phone,
  User,
} from "lucide-react";
import { Button } from "@/components/Button";
import { Container } from "@/components/Container";
import { Reveal } from "@/components/Reveal";
import { SectionHeading } from "@/components/SectionHeading";
import { portfolioData, type InfoIconKey } from "@/data/portfolio";

const infoIconMap: Record<
  InfoIconKey,
  React.ComponentType<{ className?: string; "aria-hidden"?: boolean }>
> = {
  user: User,
  mail: Mail,
  mapPin: MapPin,
  phone: Phone,
  graduationCap: GraduationCap,
  award: Award,
};

export function About() {
  const { about } = portfolioData;

  return (
    <section id="about" className="py-16 sm:py-20 lg:py-24">
      <Container>
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12">
          <Reveal className="flex flex-col items-start gap-6 lg:col-span-5">
            <SectionHeading
              eyebrow={about.eyebrow}
              titlePrefix={about.titlePrefix}
              titleHighlight={about.titleHighlight}
            />
            <p className="text-base leading-relaxed text-muted-foreground">
              {about.description}
            </p>
            <Button variant="primary" href={about.ctaHref}>
              {about.ctaLabel}
              <ArrowRight className="size-4" aria-hidden="true" />
            </Button>
          </Reveal>

          <Reveal delay={0.1} className="lg:col-span-7">
            <div className="rounded-3xl border border-border bg-white p-6 shadow-card sm:p-8">
              <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                {about.infoItems.map((item) => {
                  const Icon = infoIconMap[item.iconKey];
                  return (
                    <div
                      key={item.label}
                      className="flex items-start gap-3.5 rounded-2xl border border-border/60 bg-background/60 p-4 transition-colors hover:border-primary/60"
                    >
                      <span className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-primary-soft text-amber-700">
                        <Icon className="size-5" aria-hidden={true} />
                      </span>
                      <div className="min-w-0 flex-1">
                        <p className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                          {item.label}
                        </p>
                        {item.href ? (
                          <a
                            href={item.href}
                            className="mt-0.5 block break-all text-sm font-bold text-foreground transition-colors hover:text-amber-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary rounded-sm"
                          >
                            {item.value}
                          </a>
                        ) : (
                          <p className="mt-0.5 text-sm font-bold text-foreground">
                            {item.value}
                          </p>
                        )}
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </Reveal>
        </div>
      </Container>
    </section>
  );
}
