"use client";

import { useState } from "react";
import Image from "next/image";
import { ArrowUpRight, FolderKanban } from "lucide-react";
import { FaGithub } from "react-icons/fa";
import { Button } from "@/components/Button";
import type { ProjectItem } from "@/data/portfolio";

interface ProjectCardProps {
  project: ProjectItem;
  liveDemoLabel: string;
  viewCodeLabel: string;
}

export function ProjectCard({
  project,
  liveDemoLabel,
  viewCodeLabel,
}: ProjectCardProps) {
  const [imgError, setImgError] = useState(false);
  const hasImage = Boolean(project.image) && !imgError;

  return (
    <article className="flex h-full flex-col overflow-hidden rounded-3xl border border-border bg-white shadow-card transition-all duration-200 hover:-translate-y-1 hover:border-primary/70 hover:shadow-card-hover sm:flex-row">
      <div className="relative aspect-[16/10] w-full shrink-0 overflow-hidden bg-primary-soft/60 sm:aspect-auto sm:w-44 md:w-52 lg:w-44 xl:w-52">
        {hasImage ? (
          <Image
            src={project.image}
            alt={project.imageAlt}
            fill
            loading="lazy"
            sizes="(max-width: 640px) 100vw, 220px"
            className="object-cover"
            onError={() => setImgError(true)}
          />
        ) : (
          <div className="flex h-full min-h-[180px] w-full flex-col items-center justify-center gap-2 p-4 text-center text-amber-800">
            <FolderKanban className="size-8" aria-hidden="true" />
            <span className="text-xs font-semibold">{project.badge}</span>
          </div>
        )}
      </div>

      <div className="flex min-w-0 flex-1 flex-col justify-between p-6">
        <div className="space-y-3">
          <span className="inline-flex w-fit items-center rounded-full bg-primary-soft px-3 py-1 text-xs font-bold text-amber-800">
            {project.badge}
          </span>

          <h3 className="text-lg font-extrabold leading-snug text-foreground">
            {project.title}
          </h3>

          <p className="text-sm leading-relaxed text-muted-foreground">
            {project.description}
          </p>

          <ul className="space-y-1.5 pt-1">
            {project.bullets.map((bullet) => (
              <li
                key={bullet}
                className="flex items-start gap-2.5 text-xs leading-relaxed text-muted-foreground sm:text-sm"
              >
                <span
                  className="mt-1.5 size-1.5 shrink-0 rounded-full bg-primary"
                  aria-hidden="true"
                />
                <span>{bullet}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="mt-6 flex flex-wrap items-center gap-3 pt-2">
          <Button
            variant="primary"
            size="sm"
            href={project.liveUrl}
            target={project.liveUrl ? "_blank" : undefined}
            rel={project.liveUrl ? "noopener noreferrer" : undefined}
            disabled={!project.liveUrl}
          >
            {liveDemoLabel}
            <ArrowUpRight className="size-3.5" aria-hidden="true" />
          </Button>

          <Button
            variant="outline"
            size="sm"
            href={project.codeUrl}
            target={project.codeUrl ? "_blank" : undefined}
            rel={project.codeUrl ? "noopener noreferrer" : undefined}
            disabled={!project.codeUrl}
          >
            <FaGithub className="size-3.5" aria-hidden="true" />
            {viewCodeLabel}
          </Button>
        </div>
      </div>
    </article>
  );
}
