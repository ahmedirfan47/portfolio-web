import { useEffect, useState } from 'react'
import { motion } from 'framer-motion'
import { ArrowDown, Download, Github, Linkedin, Mail } from 'lucide-react'
import { profile } from '@/data/profile'
import { useCountUp } from '@/hooks/useCountUp'
import { useScrollToSection } from '@/hooks/useScrollToSection'

function Typewriter({ words }: { words: string[] }) {
  const [i, setI] = useState(0)
  const [text, setText] = useState('')
  const [deleting, setDeleting] = useState(false)

  useEffect(() => {
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (reduce) { setText(words[0]); return }
    const word = words[i % words.length]
    const speed = deleting ? 45 : 90
    const t = setTimeout(() => {
      const next = deleting ? word.slice(0, text.length - 1) : word.slice(0, text.length + 1)
      setText(next)
      if (!deleting && next === word) setTimeout(() => setDeleting(true), 1300)
      else if (deleting && next === '') { setDeleting(false); setI((v) => v + 1) }
    }, speed)
    return () => clearTimeout(t)
  }, [text, deleting, i, words])

  return (
    <span className="text-signal">
      {text}
      <span className="ml-0.5 inline-block w-[2px] translate-y-0.5 bg-signal align-middle animate-blink" style={{ height: '1em' }} />
    </span>
  )
}

function Stat({ value, label }: { value: number; label: string }) {
  const { ref, value: v } = useCountUp(value)
  return (
    <div>
      <div className="font-display text-3xl font-bold sm:text-4xl">
        <span ref={ref}>{v}</span>
        <span className="text-signal">+</span>
      </div>
      <div className="mt-1 font-mono text-xs uppercase tracking-wider text-faint">{label}</div>
    </div>
  )
}

export function Hero() {
  const scrollTo = useScrollToSection()
  return (
    <section id="top" className="relative overflow-hidden">
      <div className="blueprint pointer-events-none absolute inset-0 opacity-[0.5] [mask-image:radial-gradient(ellipse_at_top,black,transparent_75%)]" />
      <div className="container-c relative grid grid-cols-1 items-center gap-12 pb-16 pt-28 sm:pt-36 lg:grid-cols-[1.4fr_1fr] lg:pb-24">
        {/* Left: intro */}
        <div>
          <motion.p
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="font-mono text-sm text-muted"
          >
            <span className="text-signal">$</span> whoami
          </motion.p>

          <motion.h1
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.05 }}
            className="mt-3 font-display text-5xl font-bold leading-[1.05] tracking-tight sm:text-6xl lg:text-7xl"
          >
            {profile.name}
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.12 }}
            className="mt-4 text-xl font-medium sm:text-2xl"
          >
            <Typewriter words={profile.typedRoles} />
          </motion.p>

          <motion.p
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="mt-5 max-w-xl text-muted"
          >
            {profile.intro}
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.28 }}
            className="mt-8 flex flex-wrap gap-3"
          >
            <a href={profile.links.resume} download className="btn-primary">
              <Download size={16} /> Download Resume
            </a>
            <a href={profile.links.linkedin} target="_blank" rel="noreferrer" className="btn-ghost">
              <Linkedin size={16} /> LinkedIn
            </a>
            <a href={profile.links.github} target="_blank" rel="noreferrer" className="btn-ghost">
              <Github size={16} /> GitHub
            </a>
            <button onClick={() => scrollTo('contact')} className="btn-ghost">
              <Mail size={16} /> Contact
            </button>
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="mt-12 grid grid-cols-2 gap-6 border-t pt-8 sm:grid-cols-4"
          >
            {profile.stats.map((s) => (
              <Stat key={s.label} value={s.value} label={s.label} />
            ))}
          </motion.div>
        </div>

        {/* Right: headshot */}
        <motion.div
          initial={{ opacity: 0, scale: 0.96 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.7, delay: 0.15 }}
          className="relative mx-auto w-full max-w-xs lg:max-w-sm"
        >
          <div className="absolute -inset-3 -z-10 rounded-3xl bg-signal/10 blur-2xl" />
          <div className="overflow-hidden rounded-3xl border bg-surface">
            <img
              src={profile.headshot}
              alt={`${profile.name} headshot`}
              className="aspect-square w-full object-cover"
            />
          </div>
          <div className="mt-3 flex items-center justify-between font-mono text-xs text-faint">
            <span>{profile.location}</span>
            <span className="inline-flex items-center gap-1.5 text-signal">
              <span className="h-2 w-2 rounded-full bg-signal" /> available
            </span>
          </div>
        </motion.div>
      </div>

      <button
        onClick={() => scrollTo('summary')}
        className="container-c relative hidden items-center gap-2 pb-6 font-mono text-xs text-faint hover:text-signal sm:flex"
      >
        <ArrowDown size={14} className="animate-bounce" /> scroll to read the full summary
      </button>
    </section>
  )
}