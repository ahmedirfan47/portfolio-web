import { Section } from './Section'
import { Reveal } from './Reveal'
import { profile } from '@/data/profile'
import { Briefcase } from 'lucide-react'

export function Summary() {
  return (
    <Section id="summary" index="01" label="professional summary" title="A builder who ships end to end">
      <div className="grid gap-10 lg:grid-cols-[1fr_260px]">
        <div className="space-y-5 text-[1.05rem] leading-relaxed text-muted">
          {profile.summary.map((p, i) => (
            <Reveal key={i} delay={i * 0.05}>
              <p className={i === 0 ? 'text-ink' : ''}>{p}</p>
            </Reveal>
          ))}
        </div>
        <Reveal delay={0.1}>
          <aside className="card p-6">
            <div className="flex items-center gap-2 text-signal">
              <Briefcase size={16} />
              <span className="font-mono text-xs uppercase tracking-wider">status</span>
            </div>
            <p className="mt-3 font-display text-lg font-semibold">{profile.availability}</p>
            <p className="mt-2 text-sm text-muted">{profile.title} · {profile.location}</p>
            <div className="mt-5 space-y-2 border-t pt-4 font-mono text-xs text-faint">
              <div className="flex justify-between"><span>focus</span><span className="text-ink">Applied AI · Automation</span></div>
              <div className="flex justify-between"><span>stack</span><span className="text-ink">Next.js · Python</span></div>
              <div className="flex justify-between"><span>source</span><span className="text-ink">github.com/ahmedirfan47</span></div>
            </div>
          </aside>
        </Reveal>
      </div>
    </Section>
  )
}