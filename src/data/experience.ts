import type { ExperienceItem } from '@/types/content'

// ============================================================
// EXPERIENCE
// ⟨PLACEHOLDER⟩ — LinkedIn could not be accessed (it blocks
// automated reads). Replace the sample entries below with your
// real roles. Delete `placeholder: true` once an entry is real.
// ============================================================

export const experience: ExperienceItem[] = [
  {
    company: 'Freelance / Independent',
    position: 'Full-Stack & AI Developer',
    duration: '2025 — Present',
    location: 'Remote',
    technologies: ['Next.js', 'TypeScript', 'Prisma', 'Supabase', 'OpenAI', 'Python'],
    responsibilities: [
      'Designed and shipped full-stack e-commerce and ticketing platforms for clients and personal ventures.',
      'Built AI/automation systems including an OpenAI-powered support agent and a futures-trading bot.',
      'Owned projects end to end — data modeling, auth, payments/checkout flows, admin tooling and deployment.',
    ],
    achievements: [
      'Delivered 6+ production-grade applications on a reusable, type-safe architecture.',
      'Shipped multi-role systems (customer / staff / admin) with analytics dashboards.',
    ],
    placeholder: true,
  },
  {
    company: '⟨Company name⟩',
    position: '⟨Your role⟩',
    duration: '⟨Start⟩ — ⟨End⟩',
    location: '⟨Location⟩',
    technologies: ['⟨Tech⟩', '⟨Tech⟩'],
    responsibilities: ['⟨What you did — one line each⟩'],
    achievements: ['⟨A measurable result⟩'],
    placeholder: true,
  },
]