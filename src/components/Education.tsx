import { Section } from './Section'
import { Reveal } from './Reveal'
import { education } from '@/data/education'
import { PlaceholderTag } from './PlaceholderTag'
import { Award, BookOpen, GraduationCap } from 'lucide-react'

export function Education() {
  return (
    <Section id="education" index="04" label="education" title="What I've studied" tinted>
      <div className="grid gap-6">
        {education.map((e, i) => (
          <Reveal key={i} delay={i * 0.05}>
            <div className="card card-hover p-6">
              <div className="flex flex-wrap items-start justify-between gap-3">
                <div className="flex gap-4">
                  <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl border border-signal/40 text-signal">
                    <GraduationCap size={20} />
                  </span>
                  <div>
                    <h3 className="font-display text-lg font-semibold">{e.degree}</h3>
                    <p className="text-muted">{e.school}{e.location ? ` · ${e.location}` : ''}</p>
                  </div>
                </div>
                <div className="flex flex-col items-end gap-1.5">
                  <span className="chip">{e.duration}</span>
                  {e.placeholder && <PlaceholderTag />}
                </div>
              </div>

              <div className="mt-5 grid gap-5 sm:grid-cols-2">
                {e.coursework.length > 0 && (
                  <div>
                    <p className="mb-2 flex items-center gap-2 font-mono text-xs uppercase tracking-wider text-faint">
                      <BookOpen size={13} /> Relevant coursework
                    </p>
                    <div className="flex flex-wrap gap-2">
                      {e.coursework.map((c) => <span key={c} className="chip">{c}</span>)}
                    </div>
                  </div>
                )}
                {e.achievements.length > 0 && (
                  <div>
                    <p className="mb-2 flex items-center gap-2 font-mono text-xs uppercase tracking-wider text-faint">
                      <Award size={13} /> Achievements
                    </p>
                    <ul className="space-y-1.5 text-sm text-muted">
                      {e.achievements.map((a, j) => (
                        <li key={j} className="flex gap-2"><span className="mt-1 text-signal">›</span>{a}</li>
                      ))}
                    </ul>
                  </div>
                )}
              </div>
            </div>
          </Reveal>
        ))}
      </div>
    </Section>
  )
}