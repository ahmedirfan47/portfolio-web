import { useCallback } from 'react'
import { useLocation, useNavigate } from 'react-router-dom'

// With HashRouter the URL hash belongs to the router, so we scroll to
// in-page sections programmatically instead of via raw #anchors. If we're
// on a project route, navigate home first, then scroll.
export function useScrollToSection() {
  const navigate = useNavigate()
  const { pathname } = useLocation()

  return useCallback(
    (id: string) => {
      const scroll = () =>
        document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' })
      if (pathname !== '/') {
        navigate('/')
        setTimeout(scroll, 90)
      } else {
        scroll()
      }
    },
    [navigate, pathname],
  )
}