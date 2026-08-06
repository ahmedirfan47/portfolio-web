import type { Achievement } from '@/types/content'

// ============================================================
// ACHIEVEMENTS
// ⟨PLACEHOLDER⟩ — awards, competitions, leadership, workshops,
// conferences, volunteering & community. Add your real entries;
// remove `placeholder: true` as you fill each one in.
// ============================================================

export const achievements: Achievement[] = [
  { type: 'Community', title: 'Open-source portfolio of 8 public projects', detail: 'Consistently shipping AI, automation and full-stack work in public on GitHub.', },
  { type: 'Award', title: '⟨Award name⟩', detail: '⟨What it was for and when⟩', placeholder: true },
  { type: 'Competition', title: '⟨Hackathon / competition⟩', detail: '⟨Placement / project⟩', placeholder: true },
  { type: 'Leadership', title: '⟨Leadership role⟩', detail: '⟨Society / team you led⟩', placeholder: true },
  { type: 'Workshop', title: '⟨Workshop⟩', detail: '⟨Topic and organizer⟩', placeholder: true },
  { type: 'Volunteer', title: '⟨Volunteer work⟩', detail: '⟨Organization and contribution⟩', placeholder: true },
]