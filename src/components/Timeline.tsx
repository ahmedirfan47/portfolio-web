import { Section } from './Section'
import { Reveal } from './Reveal'
import { timeline } from '@/data/timeline'
import { PlaceholderTag } from './PlaceholderTag'
import { cn } from '@/lib/cn'

const kindColor: Record<string, string> = {
  Education: 'text-sky-400',
  Internship: 'text-violet-400',
  Job: 'text-emerald-400',
  Certification: 'text-amber',
  Project: 'text-signal',
  Milestone: 'text-rose-400',
}

export function Timeline() {
  return (
    <Section
      id="timeline"
      index="10"
      label="resume timeline"
      title="The path so far"
      intro="Education, work, certifications and the projects that mark the milestones."
    >
      <div className="relative ml-2 space-y-6 border-l pl-8">
        {timeline.map((t, i) => (
          <Reveal key={i} delay={i * 0.04}>
            <div className="relative">
              <span className="absolute -left-[41px] top-1 grid h-4 w-4 place-items-center rounded-full border-2 border-signal bg-paper">
                <span className="h-1.5 w-1.5 rounded-full bg-signal" />
              </span>
              <div className="flex flex-wrap items-center gap-3">
                <span className="font-mono text-sm font-semibold text-ink">{t.year}</span>
                <span className={cn('font-mono text-xs uppercase tracking-wider', kindColor[t.kind] || 'text-muted')}>
                  {t.kind}
                </span>
                {t.placeholder && <PlaceholderTag />}
              </div>
              <h3 className="mt-1 font-display font-semibold">{t.title}</h3>
              <p className="text-sm text-muted">{t.detail}</p>
            </div>
          </Reveal>
        ))}
      </div>
    </Section>
  )
}