// ============================================================
// Content schema. Everything the site renders is typed here and
// filled in under src/data/*. Edit the data files, not the UI.
// ============================================================

export type PlaceholderFlag = boolean // true = shown with a "needs your input" hint

export interface Profile {
  name: string
  title: string
  location: string
  headshot: string        // path in /public
  tagline: string         // short one-liner under the name
  typedRoles: string[]    // rotates in the hero typing animation
  intro: string           // short introduction paragraph
  summary: string[]       // detailed professional summary (each item = paragraph)
  stats: { label: string; value: number; suffix?: string }[]
  links: {
    resume: string
    linkedin: string
    github: string
    email: string
    phone: string
  }
  availability: string
}

export interface LookingFor {
  roles: string[]
  statement: string
}

export interface ExperienceItem {
  company: string
  position: string
  duration: string
  location?: string
  technologies: string[]
  responsibilities: string[]
  achievements: string[]
  placeholder?: PlaceholderFlag
}

export interface EducationItem {
  school: string
  degree: string
  duration: string
  location?: string
  coursework: string[]
  achievements: string[]
  placeholder?: PlaceholderFlag
}

export interface Certification {
  title: string
  organization: string
  issued: string
  credentialId?: string
  url?: string
  placeholder?: PlaceholderFlag
}

export type ProjectCategory =
  | 'AI'
  | 'Machine Learning'
  | 'Automation'
  | 'Web Development'
  | 'Mobile Apps'
  | 'Data Analysis'
  | 'APIs'
  | 'Personal Projects'
  | 'Freelance Projects'

export interface Project {
  slug: string
  title: string
  categories: ProjectCategory[]
  summary: string
  problem: string
  solution: string
  features: string[]
  technologies: string[]
  architecture: string
  challenges: string
  lessons: string
  timeline: string
  github?: string
  demo?: string
  accent?: string        // optional per-project cover accent (hex)
  featured?: boolean
}

export interface SkillGroup {
  category: string
  skills: { name: string; level: number }[] // level 0-100
}

export interface Tech {
  name: string
  icon: string // react-icons key, resolved in TechStack.tsx
}

export interface Achievement {
  type: 'Award' | 'Competition' | 'Leadership' | 'Workshop' | 'Conference' | 'Volunteer' | 'Community'
  title: string
  detail: string
  placeholder?: PlaceholderFlag
}

export interface TimelineEntry {
  year: string
  kind: 'Education' | 'Internship' | 'Job' | 'Certification' | 'Project' | 'Milestone'
  title: string
  detail: string
  placeholder?: PlaceholderFlag
}