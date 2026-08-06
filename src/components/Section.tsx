import type { ReactNode } from 'react'
import { motion } from 'framer-motion'
import { Reveal } from './Reveal'

// Signature element: a commit-style section index — "NN / LABEL" in
// mono, with a hairline that draws itself in on scroll. Encodes the
// portfolio as a documented, ordered record (fits GitHub as source).
export function Section({
  id,
  index,
  label,
  title,
  intro,
  children,
  tinted = false,
}: {
  id: string
  index: string
  label: string
  title: string
  intro?: string
  children: ReactNode
  tinted?: boolean
}) {
  return (
    <section id={id} className={tinted ? 'bg-surface/60' : ''}>
      <div className="container-c py-20 sm:py-28">
        <Reveal>
          <div className="mb-3 flex items-center gap-3">
            <span className="font-mono text-xs font-semibold text-signal">{index}</span>
            <span className="eyebrow">{label}</span>
            <motion.span
              className="h-px flex-1 origin-left bg-line"
              initial={{ scaleX: 0 }}
              whileInView={{ scaleX: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, ease: 'easeOut' }}
            />
          </div>
          <h2 className="font-display text-3xl font-bold tracking-tight sm:text-4xl">{title}</h2>
          {intro && <p className="mt-3 max-w-2xl text-muted">{intro}</p>}
        </Reveal>
        <div className="mt-10">{children}</div>
      </div>
    </section>
  )
}