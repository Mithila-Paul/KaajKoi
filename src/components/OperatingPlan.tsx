import { useState } from 'react'
import { operatingPlan, type PlanArea } from '../data/operatingPlan'
import { href } from '../lib/router'
import { Icon } from './Icon'

export function OperatingPlan({ areaId }: { areaId: string }) {
  const area = operatingPlan.find((item) => item.id === areaId)!
  const [active, setActive] = useState(0)
  const option = area.options[active]
  return (
    <section id={`${area.id}-plan`} aria-labelledby={`${area.id}-plan-title`} className="mt-7 scroll-mt-20 overflow-hidden rounded-2xl border border-line-strong bg-surface shadow-[0_8px_30px_-20px_rgba(18,18,18,.22)]">
      <div className="flex flex-wrap items-start justify-between gap-3 border-b border-line bg-ink px-5 py-5 text-white sm:px-6">
        <div><p className="text-[11px] font-bold uppercase tracking-[.16em] text-brand-hover">KaajKoi operating plan</p><h2 id={`${area.id}-plan-title`} className="mt-1 text-xl font-semibold">{area.title}</h2><p className="mt-1 max-w-xl text-sm text-white/70">{area.intro}</p></div>
        <span className="rounded-full border border-white/20 px-3 py-1 text-xs font-medium text-white/75">Planned workflow</span>
      </div>
      <div className="grid lg:grid-cols-[250px_1fr]">
        <div role="group" aria-label={`${area.title} topics`} className="grid grid-cols-2 gap-2 border-b border-line bg-bg/60 p-3 sm:grid-cols-4 lg:grid-cols-1 lg:border-b-0 lg:border-r">
          {area.options.map((item, i) => <button key={item.title} type="button" onClick={() => setActive(i)} aria-pressed={active === i} className={`rounded-lg border px-3 py-2.5 text-left text-xs font-semibold leading-snug transition-colors sm:text-sm ${active === i ? 'border-brand bg-brand-soft text-ink' : 'border-transparent text-muted hover:border-line-strong hover:bg-surface hover:text-ink'}`}>{item.title}</button>)}
        </div>
        <div className="p-5 sm:p-6">
          <p className="text-xs font-semibold uppercase tracking-wide text-brand-strong">How we plan to handle it</p>
          <h3 className="mt-1 text-lg font-semibold">{option.title}</h3>
          <p className="mt-1 text-sm text-muted">{option.summary}</p>
          <ol className="mt-5 grid gap-3 sm:grid-cols-3">{option.steps.map((step, i) => <li key={step} className="rounded-xl border border-line bg-bg px-3.5 py-3 text-sm leading-relaxed"><span className="mb-2 grid size-6 place-items-center rounded-full bg-brand text-xs font-bold text-ink">{i + 1}</span>{step}</li>)}</ol>
        </div>
      </div>
    </section>
  )
}

export function PlanLink({ area }: { area: PlanArea }) {
  return <a href={href(area.route)} className="group flex h-full flex-col rounded-xl border border-line bg-surface p-5 transition-all hover:-translate-y-0.5 hover:border-brand/50 hover:shadow-md">
    <span className="grid size-10 place-items-center rounded-xl bg-brand-soft text-brand-strong"><Icon name={area.icon} size={20} /></span>
    <h3 className="mt-4 font-semibold">{area.title}</h3><p className="mt-1 text-sm leading-relaxed text-muted">{area.intro}</p>
    <ul className="mt-4 space-y-1.5 border-t border-line pt-3">{area.options.map((option) => <li key={option.title} className="flex items-start gap-2 text-xs text-ink/80"><Icon name="check" size={13} className="mt-0.5 shrink-0 text-brand-strong" />{option.title}</li>)}</ul>
    <span className="mt-auto inline-flex items-center gap-1 pt-4 text-sm font-semibold text-brand-strong">Open screen · {area.options.length} topics <Icon name="arrowRight" size={15} className="transition-transform group-hover:translate-x-1" /></span>
  </a>
}
