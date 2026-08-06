import { motion } from 'framer-motion'
import { Section } from './Section'
import { lookingFor } from '@/data/profile'
import { CheckCircle2 } from 'lucide-react'

export function LookingFor() {
  return (
    <Section
      id="looking"
      index="02"
      label="what i'm looking for"
      title="Where I want to go next"
      intro={lookingFor.statement}
      tinted
    >
      <div className="flex flex-wrap gap-3">
        {lookingFor.roles.map((role, i) => (
          <motion.span
            key={role}
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.04 }}
            className="card card-hover px-4 py-2.5 text-sm font-medium"
          >
            {role}
          </motion.span>
        ))}
      </div>
      <div className="mt-8 inline-flex items-center gap-2 rounded-xl border border-signal/40 bg-signal/5 px-4 py-2.5 text-sm font-medium text-signal">
        <CheckCircle2 size={16} /> Open to full-time opportunities
      </div>
    </Section>
  )
}