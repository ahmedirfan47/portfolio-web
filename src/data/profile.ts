import type { Profile, LookingFor } from '@/types/content'

// ============================================================
// PROFILE — populated from Ahmed Irfan's resume.
// ============================================================

export const profile: Profile = {
  name: 'Ahmed Irfan',
  title: 'AI & Business Development',
  location: 'Lahore, Pakistan',
  headshot: 'headshot-placeholder.svg', // replace with your photo in /public
  tagline:
    'BS Artificial Intelligence student at UMT working across AI, business development and project management — turning technical capability into commercial value.',
  typedRoles: [
    'Business Development',
    'Business Management',
    'AI Engineer',
    'Project Manager',
    'Agentic AI Developer',
    'Data Analyst',
  ],
  intro:
    'I work across AI engineering, business development and project management — turning technical capability into commercial value. From founding a branding enterprise to shipping full-stack products, I like owning ideas from concept to market.',
  summary: [
    "I'm Ahmed Irfan, an AI engineer and business development professional working at the intersection of technology and commerce. I pair a technical foundation in machine learning, agentic AI and full-stack development with hands-on command of client acquisition, market research and operations — built by founding and running my own branding enterprise and advancing entrepreneurship initiatives at a national incubation center.",
    "What I enjoy most is translating complex technical capability into commercial value: spotting the opportunity, building the solution, and taking it to market. Whether I'm shipping a full-stack product or negotiating with vendors and clients, I like owning the path from idea to a measurable outcome.",
    "I'm looking for roles in Business Development and Business Management. Beyond execution, I bring strategic planning perspectives and ideas that I believe can contribute to real business growth and long-term success — combining analytical rigor with entrepreneurial drive.",
  ],
  stats: [
    { label: 'Public projects', value: 8 },
    { label: 'Full-stack apps shipped', value: 6 },
    { label: 'Professional roles', value: 3 },
    { label: 'Certifications', value: 3 },
  ],
  links: {
    resume: 'resume.pdf', // save your uploaded PDF as public/resume.pdf
    linkedin: 'https://www.linkedin.com/in/ahmed-irfan',
    github: 'https://github.com/ahmedirfan47',
    email: 'contactahmadirfan66@gmail.com',
    phone: '+92 323 5663592',
  },
  availability: 'Open to Business Development & Management roles',
}

export const lookingFor: LookingFor = {
  statement:
    'Roles in Business Development and Business Management where I can pair analytical rigor with entrepreneurial execution to drive measurable growth. I also bring strategic planning ideas aimed at long-term business success.',
  roles: [
    'Business Development',
    'Business Management',
    'Project Management',
    'Business Analyst',
    'Data Analyst',
    'AI Engineer',
    'Agentic AI Developer',
    'Product Development',
    'Operations Management',
  ],
}