import { useEffect } from 'react'
import { AppShell } from './components/AppShell'
import { ToastProvider } from './components/Toast'
import { useRoute } from './lib/router'
import { CrewLeader } from './screens/CrewLeader'
import { CrewResult } from './screens/CrewResult'
import { Overview } from './screens/Overview'
import { PhoneSim } from './screens/PhoneSim'
import { Policies } from './screens/Policies'
import { RequestCrew } from './screens/RequestCrew'
import { WageRecord } from './screens/WageRecord'
import { DemoProvider, useDemo } from './state/demo'

const TITLES = {
  overview: 'Overview',
  policies: 'Operating plan',
  request: 'Request a crew',
  crew: 'Crew result',
  wages: 'Wage record',
  sardar: 'Crew leader dashboard',
  phone: 'Worker phone simulator',
} as const

/** Finishes the simulated standby search after a short, deterministic pause. */
function ReplacementTimer() {
  const { state, dispatch } = useDemo()
  useEffect(() => {
    if (state.dropout !== 'searching') return
    const t = window.setTimeout(() => dispatch({ type: 'fillReplacement' }), 1400)
    return () => window.clearTimeout(t)
  }, [state.dropout, dispatch])
  return null
}

/** Each proposed crew member answers their own offer call after a short, deterministic pause. */
function ProposalTimer() {
  const { state, dispatch } = useDemo()
  const pending = !!state.proposal && !state.proposalAnswered
  useEffect(() => {
    if (!pending) return
    const t = window.setTimeout(() => dispatch({ type: 'proposalAnswers' }), 1800)
    return () => window.clearTimeout(t)
  }, [pending, dispatch])
  return null
}

function Screens() {
  const { route, param } = useRoute()
  useEffect(() => {
    document.title = `${TITLES[route]} · KaajKoi`
  }, [route])
  return (
    <AppShell route={route}>
      <div key={route} className="kk-fade-in">
        {route === 'overview' && <Overview />}
        {route === 'policies' && <Policies />}
        {route === 'request' && <RequestCrew />}
        {route === 'crew' && <CrewResult />}
        {route === 'wages' && <WageRecord />}
        {route === 'sardar' && <CrewLeader />}
        {route === 'phone' && <PhoneSim param={param} />}
      </div>
    </AppShell>
  )
}

export default function App() {
  return (
    <DemoProvider>
      <ToastProvider>
        <ReplacementTimer />
        <ProposalTimer />
        <Screens />
      </ToastProvider>
    </DemoProvider>
  )
}
