"use client";

import Image from "next/image";
import { ScrollReveal } from "@/components/ScrollReveal";
import {
  FOOTER_CONTACTS,
  FOOTER_SOCIALS,
  NAV_ITEMS,
  RESUME_URL,
  type FooterSocialItem,
} from "@/data/portfolio";
import { playBeep } from "@/lib/sound";

function SocialIcon({ name }: { name: FooterSocialItem["name"] }) {
  if (name === "Facebook") {
    return (
      <svg className="w-5 h-5" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
        <path d="M13.5 21v-7.5h2.5l.4-3h-2.9V8.6c0-.9.3-1.5 1.5-1.5h1.6V4.4c-.3 0-1.2-.1-2.3-.1-2.3 0-3.8 1.4-3.8 4v2.2H8v3h2.5V21h3z" />
      </svg>
    );
  }

  if (name === "LinkedIn") {
    return (
      <svg className="w-5 h-5" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
        <path d="M6.94 8.5H3.56V19.5H6.94V8.5ZM5.25 3.5C4.14 3.5 3.25 4.39 3.25 5.5C3.25 6.6 4.14 7.5 5.25 7.5C6.35 7.5 7.25 6.6 7.25 5.5C7.25 4.39 6.35 3.5 5.25 3.5ZM20.44 13.02C20.44 9.88 18.76 8.22 16.16 8.22C14.37 8.22 13.48 9.2 13.02 9.93V8.5H9.65C9.7 9.48 9.65 19.5 9.65 19.5H13.02V13.36C13.02 13.02 13.05 12.69 13.15 12.45C13.42 11.78 14.03 11.09 15.07 11.09C16.41 11.09 17.06 12.11 17.06 13.6V19.5H20.44V13.02Z" />
      </svg>
    );
  }

  return (
    <svg className="w-5 h-5" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M12 2C6.48 2 2 6.58 2 12.26C2 16.8 4.87 20.64 8.84 22C9.34 22.09 9.52 21.78 9.52 21.51C9.52 21.27 9.51 20.48 9.51 19.63C7 20.1 6.35 19 6.15 18.43C6.04 18.14 5.55 17.24 5.12 17C4.77 16.81 4.27 16.34 5.11 16.33C5.9 16.32 6.46 17.07 6.65 17.38C7.55 18.92 8.99 18.49 9.56 18.22C9.65 17.56 9.91 17.11 10.2 16.85C7.98 16.59 5.66 15.72 5.66 11.82C5.66 10.71 6.05 9.79 6.69 9.08C6.59 8.82 6.24 7.77 6.79 6.36C6.79 6.36 7.63 6.09 9.54 7.41C10.34 7.18 11.19 7.07 12.04 7.07C12.89 7.07 13.74 7.18 14.54 7.41C16.45 6.08 17.29 6.36 17.29 6.36C17.84 7.77 17.49 8.82 17.39 9.08C18.03 9.79 18.42 10.7 18.42 11.82C18.42 15.73 16.09 16.59 13.86 16.85C14.22 17.17 14.53 17.78 14.53 18.74C14.53 20.11 14.52 21.21 14.52 21.51C14.52 21.78 14.7 22.1 15.2 22C19.15 20.64 22 16.79 22 12.26C22 6.58 17.52 2 12 2Z" />
    </svg>
  );
}

export function Footer() {
  return (
    <footer id="contact" className="mt-auto w-full scroll-mt-20">
      {/* Stepped Pixel Grass Silhouette */}
      <div className="w-full overflow-hidden leading-none" aria-hidden="true">
        <svg
          className="w-full h-10 md:h-12 block"
          preserveAspectRatio="none"
          viewBox="0 0 1200 48"
        >
          <path
            d="M0,48 L0,24 L60,24 L60,16 L140,16 L140,28 L240,28 L240,12 L340,12 L340,24 L460,24 L460,18 L580,18 L580,28 L700,28 L700,10 L820,10 L820,24 L940,24 L940,16 L1080,16 L1080,26 L1200,26 L1200,48 Z"
            fill="#8BAC0F"
            stroke="#2D4059"
            strokeWidth="3"
          />
        </svg>
      </div>

      <div className="bg-deep-navy text-cream-surface pt-10 pb-8 px-4 lg:px-6">
        <div className="max-w-[1200px] mx-auto flex flex-col gap-8">
          {/* Contact Columns: Find us | Call us | Mail us */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 pb-8 border-b-2 border-cream-surface/20">
            {FOOTER_CONTACTS.map((item, index) => (
              <ScrollReveal key={item.label} direction="up" delay={index * 90}>
                <div className="group flex items-start gap-4 p-2 -m-2 rounded-md transition-colors duration-200 hover:bg-cream-surface/5">
                  <div className="w-11 h-11 shrink-0 bg-golden-yellow text-deep-navy border-2 border-cream-surface rounded-base flex items-center justify-center transition-transform duration-200 ease-out group-hover:-translate-y-0.5 group-hover:scale-105">
                    <span
                      className="material-symbols-outlined text-xl"
                      aria-hidden="true"
                    >
                      {item.icon}
                    </span>
                  </div>

                  <div className="flex flex-col gap-1 min-w-0">
                    <h2 className="font-headline text-label-lg text-golden-yellow">
                      {item.label}
                    </h2>
                    {item.href ? (
                      <a
                        href={item.href}
                        className="font-body text-body-md text-cream-surface/90 hover:text-golden-yellow transition-colors break-all"
                      >
                        {item.value}
                      </a>
                    ) : (
                      <p className="font-body text-body-md text-cream-surface/90 text-pretty">
                        {item.value}
                      </p>
                    )}
                  </div>
                </div>
              </ScrollReveal>
            ))}
          </div>

          {/* Bottom Grid: Brand & Socials | Useful Links | Back to Top */}
          <ScrollReveal direction="up" delay={140}>
            <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-start">
            {/* Brand + Social Icons */}
            <div className="md:col-span-5 flex flex-col gap-3">
              <a
                href="#top"
                className="inline-flex items-center gap-2.5 self-start group"
              >
                <Image
                  src="/images/logo-icon.png"
                  alt="NATTHIDA.SITE Logo"
                  width={40}
                  height={40}
                  className="w-10 h-10 object-contain transition-transform duration-200 ease-out group-hover:-translate-y-0.5 group-hover:scale-105"
                />
                <span className="font-headline text-label-lg text-cream-surface group-hover:text-golden-yellow transition-colors">
                  NATTHIDA.SITE
                </span>
              </a>

              <p className="font-body text-body-sm text-cream-surface/85 text-pretty">
                Follow my social media for the latest projects and articles.
              </p>

              <div className="flex items-center gap-3 pt-1">
                {FOOTER_SOCIALS.map((social) => (
                  <a
                    key={social.name}
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={social.name}
                    title={social.name}
                    className="w-10 h-10 inline-flex items-center justify-center bg-cream-surface text-deep-navy hover:bg-golden-yellow border-2 border-cream-surface rounded-base transition-all duration-200 ease-out hover:-translate-y-0.5"
                  >
                    <SocialIcon name={social.name} />
                  </a>
                ))}
              </div>
            </div>

            {/* Useful Links */}
            <nav
              aria-label="Useful Links"
              className="md:col-span-4 flex flex-col gap-3"
            >
              <h3 className="font-headline text-label-lg text-golden-yellow">
                Useful Links
              </h3>
              <ul className="grid grid-cols-2 gap-x-6 gap-y-2.5">
                {NAV_ITEMS.map((item) => (
                  <li key={item.label}>
                    {item.href ? (
                      <a
                        href={item.href}
                        onClick={() => playBeep(560, 0.04)}
                        className="inline-flex items-center gap-1.5 font-headline text-label-md text-cream-surface/90 hover:text-golden-yellow transition-colors"
                      >
                        <span className="text-golden-yellow" aria-hidden="true">
                          ▸
                        </span>
                        <span>{item.label}</span>
                      </a>
                    ) : (
                      <a
                        href={RESUME_URL}
                        target="_blank"
                        rel="noopener noreferrer"
                        onClick={() => playBeep(587, 0.07)}
                        className="inline-flex items-center gap-1.5 font-headline text-label-md text-cream-surface/90 hover:text-golden-yellow transition-colors cursor-pointer"
                      >
                        <span className="text-golden-yellow" aria-hidden="true">
                          ▸
                        </span>
                        <span>{item.label}</span>
                      </a>
                    )}
                  </li>
                ))}
              </ul>
            </nav>

            {/* Back to Top */}
            <div className="md:col-span-3 flex md:justify-end md:self-end">
              <a
                href="#top"
                className="inline-flex items-center gap-2 px-3.5 py-1.5 bg-golden-yellow text-deep-navy border-2 border-cream-surface rounded-base font-headline text-label-md hover:bg-cream-surface transition-colors shrink-0"
              >
                PRESS START TO TOP ▲
              </a>
            </div>
            </div>
          </ScrollReveal>
        </div>
      </div>
    </footer>
  );
}
