# Ahmed Irfan — Portfolio & Interactive Resume

A modern, responsive personal portfolio built with **React + TypeScript + Vite + Tailwind CSS + Framer Motion + React Router**. Content is fully data-driven — you edit typed files under `src/data/`, not the UI.

## Quick start

\`\`\`bash
npm install
npm run dev      # http://localhost:5173
npm run build    # production build → dist/
npm run preview  # preview the build
\`\`\`

Requires Node 18+.

## Where to edit your content

Everything lives in `src/data/` (each file is typed by `src/types/content.ts`):

| File | Section |
|------|---------|
| `profile.ts` | Name, title, intro, summary, hero stats, links, "Looking For" roles |
| `experience.ts` | Work experience timeline |
| `education.ts` | Education |
| `certifications.ts` | Certifications grid |
| `projects.ts` | Projects (pre-filled from your GitHub) |
| `skills.ts` | Skill groups + proficiency bars |
| `techStack.ts` | Tech-stack icons |
| `achievements.ts` | Awards, competitions, leadership, etc. |
| `timeline.ts` | Résumé timeline |

### Placeholders to fill in
Anything marked with `⟨…⟩` or `placeholder: true` (and the amber **"needs your input"** tag in the UI) is a placeholder. These are the parts that would normally come from **LinkedIn** — which blocks automated reading, so they couldn't be fetched. Replace them with your real details and remove the `placeholder: true` flag.

Also replace, in `/public`:
- `headshot-placeholder.svg` → your real photo (update `headshot` in `profile.ts`)
- add `resume.pdf` → your résumé (the download buttons point at `resume.pdf`)
- `og-image.svg` / `favicon.svg` → optional rebrand

And set your real **email** and **location** in `profile.ts`.

## Adding a project
Append an object to the array in `src/data/projects.ts`. Each project automatically gets a filterable card and its own detail page at `/#/project/<slug>`. Add a `demo` URL once deployed.

## Design
"Documentation-grade" system: Space Grotesk (display) · Inter (body) · JetBrains Mono (labels), warm-paper light mode / deep-ink dark mode, a single emerald signal accent, and commit-style section indices. Dark/light toggle, scroll progress, animated counters, typing hero, filter + search, and reduced-motion support are built in.

## Deploy
Static build — deploy `dist/` to Vercel, Netlify, GitHub Pages, or any static host. Routing uses `HashRouter`, so it works on GitHub Pages with no extra config.

---
Projects sourced from https://github.com/ahmedirfan47