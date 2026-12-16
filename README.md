# Natthida Kueaprajong — Personal Portfolio

Personal developer portfolio website of **Natthida Kueaprajong (Aunda)**, a 3rd-year Computer Engineering student at King Mongkut's Institute of Technology Ladkrabang (KMITL), Prince of Chumphon Campus.

Built with **Next.js 16**, **React 19**, **TypeScript**, and **Tailwind CSS** to showcase my full-stack web development projects, technical skills, and contact information.

---

## Features

- **Profile & Introduction Section:** Personal overview, profile photo preview, and quick actions to view resume or jump to projects.
- **Featured Projects Showcase:** Project cards with screenshots, summaries, and technology tags for key full-stack applications.
- **Tech & Tools Section:** Clean visual grid featuring 15 core technologies and tools with custom SVG icons.
- **Responsive Navigation & Smooth Interactions:** Sticky navigation bar with active section tracking, scroll-reveal animations, and mobile-friendly layout.
- **Contact Footer:** Direct links to email, phone, location, LinkedIn, and Facebook.

---

## Featured Projects

1. **Project DormHub** — *Dormitory Comparison and Booking Platform (KMITL Prince of Chumphon)*  
   Web application for discovering, comparing, and booking university dormitories with a landlord dashboard for managing listings, room availability, and booking requests.  
   `HTML/CSS` `Next.js 14` `Node.js` `JavaScript` `PostgreSQL`

2. **Project To-Do List**  
   Full-stack task management web application supporting task creation, prioritization, due dates, daily completion tracking, task history, JWT authentication, and cloud database storage.  
   `HTML5` `CSS3` `JavaScript` `Tailwind CSS` `Node.js` `Express.js` `Supabase`

3. **CE04 Cashflow** — *Class Fund Management Web App*  
   Web application for tracking income/expenses with slip uploads, per-student payment tracking, Excel import/export, and automated payment sync via Google Forms.  
   `Next.js 16` `React 19` `TypeScript` `Tailwind CSS` `Supabase (PostgreSQL & Storage)` `SheetJS (xlsx)` `Google Apps Script`

---

## Tech Stack

- **Framework:** [Next.js 16](https://nextjs.org/) (App Router & Turbopack)
- **UI Library:** [React 19](https://react.dev/)
- **Language:** [TypeScript](https://www.typescriptlang.org/)
- **Styling:** [Tailwind CSS v4](https://tailwindcss.com/)
- **Typography:** Chakra Petch, IBM Plex Sans Thai, JetBrains Mono (`next/font/google`)
- **Linting:** ESLint (`eslint-config-next`)

---

## Project Structure

```text
my-portfolio/
├── app/
│   ├── globals.css          # Global styles and Tailwind theme tokens
│   ├── layout.tsx           # Root layout, fonts, and metadata
│   └── page.tsx             # Home page entry
├── components/
│   ├── Footer.tsx           # Contact info, social links, and useful links
│   ├── HeroConsole.tsx      # Hero profile and introduction section
│   ├── LoadingScreen.tsx    # Initial loading transition
│   ├── Navbar.tsx           # Sticky navigation bar with scroll spy
│   ├── PortfolioPage.tsx    # Main client page wrapper
│   ├── ProjectsSection.tsx  # Featured projects grid
│   ├── RetroModal.tsx       # Resume & project preview modal
│   ├── ScrollReveal.tsx     # IntersectionObserver reveal animation
│   └── SkillsSection.tsx    # Tech & Tools grid with custom SVG logos
├── data/
│   └── portfolio.ts         # Centralized profile, projects, skills, and contact data
├── lib/
│   └── sound.ts             # Subtle Web Audio UI feedback utility
├── public/
│   └── images/              # Profile photo, logo, and project screenshots
├── next.config.ts
└── package.json
```

---

## Getting Started

### Prerequisites

- **Node.js** 20 or higher
- **npm**

### Installation & Local Development

1. Clone the repository:

   ```bash
   git clone https://github.com/ntd-079/natthida-portfolio.git
   cd natthida-portfolio
   ```

2. Install dependencies:

   ```bash
   npm install
   ```

3. Run the development server:

   ```bash
   npm run dev
   ```

4. Open [http://localhost:3002](http://localhost:3002) in your browser.

### Available Scripts

| Command | Description |
| --- | --- |
| `npm run dev` | Start the Next.js development server on port `3002` |
| `npm run build` | Build the application for production |
| `npm run start` | Start the production server on port `3002` |
| `npm run lint` | Run ESLint checks across the project |

---

## Contact

- **Location:** Kraburi, Ranong, Thailand
- **Email:** [natthida45869@gmail.com](mailto:natthida45869@gmail.com)
- **GitHub:** [github.com/ntd-079](https://github.com/ntd-079)
- **LinkedIn:** [linkedin.com/in/natthida-kueaprajong-082a3b456](https://www.linkedin.com/in/natthida-kueaprajong-082a3b456/)
- **Facebook:** [facebook.com/natthida.kueaprajong.2025](https://www.facebook.com/natthida.kueaprajong.2025?locale=th_TH)
