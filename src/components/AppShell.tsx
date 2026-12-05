import { useState, type ReactNode } from 'react'
import { href, type Route } from '../lib/router'
import { useDemo } from '../state/demo'
import { Icon, type IconName } from './Icon'
import { useToast } from './Toast'
import { cx } from './ui'

const NAV: { group: string; items: { route: Route; label: string; icon: IconName }[] }[] = [
  { group: '', items: [
    { route: 'overview', label: 'Overview', icon: 'home' },
    { route: 'policies', label: 'Operating plan', icon: 'shield' },
  ] },
  {
    group: 'Contractor',
    items: [
      { route: 'request', label: 'Request a crew', icon: 'clipboard' },
      { route: 'crew', label: 'Crew result', icon: 'users' },
      { route: 'wages', label: 'Wage record', icon: 'ledger' },
    ],
  },
  { group: 'Crew leader', items: [{ route: 'sardar', label: 'Crew dashboard', icon: 'hardhat' }] },
  { group: 'Worker', items: [{ route: 'phone', label: 'Phone simulator', icon: 'phone' }] },
]

export function Wordmark({ light = false }: { light?: boolean }) {
  return (
    <span className="flex items-center gap-2">
      <svg width="28" height="28" viewBox="0 0 32 32" aria-hidden="true">
        <rect width="32" height="32" rx="7" fill="#EF7436" />
        <path d="M9 8v16M9 16l8-8M12.5 13.5L19 24" stroke="#1B2B25" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" fill="none" />
        <circle cx="23.5" cy="10" r="3" fill="#1B2B25" />
      </svg>
      <span className={cx('text-lg font-bold tracking-tight', light ? 'text-white' : 'text-ink')}>KaajKoi</span>
    </span>
  )
}

function NavList({ route, onNavigate }: { route: Route; onNavigate?: () => void }) {
  return (
    <nav aria-label="Main" className="flex flex-col gap-5">
      {NAV.map((g) => (
        <div key={g.group || 'main'}>
          {g.group && <p className="mb-1.5 px-3 text-[11px] font-semibold uppercase tracking-wider text-white/45">{g.group}</p>}
          <ul className="flex flex-col gap-0.5">
            {g.items.map((it) => {
              const active = it.route === route
              return (
                <li key={it.route}>
                  <a
                    href={href(it.route)}
                    onClick={onNavigate}
                    aria-current={active ? 'page' : undefined}
                    className={cx(
                      'flex items-center gap-2.5 rounded-lg px-3 py-2 text-sm font-medium transition-colors',
                      active ? 'bg-brand text-ink' : 'text-white/75 hover:bg-white/10 hover:text-white',
                    )}
                  >
                    <Icon name={it.icon} size={17} />
                    {it.label}
                  </a>
                </li>
              )
            })}
          </ul>
        </div>
      ))}
    </nav>
  )
}

function ResetButton({ compact = false }: { compact?: boolean }) {
  const { dispatch } = useDemo()
  const toast = useToast()
  return (
    <button
      type="button"
      onClick={() => {
        dispatch({ type: 'reset' })
        toast('Reset to the starting Pallabi scenario.', 'neutral')
      }}
      className="inline-flex items-center gap-1.5 rounded-lg border border-line-strong bg-surface px-3 py-1.5 text-sm font-semibold text-ink hover:bg-bg"
    >
      <Icon name="reset" size={15} />
      {compact ? 'Reset' : 'Reset all'}
    </button>
  )
}

export function AppShell({ route, children }: { route: Route; children: ReactNode }) {
  const [open, setOpen] = useState(false)
  if (route === 'overview') return <MarketingShell>{children}</MarketingShell>
  return (
    <div className="min-h-screen lg:grid lg:grid-cols-[232px_1fr]">
      <a href="#main" onClick={(event) => { event.preventDefault(); document.getElementById('main')?.focus() }} className="sr-only focus:not-sr-only focus:absolute focus:left-2 focus:top-2 focus:z-50 focus:rounded focus:bg-surface focus:px-3 focus:py-2">
        Skip to content
      </a>

      {/* Desktop sidebar */}
      <aside className="sticky top-0 hidden h-screen flex-col bg-ink px-3 py-5 lg:flex">
        <a href="#/" className="mb-7 px-3" aria-label="KaajKoi overview">
          <Wordmark light />
        </a>
        <NavList route={route} />
      </aside>

      <div className="min-w-0">
        {/* Top bar: reset is always visible */}
        <header className="sticky top-0 z-30 border-b border-line bg-bg/95 backdrop-blur-sm">
          <div className="flex items-center gap-3 px-4 py-2.5 sm:px-6">
            <button
              type="button"
              className="-ml-1 rounded-lg p-1.5 text-ink hover:bg-ink/5 lg:hidden"
              aria-label={open ? 'Close menu' : 'Open menu'}
              aria-expanded={open}
              aria-controls="mobile-nav"
              onClick={() => setOpen((o) => !o)}
            >
              <Icon name={open ? 'x' : 'menu'} size={20} />
            </button>
            <a href="#/" className="lg:hidden" aria-label="KaajKoi overview">
              <Wordmark />
            </a>
            <div className="ml-auto flex items-center gap-2">
              <ResetButton compact />
            </div>
          </div>
          {open && (
            <div id="mobile-nav" className="bg-ink px-3 py-4 lg:hidden">
              <NavList route={route} onNavigate={() => setOpen(false)} />
            </div>
          )}
        </header>

        <main id="main" tabIndex={-1} className="mx-auto w-full max-w-[1180px] px-4 py-6 sm:px-6 lg:py-8">
          {children}
        </main>
        <footer className="mx-auto max-w-[1180px] px-4 pb-8 text-xs text-muted sm:px-6">
          KaajKoi · Team Hands of Change · Aethermind 2026. Names, sites and records shown are fictional.
        </footer>
      </div>
    </div>
  )
}

function MarketingShell({ children }: { children: ReactNode }) {
  const [open, setOpen] = useState(false)
  const scrollTo = (id: string) => {
    setOpen(false)
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' })
  }
  return (
    <div className="min-h-screen bg-bg">
      <a href="#main" onClick={(event) => { event.preventDefault(); document.getElementById('main')?.focus() }} className="sr-only focus:not-sr-only focus:absolute focus:left-2 focus:top-2 focus:z-50 focus:rounded focus:bg-surface focus:px-3 focus:py-2">Skip to content</a>
      <header className="sticky top-0 z-40 border-b border-line bg-bg/95 backdrop-blur-md">
        <div className="mx-auto flex h-[72px] max-w-[1320px] items-center gap-6 px-5 sm:px-8">
          <a href="#/" aria-label="KaajKoi home"><Wordmark /></a>
          <nav aria-label="Website" className="ml-auto hidden items-center gap-8 lg:flex">
            <button type="button" onClick={() => scrollTo('how-it-works')} className="text-sm font-semibold text-muted hover:text-ink">How it works</button>
            <button type="button" onClick={() => scrollTo('who-its-for')} className="text-sm font-semibold text-muted hover:text-ink">Who it&apos;s for</button>
            <a href={href('policies')} className="text-sm font-semibold text-muted hover:text-ink">Operating plan</a>
          </nav>
          <a href={href('request')} className="ml-auto hidden rounded-lg bg-ink px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-brand-strong lg:ml-2 lg:inline-flex">Explore the demo <Icon name="arrowRight" size={16} className="ml-2" /></a>
          <button type="button" aria-label={open ? 'Close menu' : 'Open menu'} aria-expanded={open} aria-controls="site-menu" onClick={() => setOpen((value) => !value)} className="ml-auto rounded-lg border border-line-strong bg-surface p-2 text-ink lg:hidden"><Icon name={open ? 'x' : 'menu'} size={20} /></button>
        </div>
        {open && <nav id="site-menu" aria-label="Mobile website" className="flex flex-col gap-1 border-t border-line bg-surface px-5 py-3 lg:hidden">
          <button type="button" onClick={() => scrollTo('how-it-works')} className="rounded-lg px-3 py-2.5 text-left text-sm font-semibold hover:bg-bg">How it works</button>
          <button type="button" onClick={() => scrollTo('who-its-for')} className="rounded-lg px-3 py-2.5 text-left text-sm font-semibold hover:bg-bg">Who it&apos;s for</button>
          <a href={href('policies')} onClick={() => setOpen(false)} className="rounded-lg px-3 py-2.5 text-sm font-semibold hover:bg-bg">Operating plan</a>
          <a href={href('request')} onClick={() => setOpen(false)} className="rounded-lg bg-brand px-3 py-2.5 text-sm font-semibold text-ink">Explore the demo</a>
        </nav>}
      </header>
      <main id="main" tabIndex={-1} className="mx-auto max-w-[1320px] px-5 py-5 sm:px-8 sm:py-8">{children}</main>
      <footer className="mt-16 border-t border-line bg-surface">
        <div className="mx-auto grid max-w-[1320px] gap-8 px-5 py-9 sm:px-8 md:grid-cols-[1fr_auto]">
          <div><Wordmark /><p className="mt-3 max-w-sm text-sm leading-relaxed text-muted">Voice-first construction crew coordination, designed for the people who build Bangladesh.</p></div>
          <div className="flex flex-wrap items-start gap-x-6 gap-y-3 text-sm font-semibold"><a href={href('request')} className="hover:text-brand-strong">Explore demo</a><a href={href('policies')} className="hover:text-brand-strong">Operating plan</a><a href={href('phone', 'B')} className="hover:text-brand-strong">Worker phone</a></div>
        </div>
        <div className="mx-auto max-w-[1320px] border-t border-line px-5 py-4 text-xs text-muted sm:px-8">KaajKoi · Team Hands of Change · Aethermind 2026. Website imagery is illustrative; demo names and records are fictional.</div>
      </footer>
    </div>
  )
}
