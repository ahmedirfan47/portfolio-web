import type { Profile, LookingFor } from '@/types/content'

// ============================================================
// PROFILE
// Grounded from your GitHub (name, "BS Artificial Intelligence
// student", and the real projects you ship). Fields I could NOT
// verify from public sources are marked  ⟨PLACEHOLDER⟩ — edit them.
// ============================================================

export const profile: Profile = {
  name: 'Ahmed Irfan',
  title: 'AI Engineer & Builder',
  // ⟨PLACEHOLDER⟩ — set your city/country
  location: 'Pakistan · open to remote',
  headshot: 'headshot-placeholder.svg', // replace with your photo in /public
  tagline:
    'BS Artificial Intelligence student building AI agents, automation systems, and full-stack products end to end.',
  typedRoles: [
    'AI Engineer',
    'AI Product Manager',
    'Agentic AI Developer',
    'Automation Engineer',
    'Prompt Engineer',
    'Full-Stack Developer',
  ],
  intro:
    'I design and ship real products — from an AI support agent and a futures-trading system to full-stack e-commerce and ticketing platforms. I like taking an idea all the way to something people can actually use.',
  summary: [
    // These paragraphs are grounded in your public work. Refine the wording
    // and add specifics (GPA, employers, dates) once you review.
    'I’m Ahmed, a BS Artificial Intelligence student and a hands-on builder. My interest sits at the intersection of applied AI and product engineering: using LLMs and automation to solve concrete problems, then wrapping them in software that’s reliable enough to put in front of real users.',
    'On the AI and automation side, I’ve built an n8n + OpenAI customer-support agent with conversational memory and automatic logging, and a Python Binance Futures trading system with manual and automated execution, real-time PnL, and fee-aware accounting. Both taught me that the hard part is reliability and guardrails, not the demo.',
    'On the product side, I ship full-stack applications with Next.js, TypeScript, Prisma/Supabase and Tailwind — including e-commerce storefronts and an event-ticketing platform with authentication, carts, checkout, QR tickets, transactional email and admin dashboards. I care about clean architecture, type safety, and building foundations I can reuse across projects.',
    // ⟨PLACEHOLDER⟩ — add a sentence on your career goal / the roles you want.
    'My goal is to grow as an AI engineer / AI product builder on a team where I can own features end to end, keep learning from strong engineers, and put agentic and automation systems into production.',
  ],
  stats: [
    { label: 'Public projects', value: 8 },
    { label: 'Full-stack apps shipped', value: 6 },
    { label: 'AI & automation systems', value: 3 },
    { label: 'Domains covered', value: 5 },
  ],
  links: {
    resume: 'resume.pdf', // ⟨PLACEHOLDER⟩ — drop resume.pdf into /public
    linkedin: 'https://www.linkedin.com/in/ahmed-irfan-ba97212a9',
    github: 'https://github.com/ahmedirfan47',
    email: 'you@example.com', // ⟨PLACEHOLDER⟩ — your contact email
  },
  availability: 'Open to full-time opportunities',
}

export const lookingFor: LookingFor = {
  statement:
    'Roles where I can build and ship applied-AI and automation products end to end. Open to full-time opportunities.',
  roles: [
    'AI Product Manager',
    'AI Engineer',
    'Agentic AI Developer',
    'Automation Engineer',
    'Business Analyst',
    'Data Analyst',
    'Business Development',
    'Business Management',
    'Prompt Engineer',
  ],
}