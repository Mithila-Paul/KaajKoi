import { useEffect, useState } from 'react'

// Minimal hash router: #/request, #/crew, #/phone/B ...
// Hash routes survive a refresh on any static host (no rewrite needed).

export type Route = 'overview' | 'policies' | 'request' | 'crew' | 'wages' | 'sardar' | 'phone'

export const ROUTES: Route[] = ['overview', 'policies', 'request', 'crew', 'wages', 'sardar', 'phone']

function parse(): { route: Route; param?: string } {
  const [, first, second] = window.location.hash.replace(/^#/, '').split('/')
  const route = (ROUTES as string[]).includes(first) ? (first as Route) : 'overview'
  return { route, param: second }
}

export function href(route: Route, param?: string) {
  if (route === 'overview') return '#/'
  return `#/${route}${param ? `/${param}` : ''}`
}

export function navigate(route: Route, param?: string) {
  window.location.hash = href(route, param)
}

export function useRoute() {
  const [loc, setLoc] = useState(parse)
  useEffect(() => {
    const on = () => {
      setLoc(parse())
      window.scrollTo({ top: 0 })
    }
    window.addEventListener('hashchange', on)
    return () => window.removeEventListener('hashchange', on)
  }, [])
  return loc
}
