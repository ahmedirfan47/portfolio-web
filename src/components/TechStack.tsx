import { motion } from 'framer-motion'
import type { IconType } from 'react-icons'
import {
  SiPython, SiCplusplus, SiJavascript, SiTypescript, SiReact, SiNextdotjs,
  SiNodedotjs, SiExpress, SiFlutter, SiTailwindcss, SiMysql, SiPostgresql,
  SiSupabase, SiPrisma, SiN8N, SiGit, SiGithub, SiDocker, SiVercel, SiRender,
} from 'react-icons/si'
import { FaJava, FaRobot } from 'react-icons/fa'
import { Section } from './Section'
import { techStack } from '@/data/techStack'

// Explicit registry — only the icons we use are bundled.
const registry: Record<string, IconType> = {
  SiPython, SiCplusplus, SiJavascript, SiTypescript, SiReact, SiNextdotjs,
  SiNodedotjs, SiExpress, SiFlutter, SiTailwindcss, SiMysql, SiPostgresql,
  SiSupabase, SiPrisma, SiN8N, SiGit, SiGithub, SiDocker, SiVercel, SiRender,
  FaJava, FaRobot,
}

function TechIcon({ name, icon }: { name: string; icon: string }) {
  const Cmp = registry[icon]
  return (
    <motion.div
      whileHover={{ y: -6, scale: 1.06 }}
      transition={{ type: 'spring', stiffness: 300, damping: 18 }}
      className="card group flex aspect-square flex-col items-center justify-center gap-2 p-4"
      title={name}
    >
      {Cmp ? (
        <Cmp className="text-3xl text-muted transition-colors group-hover:text-signal sm:text-4xl" />
      ) : (
        <span className="grid h-9 w-9 place-items-center rounded-lg border border-line font-mono text-sm text-muted group-hover:text-signal">
          {name.slice(0, 2)}
        </span>
      )}
      <span className="font-mono text-[10px] text-faint sm:text-xs">{name}</span>
    </motion.div>
  )
}

export function TechStack() {
  return (
    <Section id="stack" index="08" label="tech stack" title="Tools of the trade">
      <div className="grid grid-cols-3 gap-3 sm:grid-cols-4 md:grid-cols-6 lg:grid-cols-8">
        {techStack.map((t) => (
          <TechIcon key={t.name} name={t.name} icon={t.icon} />
        ))}
      </div>
    </Section>
  )
}