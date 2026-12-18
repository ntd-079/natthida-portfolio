"use client";

import { ChangeEvent, useState } from "react";
import { ScrollReveal } from "@/components/ScrollReveal";
import { HERO_PROFILE, RESUME_URL } from "@/data/portfolio";
import { playBeep } from "@/lib/sound";

interface HeroConsoleProps {
  ready?: boolean;
}

export function HeroConsole({ ready = true }: HeroConsoleProps) {
  const [photoSrc, setPhotoSrc] = useState(HERO_PROFILE.avatarSrc);

  function handlePhotoChange(e: ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = (ev) => {
      if (typeof ev.target?.result === "string") {
        setPhotoSrc(ev.target.result);
        playBeep(784, 0.08);
      }
    };
    reader.readAsDataURL(file);
  }

  return (
    <section id="about" aria-label="หน้าจอเครื่องเล่นเกมแนะนำตัว">
      <ScrollReveal direction="up" ready={ready}>
        <div className="bg-cream-surface border-4 border-deep-navy rounded-xl p-5 md:p-7 retro-shadow-lg">
        {/* Console Top Trim */}
        <div className="flex items-center justify-between gap-4 pb-3.5 mb-5 border-b-2 border-deep-navy">
          <div className="flex items-center gap-2">
            <span
              className="w-3 h-3 rounded-full bg-coral-red border-2 border-deep-navy"
              aria-hidden="true"
            />
            <span className="font-headline text-label-md text-deep-navy">
              {HERO_PROFILE.consoleLabel}
            </span>
          </div>

          <div className="hidden sm:flex items-center gap-1.5" aria-hidden="true">
            <span className="w-8 h-1.5 bg-sage-grid border border-deep-navy rounded-full" />
            <span className="w-8 h-1.5 bg-sage-grid border border-deep-navy rounded-full" />
            <span className="w-8 h-1.5 bg-sage-grid border border-deep-navy rounded-full" />
          </div>
        </div>

        {/* 2-Column Console Body: Left photo height matches Right intro + CTA buttons */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-7 items-stretch">
          {/* Left: Handheld Screen & Profile Photo */}
          <ScrollReveal
            direction="left"
            delay={120}
            ready={ready}
            className="lg:col-span-4 flex"
          >
            <div className="w-full bg-deep-navy p-3.5 rounded-lg border-2 border-deep-navy retro-card-lift flex flex-col group">
              <div className="flex-1 bg-pastel-green border-2 border-deep-navy rounded-base p-3 lcd-scanlines flex flex-col">
                <label
                  htmlFor="profile-photo-input"
                  className="relative block w-full aspect-square lg:aspect-auto lg:flex-1 lg:min-h-[240px] bg-cream-surface border-2 border-dashed border-deep-navy rounded-md overflow-hidden retro-shadow-sm cursor-pointer"
                  title="คลิกเพื่อเปลี่ยนรูปโปรไฟล์"
                >
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={photoSrc}
                    alt={HERO_PROFILE.avatarAlt}
                    className="lg:absolute lg:inset-0 w-full h-full object-cover object-center transition-transform duration-300 ease-out group-hover:scale-105"
                  />
                </label>

                <input
                  id="profile-photo-input"
                  type="file"
                  accept="image/*"
                  onChange={handlePhotoChange}
                  className="sr-only"
                />
              </div>
            </div>
          </ScrollReveal>

          {/* Right: RPG Dialogue Box & Primary CTAs */}
          <ScrollReveal
            direction="right"
            delay={200}
            ready={ready}
            className="lg:col-span-8 flex flex-col gap-5"
          >
            <div className="flex-1 bg-pastel-green border-4 border-deep-navy rounded-lg p-6 md:p-7 retro-card-lift relative flex flex-col justify-between gap-5">
              <div className="flex flex-col gap-3.5">
                <div className="inline-flex items-center gap-2 self-start px-3 py-1 bg-golden-yellow border-2 border-deep-navy rounded-sm">
                  <span
                    className="w-2 h-2 rounded-full bg-coral-red border border-deep-navy"
                    aria-hidden="true"
                  />
                  <span className="font-headline text-label-sm text-deep-navy">
                    {HERO_PROFILE.badge}
                  </span>
                </div>

                <h1 className="font-headline text-display-lg-mobile md:text-headline-lg text-deep-navy flex flex-col gap-1">
                  <span>{HERO_PROFILE.headline}</span>
                  <span className="text-light-primary">
                    {HERO_PROFILE.headlineRole}
                  </span>
                </h1>

                <p className="font-body text-body-lg text-deep-navy/95 leading-relaxed max-w-[58ch] text-pretty">
                  {HERO_PROFILE.introEn}
                  {!HERO_PROFILE.introTh && (
                    <span
                      className="inline-block ml-1.5 font-headline text-coral-red animate-rpg-blink"
                      aria-hidden="true"
                    >
                      ▼
                    </span>
                  )}
                </p>

                {HERO_PROFILE.introTh && (
                  <p className="font-body text-body-md text-deep-navy text-pretty">
                    {HERO_PROFILE.introTh}
                    <span
                      className="inline-block ml-1.5 font-headline text-coral-red animate-rpg-blink"
                      aria-hidden="true"
                    >
                      ▼
                    </span>
                  </p>
                )}
              </div>

              <div className="flex flex-wrap items-center gap-2 pt-4 border-t-2 border-deep-navy/15">
                {HERO_PROFILE.highlights.map((item) => (
                  <span
                    key={item}
                    className="px-2.5 py-1 bg-cream-surface border-2 border-deep-navy rounded-sm font-headline text-label-sm text-deep-navy"
                  >
                    {item}
                  </span>
                ))}
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-4">
              <a
                href={RESUME_URL}
                download="natthida-resume.pdf"
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => playBeep(587, 0.07)}
                className="inline-flex items-center justify-center gap-2 px-5 sm:px-6 py-3.5 bg-light-primary text-light-on-primary border-2 border-deep-navy rounded-base font-headline text-label-md retro-btn cursor-pointer"
              >
                DOWNLOAD RESUME ▶
              </a>

              <a
                href="#stages"
                className="inline-flex items-center justify-center gap-2 px-4 sm:px-6 py-3.5 bg-deep-navy text-cream-surface border-2 border-deep-navy rounded-base font-headline text-label-md retro-btn"
              >
                PORTFOLIO ⇩
              </a>
            </div>
          </ScrollReveal>
        </div>
        </div>
      </ScrollReveal>
    </section>
  );
}
