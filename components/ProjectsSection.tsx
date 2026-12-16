"use client";

import { ScrollReveal } from "@/components/ScrollReveal";
import { PROJECTS } from "@/data/portfolio";
import { playBeep } from "@/lib/sound";

export function ProjectsSection() {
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
            <footer className="flex items-center pt-3 border-t-2 border-deep-navy">
              <a
                href={project.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => playBeep(660, 0.05)}
                className="w-full inline-flex items-center justify-center gap-2 px-4 py-2 bg-light-primary text-light-on-primary border-2 border-deep-navy rounded-base font-headline text-label-md retro-btn"
              >
                <svg
                  className="w-4 h-4 shrink-0"
                  viewBox="0 0 24 24"
                  fill="currentColor"
                  aria-hidden="true"
                >
                  <path d="M12 2C6.48 2 2 6.58 2 12.26C2 16.8 4.87 20.64 8.84 22C9.34 22.09 9.52 21.78 9.52 21.51C9.52 21.27 9.51 20.48 9.51 19.63C7 20.1 6.35 19 6.15 18.43C6.04 18.14 5.55 17.24 5.12 17C4.77 16.81 4.27 16.34 5.11 16.33C5.9 16.32 6.46 17.07 6.65 17.38C7.55 18.92 8.99 18.49 9.56 18.22C9.65 17.56 9.91 17.11 10.2 16.85C7.98 16.59 5.66 15.72 5.66 11.82C5.66 10.71 6.05 9.79 6.69 9.08C6.59 8.82 6.24 7.77 6.79 6.36C6.79 6.36 7.63 6.09 9.54 7.41C10.34 7.18 11.19 7.07 12.04 7.07C12.89 7.07 13.74 7.18 14.54 7.41C16.45 6.08 17.29 6.36 17.29 6.36C17.84 7.77 17.49 8.82 17.39 9.08C18.03 9.79 18.42 10.7 18.42 11.82C18.42 15.73 16.09 16.59 13.86 16.85C14.22 17.17 14.53 17.78 14.53 18.74C14.53 20.11 14.52 21.21 14.52 21.51C14.52 21.78 14.7 22.1 15.2 22C19.15 20.64 22 16.79 22 12.26C22 6.58 17.52 2 12 2Z" />
                </svg>
                <span>GITHUB</span>
              </a>
            </footer>
          </article>
          </ScrollReveal>
        ))}
      </div>
    </section>
  );
}
