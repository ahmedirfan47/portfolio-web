import type { TimelineEntry } from '@/types/content'

// ============================================================
// RESUME TIMELINE — education, internships, jobs, certifications,
// major projects and milestones. Project milestones below are real
// (from GitHub); ⟨PLACEHOLDER⟩ items need your dates/details.
// ============================================================

export const timeline: TimelineEntry[] = [
  { year: '2026', kind: 'Project', title: 'FAQ Support Agent', detail: 'AI support agent — n8n + OpenAI + Google Sheets.' },
  { year: '2026', kind: 'Project', title: 'Binance Futures Trading Bot', detail: 'Python manual + automated execution with real-time PnL.' },
  { year: '2026', kind: 'Project', title: 'Mehfil Ticketing Platform', detail: 'Next.js + Supabase event ticketing with QR tickets.' },
  { year: '2026', kind: 'Project', title: 'E-commerce Storefronts', detail: 'Seven Sides, WKND Coffee & Pink Pistachio on Next.js + Prisma.' },
  { year: '⟨Year⟩', kind: 'Internship', title: '⟨Internship title⟩', detail: '⟨Company & focus⟩', placeholder: true },
  { year: '⟨Year⟩', kind: 'Certification', title: '⟨Certification⟩', detail: '⟨Issuer⟩', placeholder: true },
  { year: '⟨Year⟩', kind: 'Education', title: 'BS Artificial Intelligence', detail: '⟨University⟩', placeholder: true },
  { year: '⟨Year⟩', kind: 'Milestone', title: '⟨Milestone⟩', detail: '⟨Detail⟩', placeholder: true },
]