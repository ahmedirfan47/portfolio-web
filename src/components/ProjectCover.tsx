import { useState } from 'react'
import type { Project } from '@/types/content'

// Shows a real screenshot from /public/screenshots/<slug>.png when one exists,
// and falls back to a generated "documentation card" cover if it's missing.
export function ProjectCover({ project, tall = false }: { project: Project; tall?: boolean }) {
  const [hasImage, setHasImage] = useState(true)
  const accent = project.accent || '#10B981'
  const initials = project.title
    .replace(/[^A-Za-z0-9 ]/g, '')
    .split(' ')
    .filter(Boolean)
    .slice(0, 2)
    .map((w) => w[0])
    .join('')
    .toUpperCase()

  return (
    <div
      className={`relative w-full overflow-hidden ${tall ? 'aspect-[16/7]' : 'aspect-[16/10]'}`}
      style={{ background: 'rgb(var(--elevated))' }}
    >
      {hasImage ? (
        <img
          src={`screenshots/${project.slug}.png`}
          alt={`${project.title} screenshot`}
          loading="lazy"
          onError={() => setHasImage(false)}
          className="h-full w-full object-cover object-top"
        />
      ) : (
        <>
          {/* blueprint texture */}
          <svg className="absolute inset-0 h-full w-full opacity-60" aria-hidden>
            <defs>
              <pattern id={`dots-${project.slug}`} width="20" height="20" patternUnits="userSpaceOnUse">
                <circle cx="1" cy="1" r="1" fill="rgb(var(--line))" />
              </pattern>
              <radialGradient id={`glow-${project.slug}`} cx="78%" cy="18%" r="60%">
                <stop offset="0%" stopColor={accent} stopOpacity="0.28" />
                <stop offset="100%" stopColor={accent} stopOpacity="0" />
              </radialGradient>
            </defs>
            <rect width="100%" height="100%" fill={`url(#dots-${project.slug})`} />
            <rect width="100%" height="100%" fill={`url(#glow-${project.slug})`} />
          </svg>

          {/* mono file header */}
          <div className="absolute left-4 top-4 flex items-center gap-1.5 font-mono text-[11px] text-faint">
            <span className="h-2.5 w-2.5 rounded-full" style={{ background: accent }} />
            <span className="h-2.5 w-2.5 rounded-full bg-line" />
            <span className="h-2.5 w-2.5 rounded-full bg-line" />
            <span className="ml-2 truncate">{project.slug}</span>
          </div>

          {/* big initials */}
          <div
            className="absolute bottom-3 left-4 font-display font-bold leading-none tracking-tight"
            style={{ color: accent, fontSize: tall ? '3.2rem' : '2.6rem', opacity: 0.9 }}
          >
            {initials}
          </div>

          {/* category tag */}
          <div className="absolute bottom-4 right-4 font-mono text-[11px]" style={{ color: accent }}>
            {project.categories[0]}
          </div>
        </>
      )}
    </div>
  )
}