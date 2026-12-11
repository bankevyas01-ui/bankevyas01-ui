import { Mail } from "lucide-react";
import { FaLinkedinIn } from "react-icons/fa";
import { Button } from "@/components/Button";
import { Container } from "@/components/Container";
import { Reveal } from "@/components/Reveal";
import { portfolioData } from "@/data/portfolio";

export function ContactCta() {
  const { cta, profile } = portfolioData;

  return (
    <section id="contact" className="pb-16 pt-4 sm:pb-20 lg:pb-24">
      <Container>
        <Reveal>
          <div className="relative overflow-hidden rounded-3xl border border-primary/40 bg-gradient-to-br from-primary-soft/90 via-primary-soft/60 to-white px-6 py-12 text-center shadow-card sm:px-12 sm:py-16">
            <div className="mx-auto flex max-w-2xl flex-col items-center gap-5">
              <h2 className="text-3xl font-extrabold tracking-tight text-foreground sm:text-4xl">
                {cta.title}
              </h2>
              <p className="text-base leading-relaxed text-muted-foreground sm:text-lg">
                {cta.description}
              </p>
              <div className="mt-2 flex flex-wrap items-center justify-center gap-3.5">
                <Button
                  variant="primary"
                  size="lg"
                  href={`mailto:${profile.email}`}
                >
                  <Mail className="size-4" aria-hidden="true" />
                  {cta.emailLabel}
                </Button>
                <Button
                  variant="outline"
                  size="lg"
                  href={cta.linkedinUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <FaLinkedinIn className="size-4" aria-hidden="true" />
                  {cta.linkedinLabel}
                </Button>
              </div>
            </div>
          </div>
        </Reveal>
      </Container>
    </section>
  );
}
