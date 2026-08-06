import type { SkillGroup } from '@/types/content'

// ============================================================
// SKILLS — grouped, with a rough proficiency (0–100).
// Grounded in the stacks you actually ship with. Tune the numbers
// to your own honest self-assessment.
// ============================================================

export const skills: SkillGroup[] = [
  {
    category: 'AI & Automation',
    skills: [
      { name: 'LLM / Prompt Engineering', level: 85 },
      { name: 'OpenAI API', level: 85 },
      { name: 'Agentic workflows (n8n)', level: 80 },
      { name: 'Automation / integrations', level: 80 },
    ],
  },
  {
    category: 'Frontend',
    skills: [
      { name: 'React', level: 88 },
      { name: 'Next.js', level: 88 },
      { name: 'TypeScript', level: 85 },
      { name: 'Tailwind CSS', level: 88 },
    ],
  },
  {
    category: 'Backend & Data',
    skills: [
      { name: 'Node.js', level: 80 },
      { name: 'Prisma', level: 82 },
      { name: 'PostgreSQL / Supabase', level: 80 },
      { name: 'REST APIs & Auth', level: 82 },
    ],
  },
  {
    category: 'Languages & Tools',
    skills: [
      { name: 'Python', level: 82 },
      { name: 'Git & GitHub', level: 85 },
      { name: 'Vercel / deployment', level: 80 },
      { name: 'SQL', level: 78 },
    ],
  },
]