"use client";

import Image from "next/image";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowRight, Code2, Mail, Sparkles } from "lucide-react";
import { FaGithub, FaLinkedinIn } from "react-icons/fa";
import { Button } from "@/components/Button";
import { Container } from "@/components/Container";
import { portfolioData, type SocialIconKey } from "@/data/portfolio";

const socialIconMap: Record<
  SocialIconKey,
  React.ComponentType<{ className?: string; "aria-hidden"?: boolean }>
> = {
  github: FaGithub,
  linkedin: FaLinkedinIn,
  mail: Mail,
};

export function Hero() {
  const { profile, heroActions, socials } = portfolioData;
  const shouldReduceMotion = useReducedMotion();

  return (
    <section
      id="home"
      className="relative overflow-x-clip py-12 sm:py-16 lg:py-24"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 right-0 -z-10 h-96 w-96 rounded-full bg-yellow-blob-soft blur-3xl"
      />

      <Container>
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-10">
          <div className="flex flex-col items-start gap-6 lg:col-span-7">
            <div className="inline-flex items-center gap-2 rounded-full border border-border bg-white px-3.5 py-1.5 text-xs font-semibold text-foreground shadow-card">
              <span className="relative flex size-2.5" aria-hidden="true">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
                <span className="relative inline-flex size-2.5 rounded-full bg-emerald-500" />
              </span>
              <span>{profile.availabilityBadge}</span>
            </div>

            <div className="space-y-3">
              <h1 className="text-4xl font-extrabold tracking-tight text-foreground sm:text-5xl lg:text-6xl">
                {profile.greeting}{" "}
                <span className="text-amber-700">{profile.name}</span>
              </h1>
              <p className="text-lg font-bold text-foreground sm:text-xl">
                {profile.role}
              </p>
            </div>

            <p className="max-w-xl text-base leading-relaxed text-muted-foreground sm:text-lg">
              {profile.tagline}
            </p>

            <div className="flex flex-wrap items-center gap-3.5 pt-1">
              <Button variant="primary" size="lg" href={heroActions.primaryHref}>
                {heroActions.primaryLabel}
                <ArrowRight className="size-4" aria-hidden="true" />
              </Button>
              <Button
                variant="outline"
                size="lg"
                href={heroActions.secondaryHref}
              >
                {heroActions.secondaryLabel}
              </Button>
            </div>

            <div className="flex items-center gap-3 pt-2">
              {socials.map((social) => {
                const Icon = socialIconMap[social.iconKey];
                const isExternal = social.href.startsWith("http");
                return (
                  <a
                    key={social.label}
                    href={social.href}
                    aria-label={social.label}
                    target={isExternal ? "_blank" : undefined}
                    rel={isExternal ? "noopener noreferrer" : undefined}
                    className="inline-flex size-10 items-center justify-center rounded-xl border border-border bg-white text-muted-foreground shadow-card transition-all duration-200 hover:-translate-y-0.5 hover:border-primary hover:bg-primary-soft/50 hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2"
                  >
                    <Icon className="size-4" aria-hidden={true} />
                  </a>
                );
              })}
            </div>
          </div>

          <div className="relative flex items-center justify-center lg:col-span-5">
            <div className="relative flex items-center justify-center w-full max-w-[360px] sm:max-w-[400px] py-6">
              <div
                aria-hidden="true"
                className="absolute inset-0 rounded-full bg-yellow-blob scale-110"
              />

              <div className="relative aspect-square w-60 sm:w-72 lg:w-80 rounded-full border-4 border-white bg-primary-soft/60 p-2 shadow-card-hover">
                <div className="relative h-full w-full overflow-hidden rounded-full bg-primary-soft">
                  <Image
                    src={profile.avatar}
                    alt={profile.avatarAlt}
                    fill
                    priority
                    sizes="(max-width: 640px) 240px, (max-width: 1024px) 288px, 320px"
                    className="object-cover"
                  />
                </div>
              </div>

              <motion.div
                animate={shouldReduceMotion ? undefined : { y: [0, -6, 0] }}
                transition={
                  shouldReduceMotion
                    ? undefined
                    : { duration: 4, repeat: Infinity, ease: "easeInOut" }
                }
                className="absolute top-2 left-0 sm:-left-4 z-10 flex max-w-[200px] sm:max-w-[220px] items-center gap-2.5 rounded-2xl border border-border bg-white/90 px-3.5 py-2.5 shadow-card backdrop-blur-md"
              >
                <span className="flex size-8 shrink-0 items-center justify-center rounded-xl bg-primary-soft text-amber-700">
                  <Sparkles className="size-4" aria-hidden="true" />
                </span>
                <span className="text-xs font-semibold leading-snug text-foreground">
                  {profile.floatingCards[0]}
                </span>
              </motion.div>

              <motion.div
                animate={shouldReduceMotion ? undefined : { y: [0, 6, 0] }}
                transition={
                  shouldReduceMotion
                    ? undefined
                    : {
                        duration: 4.5,
                        repeat: Infinity,
                        ease: "easeInOut",
                        delay: 0.4,
                      }
                }
                className="absolute bottom-2 right-0 sm:-right-4 z-10 flex max-w-[205px] sm:max-w-[225px] items-center gap-2.5 rounded-2xl border border-border bg-white/90 px-3.5 py-2.5 shadow-card backdrop-blur-md"
              >
                <span className="flex size-8 shrink-0 items-center justify-center rounded-xl bg-primary-soft text-amber-700">
                  <Code2 className="size-4" aria-hidden="true" />
                </span>
                <span className="text-xs font-semibold leading-snug text-foreground">
                  {profile.floatingCards[1]}
                </span>
              </motion.div>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
