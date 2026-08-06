import { Section } from './Section'
import { Reveal } from './Reveal'
import { PlaceholderTag } from './PlaceholderTag'
import { BadgeCheck, ExternalLink } from 'lucide-react'
import type { Certification } from '@/types/content'

// Your certificates live here now. Replace these with your real ones.
const certifications: Certification[] = [
  { title: 'Certificate title', organization: 'Issuing organization', issued: 'Month Year', credentialId: 'ID', url: '#', placeholder: true },
  { title: 'Certificate title', organization: 'Issuing organization', issued: 'Month Year', credentialId: 'ID', url: '#', placeholder: true },
  { title: 'Certificate title', organization: 'Issuing organization', issued: 'Month Year', url: '#', placeholder: true },
]

export function Certifications() {
  return (
    <Section id="certifications" index="05" label="certifications" title="Credentials">
      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {certifications.map((c, i) => (
          <Reveal key={i} delay={i * 0.05}>
            <div className="card card-hover flex h-full flex-col p-6">
              <div className="flex items-start justify-between">
                <span className="grid h-10 w-10 place-items-center rounded-xl border border-signal/40 text-signal">
                  <BadgeCheck size={18} />
                </span>
                {c.placeholder && <PlaceholderTag />}
              </div>
              <h3 className="mt-4 font-display font-semibold leading-snug">{c.title}</h3>
              <p className="mt-1 text-sm text-muted">{c.organization}</p>
              <div className="mt-4 space-y-1 font-mono text-xs text-faint">
                <div className="flex justify-between"><span>issued</span><span className="text-ink">{c.issued}</span></div>
                {c.credentialId && (
                  <div className="flex justify-between"><span>id</span><span className="text-ink">{c.credentialId}</span></div>
                )}
              </div>
              <a
                href={c.url || '#'}
                target="_blank"
                rel="noreferrer"
                className="link-underline mt-5 inline-flex items-center gap-1.5 text-sm"
              >
                View certificate <ExternalLink size={13} />
              </a>
            </div>
          </Reveal>
        ))}
      </div>
    </Section>
  )
}