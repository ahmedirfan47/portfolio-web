import { Github, Linkedin, Mail } from 'lucide-react'
import { profile } from '@/data/profile'
import { useScrollToSection } from '@/hooks/useScrollToSection'

const nav = [
  { id: 'summary', label: 'About' },
  { id: 'projects', label: 'Projects' },
  { id: 'skills', label: 'Skills' },
  { id: 'timeline', label: 'Timeline' },
  { id: 'contact', label: 'Contact' },
]

export function Footer() {
  const scrollTo = useScrollToSection()
  return (
    <footer className="border-t">
      <div className="container-c grid gap-8 py-12 sm:grid-cols-[1.5fr_1fr_1fr]">
        <div>
          <button onClick={() => scrollTo('top')} className="flex items-center gap-2 font-mono text-sm font-semibold">
            <span className="grid h-8 w-8 place-items-center rounded-lg border border-signal/40 text-signal">ai</span>
            ahmed<span className="text-signal">.</span>irfan
          </button>
          <p className="mt-3 max-w-xs text-sm text-muted">{profile.tagline}</p>
        </div>

        <div>
          <p className="mb-3 font-mono text-xs uppercase tracking-wider text-faint">Navigate</p>
          <ul className="space-y-2 text-sm">
            {nav.map((n) => (
              <li key={n.id}>
                <button onClick={() => scrollTo(n.id)} className="text-muted hover:text-signal">{n.label}</button>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <p className="mb-3 font-mono text-xs uppercase tracking-wider text-faint">Connect</p>
          <div className="flex gap-2">
            <a href={profile.links.github} target="_blank" rel="noreferrer" aria-label="GitHub"
               className="grid h-10 w-10 place-items-center rounded-xl border text-muted hover:border-signal/50 hover:text-signal"><Github size={18} /></a>
            <a href={profile.links.linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn"
               className="grid h-10 w-10 place-items-center rounded-xl border text-muted hover:border-signal/50 hover:text-signal"><Linkedin size={18} /></a>
            <a href={`mailto:${profile.links.email}`} aria-label="Email"
               className="grid h-10 w-10 place-items-center rounded-xl border text-muted hover:border-signal/50 hover:text-signal"><Mail size={18} /></a>
          </div>
        </div>
      </div>

      <div className="border-t">
        <div className="container-c flex flex-col items-center justify-between gap-2 py-6 text-center font-mono text-xs text-faint sm:flex-row sm:text-left">
          <span>© {new Date().getFullYear()} {profile.name}. All rights reserved.</span>
          <span>Built with React + TypeScript + Tailwind CSS</span>
        </div>
      </div>
    </footer>
  )
}