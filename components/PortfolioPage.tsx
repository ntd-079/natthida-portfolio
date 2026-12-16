"use client";

import { useCallback, useEffect, useState } from "react";
import { Footer } from "@/components/Footer";
import { HeroConsole } from "@/components/HeroConsole";
import { LoadingScreen } from "@/components/LoadingScreen";
import { Navbar } from "@/components/Navbar";
import { ProjectsSection } from "@/components/ProjectsSection";
import { SkillsSection } from "@/components/SkillsSection";
import { RESUME_URL } from "@/data/portfolio";
import { playBeep } from "@/lib/sound";

export function PortfolioPage() {
  const [introReady, setIntroReady] = useState(false);

  const handleLoadingFinish = useCallback(() => {
    setIntroReady(true);
  }, []);

  // Keyboard shortcuts: [A] -> Projects, [B] -> Open Resume PDF
  useEffect(() => {
    function handleKeyDown(e: KeyboardEvent) {
      const tag = document.activeElement?.tagName;
      if (tag === "INPUT" || tag === "TEXTAREA") return;

      if (e.key.toLowerCase() === "a") {
        playBeep(660, 0.07);
        document.getElementById("stages")?.scrollIntoView({ behavior: "smooth" });
      } else if (e.key.toLowerCase() === "b") {
        playBeep(587, 0.07);
        window.open(RESUME_URL, "_blank", "noopener,noreferrer");
      }
    }

    document.addEventListener("keydown", handleKeyDown);
    return () => document.removeEventListener("keydown", handleKeyDown);
  }, []);

  return (
    <>
      <LoadingScreen onFinish={handleLoadingFinish} />
      <Navbar />

      <main
        id="top"
        className="flex-1 w-full max-w-[1200px] mx-auto px-4 lg:px-6 py-10 flex flex-col gap-16 overflow-x-clip"
      >
        <HeroConsole ready={introReady} />
        <ProjectsSection />
        <SkillsSection />
      </main>

      <Footer />
    </>
  );
}
