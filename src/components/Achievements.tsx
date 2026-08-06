import { Section } from './Section'
import { Reveal } from './Reveal'
import { achievements } from '@/data/achievements'
import { PlaceholderTag } from './PlaceholderTag'
import { Award, Users, Presentation, Mic, HeartHandshake, Globe, Trophy } from 'lucide-react'
import type { Achievement } from '@/types/content'

const iconFor: Record<Achievement['type'], React.ReactNode> = {
  Award: <Award size={16} />,
  Competition: <Trophy size={16} />,
  Leadership: <Users size={16} />,
  Workshop: <Presentation size={16} />,
  Conference: <Mic size={16} />,
  Volunteer: <HeartHandshake size={16} />,
  Community: <Globe size={16} />,
}

export function Achievements() {
  return (
    <Section id="achievements" index="09" label="achievements" title="Beyond the code" tinted>
      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {achievements.map((a, i) => (
          <Reveal key={i} delay={i * 0.04}>
            <div className="card card-hover flex h-full flex-col p-5">
              <div className="flex items-center justify-between">
                <span className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-wider text-signal">
                  {iconFor[a.type]} {a.type}
                </span>
                {a.placeholder && <PlaceholderTag />}
              </div>
              <h3 className="mt-3 font-display font-semibold leading-snug">{a.title}</h3>
              <p className="mt-1.5 text-sm text-muted">{a.detail}</p>
            </div>
          </Reveal>
        ))}
      </div>
    </Section>
  )
}