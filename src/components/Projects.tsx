import { useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import { AnimatePresence, motion } from 'framer-motion'
import { ArrowUpRight, Github, Search } from 'lucide-react'
import { Section } from './Section'
import { ProjectCover } from './ProjectCover'
import { projects } from '@/data/projects'
import type { ProjectCategory } from '@/types/content'
import { cn } from '@/lib/cn'

const CATEGORIES: (ProjectCategory | 'All')[] = [
  'All',
  'AI',
  'Machine Learning',
  'Automation',
  'Web Development',
  'Mobile Apps',
  'Data Analysis',
  'APIs',
  'Personal Projects',
  'Freelance Projects',
]

export function Projects() {
  const [active, setActive] = useState<ProjectCategory | 'All'>('All')
  const [query, setQuery] = useState('')

  // Only show filter chips for categories that actually have projects.
  const available = useMemo(() => {
    const set = new Set<string>()
    projects.forEach((p) => p.categories.forEach((c) => set.add(c)))
    return CATEGORIES.filter((c) => c === 'All' || set.has(c))
  }, [])

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase()
    return projects.filter((p) => {
      const inCat = active === 'All' || p.categories.includes(active)
      const inQuery =
        !q ||
        p.title.toLowerCase().includes(q) ||
        p.summary.toLowerCase().includes(q) ||
        p.technologies.some((t) => t.toLowerCase().includes(q))
      return inCat && inQuery
    })
  }, [active, query])

  return (
    <Section
      id="projects"
      index="06"
      label="projects"
      title="Things I've built"
      intro="Real, complete products — sourced from my public GitHub. Search, filter, and open any project for the full write-up."
    >
      {/* Controls */}
      <div className="mb-8 flex flex-col gap-4">
        <div className="relative max-w-sm">
          <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-faint" />
          <input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search projects, tech…"
            aria-label="Search projects"
            className="w-full rounded-xl border bg-surface py-2.5 pl-9 pr-3 text-sm outline-none placeholder:text-faint focus:border-signal/50"
          />
        </div>
        <div className="flex flex-wrap gap-2">
          {available.map((c) => (
            <button
              key={c}
              onClick={() => setActive(c as ProjectCategory | 'All')}
              className={cn(
                'rounded-full border px-3.5 py-1.5 font-mono text-xs transition-all',
                active === c
                  ? 'border-signal bg-signal/10 text-signal'
                  : 'text-muted hover:border-signal/40 hover:text-ink',
              )}
            >
              {c}
            </button>
          ))}
        </div>
      </div>

      {/* Grid */}
      <motion.div layout className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        <AnimatePresence mode="popLayout">
          {filtered.map((p) => (
            <motion.div
              key={p.slug}
              layout
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.96 }}
              transition={{ duration: 0.3 }}
            >
              <Link to={`/project/${p.slug}`} className="card card-hover group flex h-full flex-col overflow-hidden">
                <ProjectCover project={p} />
                <div className="flex flex-1 flex-col p-5">
                  <div className="flex items-start justify-between gap-2">
                    <h3 className="font-display text-lg font-semibold leading-snug group-hover:text-signal">
                      {p.title}
                    </h3>
                    <ArrowUpRight size={18} className="mt-1 shrink-0 text-faint transition-colors group-hover:text-signal" />
                  </div>
                  <p className="mt-2 flex-1 text-sm text-muted">{p.summary}</p>
                  <div className="mt-4 flex flex-wrap gap-1.5">
                    {p.technologies.slice(0, 4).map((t) => (
                      <span key={t} className="chip !px-2.5 !py-0.5 !text-[11px]">{t}</span>
                    ))}
                    {p.technologies.length > 4 && (
                      <span className="chip !px-2.5 !py-0.5 !text-[11px]">+{p.technologies.length - 4}</span>
                    )}
                  </div>
                </div>
              </Link>
            </motion.div>
          ))}
        </AnimatePresence>
      </motion.div>

      {filtered.length === 0 && (
        <div className="rounded-2xl border border-dashed py-16 text-center font-mono text-sm text-faint">
          No projects match “{query}”. <Github size={14} className="ml-1 inline" />
        </div>
      )}
    </Section>
  )
}