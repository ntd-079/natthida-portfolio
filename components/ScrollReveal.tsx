"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";

type RevealDirection = "up" | "left" | "right" | "scale";

interface ScrollRevealProps {
  children: ReactNode;
  className?: string;
  delay?: number;
  direction?: RevealDirection;
  /** Optional external trigger (e.g., wait until LoadingScreen finishes) */
  ready?: boolean;
}

const HIDDEN_TRANSFORMS: Record<RevealDirection, string> = {
  up: "translate-y-7 opacity-0",
  left: "-translate-x-7 opacity-0",
  right: "translate-x-7 opacity-0",
  scale: "translate-y-4 scale-95 opacity-0",
};

export function ScrollReveal({
  children,
  className = "",
  delay = 0,
  direction = "up",
  ready = true,
}: ScrollRevealProps) {
  const ref = useRef<HTMLDivElement>(null);
  const [inView, setInView] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setInView(true);
          observer.unobserve(el);
        }
      },
      { threshold: 0.12, rootMargin: "0px 0px -36px 0px" }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  const visible = ready && inView;

  return (
    <div
      ref={ref}
      style={{ transitionDelay: visible ? `${delay}ms` : "0ms" }}
      className={`scroll-reveal transition-all duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] will-change-transform ${
        visible
          ? "translate-x-0 translate-y-0 scale-100 opacity-100"
          : HIDDEN_TRANSFORMS[direction]
      } ${className}`}
    >
      {children}
    </div>
  );
}
