import { Icon, type IconName } from '../components/Icon'
import { LinkButton } from '../components/ui'
import { href } from '../lib/router'

const benefits: { icon: IconName; title: string; text: string }[] = [
  { icon: 'users', title: 'A crew you can plan around', text: 'See who has agreed, who is still deciding, and where a replacement is needed.' },
  { icon: 'phone', title: 'A voice for every worker', text: 'Job details reach workers on an ordinary Bangla phone call, with a personal answer by keypad.' },
  { icon: 'ledger', title: 'A clearer work record', text: 'Keep the agreed terms, attendance and each side’s wage response in one place.' },
]

const steps: { n: string; icon: IconName; title: string; text: string; route: string }[] = [
  { n: '01', icon: 'clipboard', title: 'Request the crew', text: 'Enter the site, dates, hours, trades and daily wage for each role.', route: href('request') },
  { n: '02', icon: 'phone', title: 'Hear and agree', text: 'Each proposed worker hears the terms in Bangla and answers for themselves.', route: href('phone', 'B') },
  { n: '03', icon: 'swap', title: 'Keep work moving', text: 'A morning check shows who can attend and helps fill an open place.', route: href('crew') },
  { n: '04', icon: 'ledger', title: 'Record the day', text: 'Attendance and wage responses stay visible to both sides for review.', route: href('wages') },
]

const roles: { icon: IconName; title: string; text: string; detail: string; link: string; action: string }[] = [
  { icon: 'hardhat', title: 'Contractors', text: 'Organise crews with less uncertainty.', detail: 'Request by trade, track individual answers and keep a daily record of work and wages.', link: href('request'), action: 'Request a crew' },
  { icon: 'users', title: 'Crew leaders', text: 'Coordinate the people you know.', detail: 'Propose available members, see their own responses and follow the crew’s work status.', link: href('sardar'), action: 'Open crew dashboard' },
  { icon: 'phone', title: 'Workers', text: 'Stay included on any phone.', detail: 'Hear the location, schedule and wage in Bangla. Accept or decline personally by keypad.', link: href('phone', 'B'), action: 'Try the phone demo' },
]

export function Overview() {
  return (
    <div className="flex flex-col gap-20 sm:gap-24">
      <section className="overflow-hidden rounded-[28px] bg-ink text-white lg:grid lg:min-h-[590px] lg:grid-cols-[.98fr_1.02fr]">
        <div className="order-2 flex flex-col justify-center px-6 py-9 sm:px-10 sm:py-12 lg:order-1 lg:px-14 lg:py-16">
          <p className="inline-flex w-fit items-center gap-2 rounded-full border border-white/20 px-3 py-1.5 text-xs font-bold uppercase tracking-[.16em] text-brand-hover"><span className="size-1.5 rounded-full bg-brand" /> Voice-first construction coordination</p>
          <h1 className="mt-7 max-w-[620px] text-[clamp(2.45rem,4.3vw,4.7rem)] font-semibold leading-[1.07] tracking-[-.045em]">Build a better workday, <span className="text-brand-hover">together.</span></h1>
          <p className="mt-6 max-w-[540px] text-base leading-relaxed text-white/75 sm:text-lg">KaajKoi helps Bangladesh’s construction crews agree on the job, arrive ready, and keep a clear record of the work and wage. Workers can take part with any phone.</p>
          <div className="mt-8 flex flex-wrap gap-3">
            <LinkButton href={href('request')} variant="primary" iconRight="arrowRight" className="px-5 py-3">Explore the live demo</LinkButton>
            <LinkButton href={href('policies')} className="border-white/25 bg-transparent px-5 py-3 text-white hover:bg-white/10" icon="shield">See our operating plan</LinkButton>
          </div>
          <p className="mt-7 flex items-center gap-2 text-xs text-white/55"><Icon name="info" size={14} /> Interactive frontend concept with fictional demo data</p>
        </div>
        <div className="relative order-1 min-h-[280px] lg:order-2 lg:min-h-full">
          <img src="./images/kaajkoi-crew.jpg" alt="Construction workers discussing a building job together on site" className="absolute inset-0 h-full w-full object-cover object-[67%_center]" fetchPriority="high" />
          <div className="absolute inset-0 bg-gradient-to-t from-ink/30 via-transparent to-transparent lg:bg-gradient-to-r lg:from-ink/25 lg:via-transparent lg:to-transparent" aria-hidden="true" />
          <div className="absolute bottom-5 left-5 rounded-xl border border-white/30 bg-ink/75 px-4 py-2.5 text-xs font-semibold text-white backdrop-blur-sm sm:bottom-7 sm:left-7">Built around real site coordination</div>
        </div>
      </section>

      <section aria-labelledby="benefits-title" className="grid gap-8 lg:grid-cols-[.78fr_1.22fr] lg:gap-14">
        <div>
          <p className="text-xs font-bold uppercase tracking-[.18em] text-brand-strong">Why KaajKoi</p>
          <h2 id="benefits-title" className="mt-3 text-3xl font-semibold leading-tight tracking-tight sm:text-4xl">Construction moves fast. The information should keep up.</h2>
          <p className="mt-4 max-w-md text-base leading-relaxed text-muted">A job can change before the first brick is laid. KaajKoi brings the crew request, worker agreement, attendance and wage record into a shared workflow.</p>
        </div>
        <div className="grid gap-3 sm:grid-cols-3 lg:grid-cols-1">
          {benefits.map((item) => <article key={item.title} className="flex gap-4 rounded-2xl border border-line bg-surface p-5 shadow-[0_10px_28px_-24px_rgba(27,43,37,.35)]">
            <span className="grid size-11 shrink-0 place-items-center rounded-xl bg-brand-soft text-brand-strong"><Icon name={item.icon} size={21} /></span>
            <div><h3 className="font-semibold">{item.title}</h3><p className="mt-1 text-sm leading-relaxed text-muted">{item.text}</p></div>
          </article>)}
        </div>
      </section>

      <section id="how-it-works" aria-labelledby="how-title" className="scroll-mt-28">
        <div className="flex flex-wrap items-end justify-between gap-4"><div><p className="text-xs font-bold uppercase tracking-[.18em] text-brand-strong">Simple from start to finish</p><h2 id="how-title" className="mt-3 text-3xl font-semibold tracking-tight sm:text-4xl">How KaajKoi works</h2></div><a href={href('request')} className="inline-flex items-center gap-2 text-sm font-semibold text-brand-strong hover:underline">Walk through the demo <Icon name="arrowRight" size={16} /></a></div>
        <ol className="mt-7 grid gap-4 md:grid-cols-2 xl:grid-cols-4">{steps.map((step) => <li key={step.n}><a href={step.route} className="group flex h-full flex-col rounded-2xl border border-line bg-surface p-6 transition-all hover:-translate-y-1 hover:border-brand/50 hover:shadow-lg"><div className="flex items-center justify-between"><span className="grid size-11 place-items-center rounded-xl bg-ink text-white"><Icon name={step.icon} size={21} /></span><span className="text-sm font-bold text-brand-strong">{step.n}</span></div><h3 className="mt-7 text-lg font-semibold">{step.title}</h3><p className="mt-2 text-sm leading-relaxed text-muted">{step.text}</p><span className="mt-auto inline-flex items-center gap-1 pt-6 text-sm font-semibold text-brand-strong">View this step <Icon name="arrowRight" size={15} className="transition-transform group-hover:translate-x-1" /></span></a></li>)}</ol>
      </section>

      <section className="grid overflow-hidden rounded-[28px] bg-[#e9e4da] lg:grid-cols-2">
        <img src="./images/kaajkoi-worker-phone.jpg" alt="A construction worker using a basic keypad phone at a building site" className="h-[360px] w-full object-cover object-[42%_center] lg:h-[530px]" />
        <div className="flex flex-col justify-center px-6 py-10 sm:px-10 lg:px-14"><p className="text-xs font-bold uppercase tracking-[.18em] text-brand-strong">Designed for every worker</p><h2 className="mt-3 text-3xl font-semibold leading-tight tracking-tight sm:text-4xl">No smartphone needed. Every answer is personal.</h2><p className="mt-5 text-base leading-relaxed text-muted">Workers hear the site, date, hours and wage in Bangla on a normal phone call. A key press records their own decision. A crew leader can suggest a worker, but cannot accept for them.</p><ul className="mt-6 space-y-3 text-sm font-medium">{['Plain Bangla voice prompts', 'Accept or decline by keypad', 'The agreed wage stays on record'].map((item) => <li key={item} className="flex items-center gap-2.5"><span className="grid size-6 place-items-center rounded-full bg-brand text-ink"><Icon name="check" size={14} /></span>{item}</li>)}</ul><a href={href('phone', 'B')} className="mt-8 inline-flex w-fit items-center gap-2 text-sm font-bold text-brand-strong hover:underline">Try the worker phone <Icon name="arrowRight" size={16} /></a></div>
      </section>

      <section id="who-its-for" aria-labelledby="roles-title" className="scroll-mt-28">
        <div className="max-w-2xl"><p className="text-xs font-bold uppercase tracking-[.18em] text-brand-strong">One crew, three perspectives</p><h2 id="roles-title" className="mt-3 text-3xl font-semibold tracking-tight sm:text-4xl">Built for everyone involved in the job</h2><p className="mt-3 text-base leading-relaxed text-muted">The same request connects the contractor, the crew leader and each worker while keeping their responsibilities clear.</p></div>
        <div className="mt-7 grid gap-4 md:grid-cols-3">{roles.map((role) => <article key={role.title} className="flex flex-col rounded-2xl border border-line bg-surface p-6"><span className="grid size-12 place-items-center rounded-xl bg-brand-soft text-brand-strong"><Icon name={role.icon} size={23} /></span><h3 className="mt-6 text-xl font-semibold">{role.title}</h3><p className="mt-2 font-medium text-ink/80">{role.text}</p><p className="mt-3 text-sm leading-relaxed text-muted">{role.detail}</p><a href={role.link} className="mt-auto inline-flex items-center gap-2 pt-7 text-sm font-bold text-brand-strong hover:underline">{role.action} <Icon name="arrowRight" size={15} /></a></article>)}</div>
      </section>

      <section className="overflow-hidden rounded-[28px] bg-ink px-6 py-10 text-white sm:px-10 lg:flex lg:items-center lg:justify-between lg:gap-10 lg:px-14 lg:py-12"><div className="max-w-2xl"><p className="text-xs font-bold uppercase tracking-[.18em] text-brand-hover">Beyond the first booking</p><h2 className="mt-3 text-3xl font-semibold tracking-tight sm:text-4xl">A plan for the whole workday.</h2><p className="mt-3 text-base leading-relaxed text-white/70">Explore how KaajKoi plans to handle schedule changes, replacements, site safety, payment and dispute review in each part of the product.</p></div><LinkButton href={href('policies')} variant="primary" iconRight="arrowRight" className="mt-6 shrink-0 px-5 py-3 lg:mt-0">Explore the operating plan</LinkButton></section>
    </div>
  )
}
