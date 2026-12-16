"use client";

import { ScrollReveal } from "@/components/ScrollReveal";
import { PROJECTS } from "@/data/portfolio";

interface ProjectsSectionProps {
  onSelectProject: (title: string, tag: string) => void;
}

export function ProjectsSection({ onSelectProject }: ProjectsSectionProps) {
  return (
    <section id="stages" className="flex flex-col gap-6">
      <ScrollReveal direction="up">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div className="inline-flex items-center gap-3 px-4 py-2 bg-cream-surface border-2 border-deep-navy rounded-md retro-shadow-sm">
            <svg
              className="w-6 h-6 text-coral-red shrink-0"
              viewBox="0 0 24 24"
              fill="currentColor"
              aria-hidden="true"
            >
              <path d="M4 7h16v2h2v8h-2v2h-4v-2h-8v2H4v-2H2V9h2V7zm2 4v2h2v2h2v-2h2v-2h-2V9H8v2H6zm10 0v2h2v-2h-2zm2 2v2h2v-2h-2z" />
            </svg>
            <h2 className="font-headline text-headline-md text-deep-navy">
              Professional Experience
            </h2>
          </div>

          <span className="font-headline text-label-md text-deep-navy bg-golden-yellow border-2 border-deep-navy rounded-sm px-3 py-1">
            WORLD 1 • {PROJECTS.length}/{PROJECTS.length} CLEARED
          </span>
        </div>
      </ScrollReveal>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 items-stretch">
        {PROJECTS.map((project, index) => (
          <ScrollReveal
            key={project.stage}
            direction="up"
            delay={index * 110}
            className="h-full"
          >
            <article className="group h-full bg-cream-surface text-deep-navy border-2 border-deep-navy rounded-md p-5 retro-card-lift flex flex-col gap-4">
            {/* Cartridge Header */}
            <div className="flex items-center justify-between gap-2 pb-2 border-b-2 border-deep-navy">
              <span className="font-headline text-label-md text-deep-navy">
                {project.stage}
              </span>
              <span className="px-2.5 py-0.5 bg-golden-yellow border-2 border-deep-navy rounded-sm font-headline text-label-sm text-deep-navy">
                {project.badge}
              </span>
            </div>

            {/* Preview Image */}
            <div
              className={`w-full h-44 ${
                project.imageBg ?? "bg-pastel-green"
              } border-2 border-deep-navy rounded-base overflow-hidden`}
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={project.image}
                alt={project.imageAlt}
                className={`w-full h-full ${
                  project.imageFit === "contain"
                    ? "object-contain"
                    : "object-cover"
                } transition-transform duration-300 ease-out group-hover:scale-105`}
              />
            </div>

            {/* Info & Tags */}
            <div className="flex-1 flex flex-col gap-2">
              <h3 className="font-headline text-headline-sm text-deep-navy group-hover:text-light-primary transition-colors duration-200">
                {project.title}
              </h3>
              <p className="font-body text-body-sm text-deep-navy text-pretty">
                {project.description}
              </p>
              <div className="flex flex-wrap gap-2 mt-auto pt-2">
                {project.tags.map((tag) => (
                  <span
                    key={tag}
                    className="px-2 py-0.5 bg-pastel-green group-hover:bg-golden-yellow/40 border border-deep-navy rounded-sm font-label text-label-sm text-deep-navy transition-colors duration-200"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>

            {/* Action Footer */}
            <footer className="flex items-center gap-3 pt-3 border-t-2 border-deep-navy">
              <button
                type="button"
                onClick={() => onSelectProject(project.title, project.stage)}
                className="flex-1 px-3 py-2 bg-light-primary text-light-on-primary border-2 border-deep-navy rounded-base font-headline text-label-md retro-btn cursor-pointer"
              >
                PLAY DEMO
              </button>
              <button
                type="button"
                onClick={() =>
                  onSelectProject(`${project.title} (Source)`, "GITHUB REPO")
                }
                className="flex-1 px-3 py-2 bg-cream-surface text-deep-navy border-2 border-deep-navy rounded-base font-headline text-label-md retro-btn cursor-pointer"
              >
                VIEW CODE
              </button>
            </footer>
          </article>
          </ScrollReveal>
        ))}
      </div>
    </section>
  );
}
