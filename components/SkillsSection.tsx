import { ScrollReveal } from "@/components/ScrollReveal";
import { SKILLS, type TechIconId } from "@/data/portfolio";

function TechLogo({ id }: { id: TechIconId }) {
  switch (id) {
    case "html":
      return (
        <svg className="w-9 h-9" viewBox="0 0 32 32" aria-hidden="true">
          <path fill="#E34F26" d="M5 3l2 22.5L16 29l9-3.5L27 3H5z" />
          <path fill="#EF652A" d="M16 5v21.8l7.3-2.8L25 5h-9z" />
          <path
            fill="#FFF"
            d="M16 14.3h-4.4l-.3-3.4H16V7.6H7.7l.9 10H16v-3.3zm0 8.5l-3.7-1-.2-2.6H9.2l.5 5.1 6.3 1.8v-3.3z"
          />
          <path
            fill="#EBEBEB"
            d="M16 14.3v3.3h4.1l-.4 4.2-3.7 1v3.3l6.3-1.8.9-10H16zm0-6.7v3.3h7.9l.3-3.3H16z"
          />
        </svg>
      );

    case "css":
      return (
        <svg className="w-9 h-9" viewBox="0 0 32 32" aria-hidden="true">
          <path fill="#1572B6" d="M5 3l2 22.5L16 29l9-3.5L27 3H5z" />
          <path fill="#33A9DC" d="M16 5v21.8l7.3-2.8L25 5h-9z" />
          <path
            fill="#FFF"
            d="M16 14.2H9.3l.3 3.3H16v-3.3zm0-6.6H8.7l.3 3.3H16V7.6zm0 15.2l-3.7-1-.2-2.6H8.8l.5 5.1 6.7 1.8v-3.3z"
          />
          <path
            fill="#EBEBEB"
            d="M16 14.2v3.3h4.1l-.4 4.3-3.7 1v3.3l6.3-1.8.9-10.1H16zm0-6.6v3.3h7.9l.3-3.3H16z"
          />
        </svg>
      );

    case "javascript":
      return (
        <svg className="w-9 h-9" viewBox="0 0 32 32" aria-hidden="true">
          <rect width="26" height="26" x="3" y="3" rx="4" fill="#F7DF1E" />
          <path
            fill="#2D4059"
            d="M14.7 23.2c0 2.3-1.4 3.4-3.4 3.4-1.8 0-2.9-.9-3.4-2l1.9-1.1c.4.7.7 1.2 1.5 1.2.7 0 1.2-.3 1.2-1.5V15h2.2v8.2zm6.4 3.4c-2.2 0-3.6-1-4.3-2.4l1.9-1.1c.5.8 1.1 1.4 2.3 1.4 1 0 1.6-.5 1.6-1.2 0-.8-.6-1.1-1.8-1.6l-.6-.3c-1.8-.8-3-1.7-3-3.7 0-1.9 1.4-3.3 3.6-3.3 1.6 0 2.7.5 3.5 2l-1.9 1.2c-.4-.7-.9-1-1.6-1-.7 0-1.2.4-1.2 1 0 .7.4 1 1.5 1.5l.6.3c2.1.9 3.3 1.8 3.3 3.9 0 2.2-1.7 3.3-3.9 3.3z"
          />
        </svg>
      );

    case "sql":
      return (
        <svg className="w-9 h-9" viewBox="0 0 32 32" aria-hidden="true">
          <ellipse cx="16" cy="8" rx="10.5" ry="4" fill="#38BDF8" />
          <path
            fill="#0284C7"
            d="M5.5 8v5.5c0 2.2 4.7 4 10.5 4s10.5-1.8 10.5-4V8c0 2.2-4.7 4-10.5 4S5.5 10.2 5.5 8z"
          />
          <path
            fill="#0369A1"
            d="M5.5 13.5V19c0 2.2 4.7 4 10.5 4s10.5-1.8 10.5-4v-5.5c0 2.2-4.7 4-10.5 4s-10.5-1.8-10.5-4z"
          />
          <path
            fill="#075985"
            d="M5.5 19v5c0 2.2 4.7 4 10.5 4s10.5-1.8 10.5-4v-5c0 2.2-4.7 4-10.5 4S5.5 21.2 5.5 19z"
          />
          <text
            x="16"
            y="20.6"
            textAnchor="middle"
            fill="#FFFFFF"
            fontSize="7"
            fontWeight="800"
            fontFamily="monospace"
          >
            SQL
          </text>
        </svg>
      );

    case "nodejs":
      return (
        <svg className="w-9 h-9" viewBox="0 0 32 32" aria-hidden="true">
          <path
            fill="#5FA04E"
            d="M16 2.8L4.5 9.4v13.2L16 29.2l11.5-6.6V9.4L16 2.8z"
          />
          <path
            fill="#3E7B33"
            d="M16 2.8v26.4l11.5-6.6V9.4L16 2.8z"
            opacity="0.35"
          />
          <path
            fill="#FFFFFF"
            d="M14.7 19.6c0 1.4-.7 2.2-2 2.2-1 0-1.6-.5-2-1.2l1.2-.7c.2.4.4.7.9.7.4 0 .7-.2.7-.9v-6h1.2v5.9zm4.9 2.2c-1.5 0-2.5-.7-2.9-1.6l1.2-.7c.3.5.7.9 1.6.9.7 0 1.1-.3 1.1-.8 0-.5-.4-.7-1.2-1.1l-.4-.2c-1.2-.5-2-1.1-2-2.4 0-1.3.9-2.2 2.4-2.2 1 0 1.8.4 2.3 1.3l-1.2.8c-.3-.5-.6-.7-1.1-.7-.5 0-.8.3-.8.7 0 .5.3.7 1 1l.4.2c1.4.6 2.2 1.2 2.2 2.6 0 1.5-1.1 2.2-2.6 2.2z"
          />
        </svg>
      );

    case "docker":
      return (
        <svg className="w-9 h-9" viewBox="0 0 32 32" aria-hidden="true">
          {/* Containers */}
          <g fill="#2496ED">
            <rect x="7" y="13" width="3.2" height="2.8" rx="0.4" />
            <rect x="10.8" y="13" width="3.2" height="2.8" rx="0.4" />
            <rect x="14.6" y="13" width="3.2" height="2.8" rx="0.4" />
            <rect x="18.4" y="13" width="3.2" height="2.8" rx="0.4" />
            <rect x="10.8" y="9.6" width="3.2" height="2.8" rx="0.4" />
            <rect x="14.6" y="9.6" width="3.2" height="2.8" rx="0.4" />
            <rect x="18.4" y="9.6" width="3.2" height="2.8" rx="0.4" />
            <rect x="14.6" y="6.2" width="3.2" height="2.8" rx="0.4" />
          </g>
          {/* Whale Body */}
          <path
            fill="#1D79C2"
            d="M29.4 15.8c-.6-.4-2-.6-3.1-.4-.1-1.1-.8-2.1-1.7-2.8l-.6-.4-.4.6c-.5.8-.7 2-.5 3-.4.2-1.1.5-2.1.5H3.5c-.3 2.5.4 5.7 2.4 7.7 1.8 1.9 4.5 2.8 7.9 2.8 6.5 0 11.4-3 13.7-8.4.9 0 2.8 0 3.7-1.9l.2-.4-.6-.3z"
          />
          {/* Eye */}
          <circle cx="21.5" cy="20.4" r="1.1" fill="#FFFFFF" />
        </svg>
      );

    case "mysql":
      return (
        <svg className="w-9 h-9" viewBox="0 0 32 32" aria-hidden="true">
          <rect x="3" y="4" width="26" height="24" rx="5" fill="#00758F" />
          {/* Stylized Dolphin Arc */}
          <path
            fill="none"
            stroke="#F29111"
            strokeWidth="2.2"
            strokeLinecap="round"
            strokeLinejoin="round"
            d="M8.5 14.5c2.2-4.8 8.3-6.5 12.6-3.7 1.4.9 2.3 2.3 2.6 3.7m-9.2-5.4l1.3-2.3 2 1.8"
          />
          <circle cx="19.6" cy="11.2" r="0.9" fill="#FFFFFF" />
          {/* MySQL Label */}
          <text
            x="16"
            y="22.8"
            textAnchor="middle"
            fill="#FFFFFF"
            fontSize="7.2"
            fontWeight="800"
            fontFamily="sans-serif"
          >
            MySQL
          </text>
        </svg>
      );

    case "supabase":
      return (
        <svg className="w-9 h-9" viewBox="0 0 32 32" aria-hidden="true">
          <path
            fill="#249361"
            d="M17.8 27.6c-.7.9-2.1.4-2.1-.7V16.7h9.8c1.3 0 2 1.5 1.2 2.5l-8.9 8.4z"
          />
          <path
            fill="#3ECF8E"
            d="M14.2 4.4c.7-.9 2.1-.4 2.1.7v10.2H6.5c-1.3 0-2-1.5-1.2-2.5l8.9-8.4z"
          />
          <path
            fill="#3ECF8E"
            d="M17.8 27.6c-.7.9-2.1.4-2.1-.7V15.3h9.8c1.3 0 2 1.5 1.2 2.5l-8.9 9.8z"
            opacity="0.85"
          />
        </svg>
      );

    case "mongodb":
      return (
        <svg className="w-9 h-9" viewBox="0 0 32 32" aria-hidden="true">
          {/* Left half of leaf */}
          <path
            fill="#47A248"
            d="M16 3.5c-2.5 3.6-7.2 8.2-7.2 14.3 0 4.4 2.8 7.6 6.5 8.8l.7-23.1z"
          />
          {/* Right half of leaf */}
          <path
            fill="#3F8E40"
            d="M16 3.5c2.5 3.6 7.2 8.2 7.2 14.3 0 4.4-2.8 7.6-6.5 8.8L16 3.5z"
          />
          {/* Center vein & stem */}
          <path
            fill="#B8C4C2"
            d="M15.4 25.2h1.2v4.1h-1.2z"
          />
          <path
            fill="#E8F5E9"
            d="M15.6 10.5h.8v14.8h-.8z"
            opacity="0.7"
          />
        </svg>
      );

    case "git":
      return (
        <svg className="w-9 h-9" viewBox="0 0 32 32" aria-hidden="true">
          <rect
            x="6.8"
            y="6.8"
            width="18.4"
            height="18.4"
            rx="2.6"
            fill="#F05032"
            transform="rotate(45 16 16)"
          />
          <path
            fill="none"
            stroke="#FFFFFF"
            strokeWidth="2.1"
            strokeLinecap="round"
            d="M12.4 8.8l3.6 3.6m0 0v8.2m0-8.2l4.2 4.2"
          />
          <circle cx="16" cy="12.4" r="2.1" fill="#FFFFFF" />
          <circle cx="16" cy="20.8" r="2.1" fill="#FFFFFF" />
          <circle cx="20.4" cy="16.6" r="2.1" fill="#FFFFFF" />
        </svg>
      );

    case "react":
      return (
        <svg className="w-9 h-9" viewBox="0 0 32 32" aria-hidden="true">
          <circle cx="16" cy="16" r="2.6" fill="#087EA4" />
          <g fill="none" stroke="#087EA4" strokeWidth="1.7">
            <ellipse cx="16" cy="16" rx="12" ry="4.7" />
            <ellipse cx="16" cy="16" rx="12" ry="4.7" transform="rotate(60 16 16)" />
            <ellipse cx="16" cy="16" rx="12" ry="4.7" transform="rotate(120 16 16)" />
          </g>
        </svg>
      );

    case "nextjs":
      return (
        <svg className="w-9 h-9" viewBox="0 0 32 32" aria-hidden="true">
          <circle cx="16" cy="16" r="13" fill="#2D4059" />
          <path
            fill="#FFFFFF"
            d="M12.3 10.5h-1.8v11h1.8v-7.8l7.9 10.2c.5-.3 1-.7 1.4-1.1l-9.3-12.3zm7.4 0v7.1l1.8 2.3v-9.4h-1.8z"
          />
        </svg>
      );

    case "tailwind":
      return (
        <svg className="w-9 h-9" viewBox="0 0 32 32" aria-hidden="true">
          <path
            fill="#06B6D4"
            d="M16 7.5c-3.7 0-6 1.8-7 5.5 1.4-1.8 3-2.5 4.9-2 1.1.3 1.8 1 2.7 1.9 1.4 1.4 3 3 6.4 3 3.7 0 6-1.8 7-5.5-1.4 1.8-3 2.5-4.9 2-1.1-.3-1.8-1-2.7-1.9-1.4-1.4-3-3-6.4-3zM9 16c-3.7 0-6 1.8-7 5.5 1.4-1.8 3-2.5 4.9-2 1.1.3 1.8 1 2.7 1.9 1.4 1.4 3 3 6.4 3 3.7 0 6-1.8 7-5.5-1.4 1.8-3 2.5-4.9 2-1.1-.3-1.8-1-2.7-1.9-1.4-1.4-3-3-6.4-3z"
          />
        </svg>
      );

    case "github":
      return (
        <svg className="w-9 h-9" viewBox="0 0 24 24" fill="#2D4059" aria-hidden="true">
          <path d="M12 2C6.48 2 2 6.58 2 12.26C2 16.8 4.87 20.64 8.84 22C9.34 22.09 9.52 21.78 9.52 21.51C9.52 21.27 9.51 20.48 9.51 19.63C7 20.1 6.35 19 6.15 18.43C6.04 18.14 5.55 17.24 5.12 17C4.77 16.81 4.27 16.34 5.11 16.33C5.9 16.32 6.46 17.07 6.65 17.38C7.55 18.92 8.99 18.49 9.56 18.22C9.65 17.56 9.91 17.11 10.2 16.85C7.98 16.59 5.66 15.72 5.66 11.82C5.66 10.71 6.05 9.79 6.69 9.08C6.59 8.82 6.24 7.77 6.79 6.36C6.79 6.36 7.63 6.09 9.54 7.41C10.34 7.18 11.19 7.07 12.04 7.07C12.89 7.07 13.74 7.18 14.54 7.41C16.45 6.08 17.29 6.36 17.29 6.36C17.84 7.77 17.49 8.82 17.39 9.08C18.03 9.79 18.42 10.7 18.42 11.82C18.42 15.73 16.09 16.59 13.86 16.85C14.22 17.17 14.53 17.78 14.53 18.74C14.53 20.11 14.52 21.21 14.52 21.51C14.52 21.78 14.7 22.1 15.2 22C19.15 20.64 22 16.79 22 12.26C22 6.58 17.52 2 12 2Z" />
        </svg>
      );

    case "postgresql":
      return (
        <svg className="w-9 h-9" viewBox="0 0 32 32" aria-hidden="true">
          {/* PostgreSQL Elephant Head */}
          <path
            fill="#336791"
            d="M23.6 5.2c-2.2-1.1-5-.8-6.9.2-1.8-.9-4.5-1.2-6.8-.1C6.2 7 4.4 11.2 5.3 15.8c.6 3.2 2.4 5.4 4.8 5.9.8.2 1.6.1 2.2-.2.5 1.8 1.5 3.6 2.9 4.5.7.4 1.3.1 1.4-.5.1-.7-.2-1.6-.4-2.5 1.3.3 2.5 0 3.3-.8 1.3.5 2.5.4 3.4-.3 1.9-1.5 3.5-5.6 3.7-9.6.2-3.4-.8-6-3-7.1z"
          />
          {/* Ears & Trunk Detail */}
          <path
            fill="none"
            stroke="#FFFFFF"
            strokeWidth="1.4"
            strokeLinecap="round"
            strokeLinejoin="round"
            d="M10.8 10.2c-2.3.5-3.4 3-2.9 5.7.4 2.1 1.8 3.6 3.4 3.4 1.2-.2 1.8-1.5 1.9-3.1m9.5-6c1.9.7 2.8 3.2 2.2 6.2-.5 2.3-1.8 4.1-3.3 4.1m-4.8-7.4c-.1 3.7-.3 7.8.4 10.3.3 1.1 1.4 1.8 2.4 1.2.8-.5 1-1.6.6-2.4"
          />
          {/* Eye */}
          <circle cx="19.3" cy="12.2" r="1.1" fill="#FFFFFF" />
          <circle cx="19.5" cy="12.2" r="0.5" fill="#2D4059" />
        </svg>
      );
  }
}

export function SkillsSection() {
  return (
    <section id="skills" className="flex flex-col gap-6">
      <ScrollReveal direction="up">
        <div className="inline-flex items-center gap-3 px-4 py-2 bg-cream-surface border-2 border-deep-navy rounded-md retro-shadow-sm self-start">
          <svg
            className="w-6 h-6 text-golden-yellow shrink-0"
            viewBox="0 0 24 24"
            fill="currentColor"
            stroke="#2D4059"
            strokeWidth="1.5"
            aria-hidden="true"
          >
            <path d="M8 4h8v3h3v13H5V7h3V4zm2 2v1h4V6h-4zm-3 5v3h10v-3H7z" />
          </svg>
          <h2 className="font-headline text-headline-md text-deep-navy">
            TECH &amp; TOOL
          </h2>
        </div>
      </ScrollReveal>

      {/* Clean Logo + Name Tech Grid */}
      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-4 items-stretch">
        {SKILLS.map((skill, index) => (
          <ScrollReveal
            key={skill.id}
            direction="scale"
            delay={index * 60}
            className="h-full"
          >
            <div className="group h-full bg-cream-surface hover:bg-pastel-green/45 border-2 border-deep-navy rounded-md p-4 retro-card-lift flex flex-col items-center justify-center gap-3 text-center cursor-default">
              <div className="w-14 h-14 bg-pastel-green group-hover:bg-golden-yellow/35 border-2 border-deep-navy rounded-base flex items-center justify-center shrink-0 transition-all duration-200 ease-out group-hover:scale-110 group-hover:-rotate-3">
                <TechLogo id={skill.id} />
              </div>
              <h3 className="font-headline text-label-md text-deep-navy group-hover:text-light-primary transition-colors duration-200">
                {skill.name}
              </h3>
            </div>
          </ScrollReveal>
        ))}
      </div>
    </section>
  );
}
