"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import { NAV_ITEMS, RESUME_URL, type NavItem } from "@/data/portfolio";
import { playBeep } from "@/lib/sound";

const SECTION_LINKS = NAV_ITEMS.filter(
  (item): item is NavItem & { href: string } => Boolean(item.href)
);

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [activeHref, setActiveHref] = useState("#about");

  useEffect(() => {
    let rafId = 0;

    function updateScrollState() {
      const y = window.scrollY;
      setScrolled(y > 12);

      const scrollable =
        document.documentElement.scrollHeight - window.innerHeight;

      // Highlight Contact when scrolled to the bottom of the page
      if (scrollable > 0 && y >= scrollable - 24) {
        setActiveHref("#contact");
        return;
      }

      const offset = y + 140;
      let current = SECTION_LINKS[0]?.href ?? "#about";
      for (const item of SECTION_LINKS) {
        const el = document.querySelector<HTMLElement>(item.href);
        if (el && el.offsetTop <= offset) {
          current = item.href;
        }
      }
      setActiveHref(current);
    }

    function handleScroll() {
      cancelAnimationFrame(rafId);
      rafId = requestAnimationFrame(updateScrollState);
    }

    updateScrollState();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  return (
    <header
      className={`sticky top-0 z-40 border-b-[3px] border-deep-navy transition-all duration-300 ease-out ${
        scrolled
          ? "bg-cream-surface/95 backdrop-blur-md shadow-[0_6px_16px_rgba(45,64,89,0.12)]"
          : "bg-cream-surface"
      }`}
    >
      <div
        className={`max-w-[1200px] mx-auto px-4 lg:px-6 flex items-center justify-between gap-4 transition-[padding] duration-300 ease-out ${
          scrolled ? "py-2.5" : "py-3.5"
        }`}
      >
        {/* Brand Logo & Site Name */}
        <a
          href="#top"
          aria-label="กลับไปด้านบน (NATTHIDA.SITE)"
          className="inline-flex items-center gap-2.5 shrink-0 group"
        >
          <Image
            src="/images/logo-icon.png"
            alt="Aunda Logo"
            width={40}
            height={40}
            priority
            className="w-9 h-9 sm:w-10 sm:h-10 object-contain transition-transform duration-200 ease-out group-hover:-translate-y-0.5 group-hover:scale-105"
          />
          <span className="font-headline text-label-md sm:text-label-lg text-deep-navy whitespace-nowrap group-hover:text-light-primary transition-colors duration-200">
            NATTHIDA.SITE
          </span>
        </a>

        {/* Main Navigation: About | Resume | Portfolios | Contact */}
        <nav
          aria-label="เมนูหลัก"
          className="flex items-center justify-end gap-2 min-w-0 overflow-x-auto no-scrollbar py-1 -my-1 px-0.5"
        >
          {NAV_ITEMS.map((item) => {
            if (item.href) {
              const isActive = activeHref === item.href;
              return (
                <a
                  key={item.label}
                  href={item.href}
                  onClick={() => {
                    setActiveHref(item.href!);
                    playBeep(560, 0.04);
                  }}
                  aria-current={isActive ? "location" : undefined}
                  className={`shrink-0 whitespace-nowrap px-3 sm:px-3.5 py-1.5 border-2 border-deep-navy rounded-base font-headline text-[11px] sm:text-label-md leading-4 text-deep-navy transition-all duration-200 ease-out ${
                    isActive
                      ? "bg-golden-yellow -translate-y-0.5 shadow-[2px_2px_0px_#2D4059]"
                      : "bg-pastel-green/80 hover:bg-golden-yellow/80 hover:-translate-y-0.5 hover:shadow-[2px_2px_0px_#2D4059]"
                  }`}
                >
                  {item.label}
                </a>
              );
            }

            return (
              <a
                key={item.label}
                href={RESUME_URL}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => playBeep(587, 0.07)}
                className="shrink-0 whitespace-nowrap px-3 sm:px-3.5 py-1.5 bg-pastel-green/80 hover:bg-golden-yellow/80 hover:-translate-y-0.5 hover:shadow-[2px_2px_0px_#2D4059] border-2 border-deep-navy rounded-base font-headline text-[11px] sm:text-label-md leading-4 text-deep-navy transition-all duration-200 ease-out cursor-pointer"
              >
                {item.label}
              </a>
            );
          })}
        </nav>
      </div>
    </header>
  );
}
