import { useEffect, useRef, useState } from 'react'

// Counts up from 0 to `target` when the element scrolls into view.
// Robust against mobile quirks: uses a native IntersectionObserver plus a
// fallback timer, so the number never gets stuck at 0.
export function useCountUp(target: number, duration = 1400) {
  const ref = useRef<HTMLSpanElement>(null)
  const [value, setValue] = useState(0)
  const started = useRef(false)
  const rafRef = useRef<number>()

  useEffect(() => {
    const el = ref.current
    if (!el) {
      setValue(target)
      return
    }

    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches

    const run = () => {
      if (started.current) return
      started.current = true
      if (reduce) {
        setValue(target)
        return
      }
      const start = performance.now()
      const tick = (now: number) => {
        const t = Math.min((now - start) / duration, 1)
        const eased = 1 - Math.pow(1 - t, 3)
        setValue(Math.round(eased * target))
        if (t < 1) rafRef.current = requestAnimationFrame(tick)
      }
      rafRef.current = requestAnimationFrame(tick)
    }

    // If the browser can't observe visibility, just show the final number.
    if (typeof IntersectionObserver === 'undefined') {
      setValue(target)
      return
    }

    const io = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) {
          run()
          io.disconnect()
        }
      },
      { threshold: 0.15 },
    )
    io.observe(el)

    // Safety net: if the observer hasn't fired within 1.2s (e.g. the stats
    // are already on screen at load), start the count anyway.
    const fallback = window.setTimeout(run, 1200)

    return () => {
      io.disconnect()
      window.clearTimeout(fallback)
      if (rafRef.current) cancelAnimationFrame(rafRef.current)
    }
  }, [target, duration])

  return { ref, value }
}