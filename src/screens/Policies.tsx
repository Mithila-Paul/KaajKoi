import { Icon } from '../components/Icon'
import { PlanLink } from '../components/OperatingPlan'
import { LinkButton } from '../components/ui'
import { operatingPlan } from '../data/operatingPlan'
import { href } from '../lib/router'

const journey = [
  { number: '01', title: 'Agree', text: 'Make dates, place, wage and payer clear. Each worker makes their own choice.' },
  { number: '02', title: 'Coordinate', text: 'Protect confirmed bookings, form a capable crew and handle changes openly.' },
  { number: '03', title: 'Verify', text: 'Record actual attendance and keep worker and site accounts separate.' },
  { number: '04', title: 'Settle', text: 'Track the amount due, each payment and any disagreement through review.' },
]

export function Policies() {
  return <div className="flex flex-col gap-9">
    <section className="relative overflow-hidden rounded-2xl bg-ink px-6 py-9 text-white sm:px-9 sm:py-11">
      <div aria-hidden="true" className="absolute -right-16 -top-24 size-72 rounded-full border-[44px] border-brand/10" />
      <div className="relative max-w-3xl">
        <p className="flex items-center gap-2 text-xs font-bold uppercase tracking-[.18em] text-brand-hover"><Icon name="shield" size={16} /> How KaajKoi operates</p>
        <h1 className="mt-4 text-3xl font-semibold leading-tight tracking-tight sm:text-4xl">One clear plan from booking to payment.</h1>
        <p className="mt-4 max-w-2xl text-[15px] leading-relaxed text-white/75">Work changes day by day. Our operating plan keeps worker choice, confirmed commitments, safety and pay visible at every step. Explore each part of the project to see the corresponding workflow.</p>
        <div className="mt-6 flex flex-wrap gap-3"><LinkButton href={href('request')} variant="primary" iconRight="arrowRight">Start with a crew request</LinkButton><LinkButton href={href('phone', 'B')} className="border-white/25 bg-transparent text-white hover:bg-white/10" icon="phone">Try the worker call</LinkButton></div>
      </div>
      <p className="relative mt-8 border-t border-white/15 pt-3 text-xs text-white/60">The interactive screens are a frontend demo. The additional workflows below describe the product plan and are not active actions in this demo.</p>
    </section>

    <section aria-labelledby="journey-title">
      <p className="text-xs font-bold uppercase tracking-[.14em] text-brand-strong">The job journey</p><h2 id="journey-title" className="mt-1 text-xl font-semibold">A shared record at every stage</h2>
      <ol className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">{journey.map((step) => <li key={step.number} className="relative rounded-xl border border-line bg-surface p-5"><span className="text-2xl font-bold text-brand-strong">{step.number}</span><h3 className="mt-3 font-semibold">{step.title}</h3><p className="mt-1 text-sm leading-relaxed text-muted">{step.text}</p></li>)}</ol>
    </section>

    <section aria-labelledby="explore-title">
      <p className="text-xs font-bold uppercase tracking-[.14em] text-brand-strong">Explore by task</p><h2 id="explore-title" className="mt-1 text-xl font-semibold">The plan in each part of KaajKoi</h2><p className="mt-1 text-sm text-muted">Open a screen and choose a topic to see the decision path.</p>
      <div className="mt-4 grid gap-4 md:grid-cols-2 xl:grid-cols-3">{operatingPlan.map((area) => <PlanLink key={area.id} area={area} />)}</div>
    </section>

    <section className="rounded-2xl border border-brand/20 bg-brand-soft p-5 sm:p-6">
      <div className="flex items-start gap-3"><span className="grid size-9 shrink-0 place-items-center rounded-lg bg-brand text-ink"><Icon name="shield" size={19} /></span><div><h2 className="font-semibold">The decision order</h2><p className="mt-1 text-sm leading-relaxed text-ink/80">Safety and eligibility come first. Next come confirmed bookings, the right skills and availability, then work continuity. Fair access, crew fit, preferences and travel help shape a proposal. Every worker still confirms their own booking.</p></div></div>
    </section>
  </div>
}
