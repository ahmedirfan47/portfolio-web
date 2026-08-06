import { useState } from 'react'
import { Section } from './Section'
import { Reveal } from './Reveal'
import { profile } from '@/data/profile'
import { Download, Github, Linkedin, Mail, MapPin, Phone, Send } from 'lucide-react'

export function Contact() {
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [message, setMessage] = useState('')

  // No backend needed: open the visitor's mail client with a prefilled draft.
  // To collect submissions instead, point this at Formspree/Web3Forms.
  const onSend = (e: React.FormEvent) => {
    e.preventDefault()
    const subject = encodeURIComponent(`Portfolio contact from ${name || 'someone'}`)
    const body = encodeURIComponent(`${message}\n\n— ${name}${email ? ` (${email})` : ''}`)
    window.location.href = `mailto:${profile.links.email}?subject=${subject}&body=${body}`
  }

  const details = [
    { icon: <Mail size={16} />, label: 'Email', value: profile.links.email, href: `mailto:${profile.links.email}` },
    { icon: <Phone size={16} />, label: 'Phone', value: profile.links.phone, href: `tel:${profile.links.phone.replace(/\s/g, '')}` },
    { icon: <Linkedin size={16} />, label: 'LinkedIn', value: 'ahmed-irfan', href: profile.links.linkedin },
    { icon: <Github size={16} />, label: 'GitHub', value: 'ahmedirfan47', href: profile.links.github },
    { icon: <MapPin size={16} />, label: 'Location', value: profile.location },
  ]

  return (
    <Section
      id="contact"
      index="11"
      label="contact"
      title="Let's build something"
      intro="Open to Business Development and Management roles, and interesting collaborations. The fastest way to reach me is email."
    >
      <div className="grid gap-8 lg:grid-cols-[1fr_1fr]">
        <Reveal>
          <form onSubmit={onSend} className="card space-y-4 p-6">
            <div className="grid gap-4 sm:grid-cols-2">
              <label className="block">
                <span className="mb-1.5 block font-mono text-xs uppercase tracking-wider text-faint">Name</span>
                <input
                  value={name} onChange={(e) => setName(e.target.value)} required
                  className="w-full rounded-xl border bg-paper px-3 py-2.5 text-sm outline-none focus:border-signal/50"
                  placeholder="Your name"
                />
              </label>
              <label className="block">
                <span className="mb-1.5 block font-mono text-xs uppercase tracking-wider text-faint">Email</span>
                <input
                  type="email" value={email} onChange={(e) => setEmail(e.target.value)} required
                  className="w-full rounded-xl border bg-paper px-3 py-2.5 text-sm outline-none focus:border-signal/50"
                  placeholder="you@company.com"
                />
              </label>
            </div>
            <label className="block">
              <span className="mb-1.5 block font-mono text-xs uppercase tracking-wider text-faint">Message</span>
              <textarea
                value={message} onChange={(e) => setMessage(e.target.value)} required rows={5}
                className="w-full resize-none rounded-xl border bg-paper px-3 py-2.5 text-sm outline-none focus:border-signal/50"
                placeholder="Tell me about the role or project…"
              />
            </label>
            <button type="submit" className="btn-primary w-full sm:w-auto">
              <Send size={15} /> Send message
            </button>
          </form>
        </Reveal>

        <Reveal delay={0.08}>
          <div className="flex h-full flex-col justify-between gap-6">
            <div className="grid gap-3 sm:grid-cols-2">
              {details.map((d) => {
                const inner = (
                  <div className="card card-hover flex items-center gap-3 p-4">
                    <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl border border-signal/40 text-signal">
                      {d.icon}
                    </span>
                    <div className="min-w-0">
                      <p className="font-mono text-xs uppercase tracking-wider text-faint">{d.label}</p>
                      <p className="truncate text-sm">{d.value}</p>
                    </div>
                  </div>
                )
                return d.href ? (
                  <a key={d.label} href={d.href} target="_blank" rel="noreferrer">{inner}</a>
                ) : (
                  <div key={d.label}>{inner}</div>
                )
              })}
            </div>
            <a href={profile.links.resume} download className="btn-ghost justify-center py-4">
              <Download size={16} /> Download my resume
            </a>
          </div>
        </Reveal>
      </div>
    </Section>
  )
}