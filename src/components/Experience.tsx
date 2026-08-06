import { Section } from './Section'
import { Reveal } from './Reveal'
import { experience } from '@/data/experience'
import { PlaceholderTag } from './PlaceholderTag'
import { Trophy } from 'lucide-react'

export function Experience() {
  return (
    <Section id="experience" index="03" label="experience" title="Where I've worked">
      <div className="relative space-y-8 before:absolute before:left-[7px] before:top-2 before:h-[calc(100%-1rem)] before:w-px before:bg-line sm:before:left-2">
        {experience.map((job, i) => (
          <Reveal key={i} delay={i * 0.05}>
            <div className="relative pl-8 sm:pl-10">
              <span className="absolute left-0 top-1.5 grid h-4 w-4 place-items-center rounded-full border-2 border-signal bg-paper sm:h-4 sm:w-4">
                <span className="h-1.5 w-1.5 rounded-full bg-signal" />
              </span>
              <div className="card card-hover p-6">
                <div className="flex flex-wrap items-start justify-between gap-2">
                  <div>
                    <h3 className="font-display text-lg font-semibold">{job.position}</h3>
                    <p className="text-muted">{job.company}{job.location ? ` · ${job.location}` : ''}</p>
                  </div>
                  <div className="flex flex-col items-end gap-1.5">
                    <span className="chip">{job.duration}</span>
                    {job.placeholder && <PlaceholderTag />}
                  </div>
                </div>

                {job.responsibilities.length > 0 && (
                  <ul className="mt-4 space-y-1.5 text-sm text-muted">
                    {job.responsibilities.map((r, j) => (
                      <li key={j} className="flex gap-2"><span className="mt-1 text-signal">›</span>{r}</li>
                    ))}
                  </ul>
                )}

                {job.achievements.length > 0 && (
                  <div className="mt-4 space-y-1.5">
                    {job.achievements.map((a, j) => (
                      <p key={j} className="flex items-start gap-2 text-sm">
                        <Trophy size={14} className="mt-0.5 shrink-0 text-amber" />
                        <span>{a}</span>
                      </p>
                    ))}
                  </div>
                )}

                <div className="mt-4 flex flex-wrap gap-2">
                  {job.technologies.map((t) => (
                    <span key={t} className="chip">{t}</span>
                  ))}
                </div>
              </div>
            </div>
          </Reveal>
        ))}
      </div>
    </Section>
  )
}