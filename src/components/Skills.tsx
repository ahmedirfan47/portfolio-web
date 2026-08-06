import { motion } from 'framer-motion'
import { Section } from './Section'
import { Reveal } from './Reveal'
import { skills } from '@/data/skills'

export function Skills() {
  return (
    <Section id="skills" index="07" label="skills" title="What I work with" tinted>
      <div className="grid gap-8 sm:grid-cols-2">
        {skills.map((group, gi) => (
          <Reveal key={group.category} delay={gi * 0.06}>
            <div className="card p-6">
              <h3 className="mb-5 font-display font-semibold">{group.category}</h3>
              <div className="space-y-4">
                {group.skills.map((s) => (
                  <div key={s.name}>
                    <div className="mb-1.5 flex items-center justify-between text-sm">
                      <span>{s.name}</span>
                      <span className="font-mono text-xs text-faint">{s.level}%</span>
                    </div>
                    <div className="h-1.5 overflow-hidden rounded-full bg-elevated">
                      <motion.div
                        className="h-full rounded-full bg-signal"
                        initial={{ width: 0 }}
                        whileInView={{ width: `${s.level}%` }}
                        viewport={{ once: true }}
                        transition={{ duration: 1, ease: 'easeOut' }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </Reveal>
        ))}
      </div>
    </Section>
  )
}