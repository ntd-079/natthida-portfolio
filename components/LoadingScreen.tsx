"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import { playBeep } from "@/lib/sound";

const LOAD_DURATION_MS = 1400;

function PixelRunnerSprite({ step }: { step: boolean }) {
  return (
    <svg
      className="w-11 h-11 drop-shadow-[2px_2px_0_rgba(45,64,89,0.25)]"
      viewBox="0 0 16 16"
      shapeRendering="crispEdges"
      aria-hidden="true"
    >
      {/* Cap / Hair */}
      <rect x="4" y="1" width="7" height="2" fill="#EA5455" />
      <rect x="3" y="2" width="9" height="2" fill="#EA5455" />
      {/* Face */}
      <rect x="4" y="4" width="7" height="4" fill="#FFE0C2" />
      {/* Eye */}
      <rect x="9" y="5" width="1" height="2" fill="#2D4059" />
      {/* Shirt */}
      <rect x="4" y="8" width="7" height="4" fill="#2D4059" />
      <rect x="6" y="9" width="2" height="2" fill="#FFB830" />
      {/* Arms */}
      <rect x={step ? 3 : 2} y="8" width="2" height="3" fill="#2D4059" />
      <rect x={step ? 11 : 10} y="9" width="2" height="2" fill="#FFE0C2" />
      {/* Animated Running Legs */}
      {step ? (
        <>
          <rect x="4" y="12" width="2" height="3" fill="#2D4059" />
          <rect x="9" y="12" width="2" height="2" fill="#2D4059" />
          <rect x="10" y="13" width="2" height="2" fill="#EA5455" />
          <rect x="3" y="14" width="3" height="2" fill="#EA5455" />
        </>
      ) : (
        <>
          <rect x="5" y="12" width="2" height="2" fill="#2D4059" />
          <rect x="8" y="12" width="2" height="3" fill="#2D4059" />
          <rect x="4" y="13" width="2" height="2" fill="#EA5455" />
          <rect x="8" y="14" width="3" height="2" fill="#EA5455" />
        </>
      )}
    </svg>
  );
}

function PixelObstacle() {
  return (
    <svg
      className="w-8 h-9"
      viewBox="0 0 12 14"
      shapeRendering="crispEdges"
      aria-hidden="true"
    >
      {/* Retro Green Pixel Cactus / Pipe */}
      <rect x="4" y="1" width="4" height="13" fill="#306230" />
      <rect x="5" y="2" width="2" height="11" fill="#8BAC0F" />
      <rect x="1" y="5" width="3" height="3" fill="#306230" />
      <rect x="2" y="6" width="2" height="1" fill="#8BAC0F" />
      <rect x="8" y="4" width="3" height="3" fill="#306230" />
      <rect x="8" y="5" width="2" height="1" fill="#8BAC0F" />
    </svg>
  );
}

function PixelCoin() {
  return (
    <svg
      className="w-5 h-5"
      viewBox="0 0 10 10"
      shapeRendering="crispEdges"
      aria-hidden="true"
    >
      <rect x="3" y="1" width="4" height="8" fill="#2D4059" />
      <rect x="2" y="2" width="6" height="6" fill="#2D4059" />
      <rect x="3" y="2" width="4" height="6" fill="#FFB830" />
      <rect x="4" y="3" width="2" height="4" fill="#FFF3C4" />
    </svg>
  );
}

interface LoadingScreenProps {
  onFinish?: () => void;
}

export function LoadingScreen({ onFinish }: LoadingScreenProps) {
  const [progress, setProgress] = useState(0);
  const [step, setStep] = useState(false);
  const [fading, setFading] = useState(false);
  const [done, setDone] = useState(false);

  // Lock page scroll while loading screen is visible
  useEffect(() => {
    if (done) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = prevOverflow;
    };
  }, [done]);

  // Animate 2-frame running legs + smooth loading percentage
  useEffect(() => {
    const start = performance.now();
    let rafId = 0;

    const legTimer = window.setInterval(() => {
      setStep((s) => !s);
    }, 150);

    function tick(now: number) {
      const elapsed = now - start;
      const pct = Math.min(100, Math.round((elapsed / LOAD_DURATION_MS) * 100));
      setProgress(pct);

      if (pct < 100) {
        rafId = requestAnimationFrame(tick);
      } else {
        setFading(true);
        onFinish?.();
        window.setTimeout(() => setDone(true), 250);
      }
    }

    rafId = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(rafId);
      window.clearInterval(legTimer);
    };
  }, [onFinish]);

  function handleSkip() {
    playBeep(740, 0.06);
    setProgress(100);
    setFading(true);
    onFinish?.();
    window.setTimeout(() => setDone(true), 220);
  }

  if (done) return null;

  const statusText =
    progress < 40
      ? "LOADING WORLD 1..."
      : progress < 85
        ? "RUNNING TO PORTFOLIO..."
        : "STAGE READY!";

  return (
    <div
      role="status"
      aria-live="polite"
      aria-label="กำลังโหลดหน้าเว็บไซต์"
      className={`fixed inset-0 z-50 dot-matrix-bg flex items-center justify-center p-4 transition-opacity duration-250 ease-out ${
        fading ? "opacity-0 pointer-events-none" : "opacity-100"
      }`}
    >
      <div className="w-full max-w-lg bg-cream-surface border-4 border-deep-navy rounded-xl p-5 sm:p-7 retro-shadow-lg flex flex-col gap-5">
        {/* Console Boot Header */}
        <div className="flex items-center justify-between gap-3 pb-3 border-b-2 border-deep-navy">
          <div className="flex items-center gap-2.5">
            <Image
              src="/images/logo-icon.png"
              alt="NATTHIDA.SITE Logo"
              width={32}
              height={32}
              priority
              className="w-8 h-8 object-contain"
            />
            <span className="font-headline text-label-md text-deep-navy">
              NATTHIDA.SITE
            </span>
          </div>

          <button
            type="button"
            onClick={handleSkip}
            className="px-2.5 py-1 bg-pastel-green hover:bg-golden-yellow text-deep-navy border-2 border-deep-navy rounded-base font-headline text-label-sm transition-colors cursor-pointer"
          >
            SKIP ▸
          </button>
        </div>

        {/* Pixel Runner Game Screen */}
        <div className="bg-deep-navy p-3 rounded-lg border-2 border-deep-navy retro-shadow-sm">
          <div className="relative h-40 bg-pastel-green border-2 border-deep-navy rounded-base overflow-hidden lcd-scanlines">
            {/* Pixel Clouds */}
            <div
              className="absolute top-4 inset-x-0 animate-runner-cloud flex gap-24 opacity-80 pointer-events-none"
              aria-hidden="true"
            >
              <div className="w-12 h-4 shrink-0 bg-cream-surface border-2 border-deep-navy/40 rounded-sm" />
              <div className="w-16 h-5 shrink-0 bg-cream-surface border-2 border-deep-navy/40 rounded-sm mt-3" />
              <div className="w-10 h-4 shrink-0 bg-cream-surface border-2 border-deep-navy/40 rounded-sm" />
            </div>

            {/* Score / HUD Overlay */}
            <div className="absolute top-2.5 left-3 right-3 flex items-center justify-between font-headline text-label-sm text-deep-navy">
              <span>WORLD 1-1</span>
              <span className="tabular-nums">SCORE {String(progress * 10).padStart(4, "0")}</span>
            </div>

            {/* Pixel Runner Character (synced jump over obstacle) */}
            <div className="absolute bottom-7 left-[18%] z-10 animate-runner-jump">
              <PixelRunnerSprite step={step} />
            </div>

            {/* Incoming Obstacle + Floating Coin above it */}
            <div className="absolute bottom-7 inset-x-0 pointer-events-none animate-runner-obstacle">
              <div className="inline-flex flex-col items-center">
                <div className="mb-3">
                  <PixelCoin />
                </div>
                <PixelObstacle />
              </div>
            </div>

            {/* Scrolling Pixel Grass Ground */}
            <div
              className="absolute bottom-0 inset-x-0 h-7 bg-mint-screen border-t-[3px] border-deep-navy animate-runner-ground"
              style={{
                backgroundImage:
                  "repeating-linear-gradient(90deg, rgba(45,64,89,0.22) 0px, rgba(45,64,89,0.22) 12px, transparent 12px, transparent 24px)",
                backgroundSize: "48px 6px",
                backgroundRepeat: "repeat-x",
                backgroundPositionY: "4px",
              }}
              aria-hidden="true"
            />
          </div>
        </div>

        {/* Retro Loading Bar */}
        <div className="flex flex-col gap-2">
          <div className="flex items-center justify-between font-headline text-label-md text-deep-navy">
            <span>{statusText}</span>
            <span className="tabular-nums text-light-primary">{progress}%</span>
          </div>

          <div className="w-full h-5 bg-pastel-green border-2 border-deep-navy rounded-sm p-0.5 overflow-hidden">
            <div
              className="h-full bg-golden-yellow transition-[width] duration-75 ease-out"
              style={{
                width: `${progress}%`,
                backgroundImage:
                  "repeating-linear-gradient(90deg, transparent 0px, transparent 10px, rgba(45,64,89,0.16) 10px, rgba(45,64,89,0.16) 12px)",
              }}
            />
          </div>
        </div>
      </div>
    </div>
  );
}
