"use client";

import { useCallback, useEffect, useState } from "react";
import { Footer } from "@/components/Footer";
import { HeroConsole } from "@/components/HeroConsole";
import { LoadingScreen } from "@/components/LoadingScreen";
import { Navbar } from "@/components/Navbar";
import { ProjectsSection } from "@/components/ProjectsSection";
import { RetroModal, type ModalState } from "@/components/RetroModal";
import { SkillsSection } from "@/components/SkillsSection";
import { playBeep } from "@/lib/sound";

export function PortfolioPage() {
  const [modal, setModal] = useState<ModalState>(null);
  const [introReady, setIntroReady] = useState(false);

  const handleLoadingFinish = useCallback(() => {
    setIntroReady(true);
  }, []);

  const openResumeModal = useCallback(() => {
    playBeep(587, 0.07);
    setModal({ type: "resume" });
  }, []);

  const openProjectModal = useCallback((title: string, tag: string) => {
    playBeep(740, 0.08);
    setModal({ type: "project", title, tag });
  }, []);

  const closeModal = useCallback(() => {
    setModal(null);
  }, []);

  // Keyboard shortcuts: [A] -> Projects, [B] -> Resume, [Escape] -> Close modal
  useEffect(() => {
    function handleKeyDown(e: KeyboardEvent) {
      const tag = document.activeElement?.tagName;
      if (tag === "INPUT" || tag === "TEXTAREA") return;

      if (e.key === "Escape") {
        closeModal();
      } else if (e.key.toLowerCase() === "a") {
        playBeep(660, 0.07);
        document.getElementById("stages")?.scrollIntoView({ behavior: "smooth" });
      } else if (e.key.toLowerCase() === "b") {
        openResumeModal();
      }
    }

    document.addEventListener("keydown", handleKeyDown);
    return () => document.removeEventListener("keydown", handleKeyDown);
  }, [closeModal, openResumeModal]);

  return (
    <>
      <LoadingScreen onFinish={handleLoadingFinish} />
      <Navbar onOpenResume={openResumeModal} />

      <main
        id="top"
        className="flex-1 w-full max-w-[1200px] mx-auto px-4 lg:px-6 py-10 flex flex-col gap-16 overflow-x-clip"
      >
        <HeroConsole onOpenResume={openResumeModal} ready={introReady} />
        <ProjectsSection onSelectProject={openProjectModal} />
        <SkillsSection />
      </main>

      <Footer onOpenResume={openResumeModal} />

      <RetroModal modal={modal} onClose={closeModal} />
    </>
  );
}
