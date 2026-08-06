import { useEffect } from 'react'
import { useParams } from 'react-router-dom'
import { useScrollToSection } from '@/hooks/useScrollToSection'
import { motion } from 'framer-motion'
import { ArrowLeft, ExternalLink, Github, Target, Lightbulb, Wrench, TriangleAlert, GraduationCap, Layers, CalendarClock } from 'lucide-react'
import { projects } from '@/data/projects'
import { ProjectCover } from '@/components/ProjectCover'

function Block({ icon, title, children }: { icon: React.ReactNode; title: string; children: React.ReactNode }) {
  return (
    <div>
      <h2 className="mb-2 flex items-center gap-2 font-mono text-xs uppercase tracking-widest text-signal">
        {icon} {title}
      </h2>
      <div className="text-muted leading-relaxed">{children}</div>
    </div>
  )
}

export default function ProjectDetail() {
  const { slug } = useParams()
  const scrollTo = useScrollToSection()
  const project = projects.find((p) => p.slug === slug)

  useEffect(() => {
    window.scrollTo(0, 0)
  }, [slug])

  if (!project) {
    return (
      <div className="container-c flex min-h-screen flex-col items-center justify-center gap-4 text-center">
        <p className="font-mono text-signal">404</p>
        <h1 className="font-display text-2xl font-bold">Project not found</h1>
        <button onClick={() => scrollTo('projects')} className="btn-ghost"><ArrowLeft size={16} /> Back to projects</button>
      </div>
    )
  }

  return (
    <motion.main initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="pb-24 pt-24">
      <div className="container-c">
        <button onClick={() => scrollTo('projects')} className="link-underline mb-8 inline-flex items-center gap-1.5 text-sm">
          <ArrowLeft size={15} /> All projects
        </button>

        <div className="mb-8 flex flex-wrap items-center gap-2">
          {project.categories.map((c) => (
            <span key={c} className="chip" style={{ color: project.accent }}>{c}</span>
          ))}
          <span className="chip"><CalendarClock size={12} /> {project.timeline}</span>
        </div>

        <h1 className="max-w-3xl font-display text-4xl font-bold tracking-tight sm:text-5xl">{project.title}</h1>
        <p className="mt-4 max-w-2xl text-lg text-muted">{project.summary}</p>

        <div className="mt-6 flex flex-wrap gap-3">
          {project.github && (
            <a href={project.github} target="_blank" rel="noreferrer" className="btn-primary">
              <Github size={16} /> View repository
            </a>
          )}
          {project.demo && (
            <a href={project.demo} target="_blank" rel="noreferrer" className="btn-ghost">
              <ExternalLink size={16} /> Live demo
            </a>
          )}
        </div>

        <div className="mt-10 overflow-hidden rounded-2xl border">
          <ProjectCover project={project} tall />
        </div>

        <div className="mt-12 grid gap-10 lg:grid-cols-[1fr_300px]">
          <div className="space-y-8">
            <Block icon={<Target size={13} />} title="Problem"><p>{project.problem}</p></Block>
            <Block icon={<Lightbulb size={13} />} title="Solution"><p>{project.solution}</p></Block>
            <Block icon={<Wrench size={13} />} title="Key features">
              <ul className="grid gap-2 sm:grid-cols-2">
                {project.features.map((f, i) => (
                  <li key={i} className="flex gap-2 text-sm"><span className="mt-1 text-signal">›</span>{f}</li>
                ))}
              </ul>
            </Block>
            <Block icon={<Layers size={13} />} title="Architecture"><p>{project.architecture}</p></Block>
            <Block icon={<TriangleAlert size={13} />} title="Challenges"><p>{project.challenges}</p></Block>
            <Block icon={<GraduationCap size={13} />} title="Lessons learned"><p>{project.lessons}</p></Block>
          </div>

          <aside className="space-y-6 lg:sticky lg:top-24 lg:self-start">
            <div className="card p-5">
              <h3 className="mb-3 font-mono text-xs uppercase tracking-widest text-faint">Tech stack</h3>
              <div className="flex flex-wrap gap-1.5">
                {project.technologies.map((t) => <span key={t} className="chip">{t}</span>)}
              </div>
            </div>
            <div className="card p-5">
              <h3 className="mb-3 font-mono text-xs uppercase tracking-widest text-faint">Timeline</h3>
              <p className="text-sm text-muted">{project.timeline}</p>
            </div>
          </aside>
        </div>
      </div>
    </motion.main>
  )
}