import { createContext, useContext, useMemo, useReducer, type ReactNode } from 'react'
import {
  DROPOUT_WORKER_ID,
  INITIAL_OFFERS,
  INITIAL_WAGES,
  OFFER_WORKER_ID,
  PROPOSAL_ANSWERS,
  SAMPLE_REQUEST,
  type CrewRequest,
  type OfferStatus,
  type WageEntry,
  type WorkerReport,
} from '../data/sample'

// In-memory state only. Refreshing the page resets everything. Nothing is sent anywhere.

export type Dropout = 'none' | 'vacant' | 'searching' | 'filled'
export type MorningCheck = 'pending' | 'coming' | 'not-coming'
export type ReviewStatus = 'open' | 'resolved' | 'unresolved'
export type CallId = 'A' | 'B' | 'C' | 'D' | 'E'

export interface TimelineEvent {
  id: string
  when: string
  text: string
  tone: 'good' | 'wait' | 'bad' | 'neutral'
}

export interface PhoneState {
  call: CallId
  step: string // 'ringing' | 'ended' | a prompt id from the call script
  log: { from: 'system' | 'worker'; text: string }[]
}

export interface DemoState {
  request: CrewRequest
  crewBuilt: boolean
  offers: Record<string, OfferStatus>
  morningCheck: MorningCheck
  dropout: Dropout
  wages: Record<string, WageEntry>
  dispute: { response: string; responseSent: boolean; review: ReviewStatus }
  timeline: TimelineEvent[]
  phone: PhoneState
  /** Crew leader proposals for the open Kazipara request: member id -> that member's own answer */
  proposal: Record<string, OfferStatus> | null
  proposalAnswered: boolean
}

const BASE_TIMELINE: TimelineEvent[] = [
  { id: 't1', when: 'Fri 11 Dec · 5:40 PM', text: 'Karim requested 3 masons and 4 helpers for Pallabi (5 days).', tone: 'neutral' },
  {
    id: 't2',
    when: 'Fri 11 Dec · 5:42 PM',
    text: "Jamal (crew leader) proposed 5 members of Jamal's crew. Each still answers on their own call.",
    tone: 'neutral',
  },
  { id: 't3', when: 'Fri 11 Dec · 5:45 PM', text: 'Offer calls placed to 7 workers.', tone: 'neutral' },
  { id: 't4', when: 'Fri 11 Dec · 6:02 PM', text: 'Faruk Hasan declined (key 2). Not penalised; place re-offered.', tone: 'bad' },
  { id: 't5', when: 'Fri 11 Dec · 6:15 PM', text: 'Mizan Ali agreed to ৳650/day (key 1).', tone: 'good' },
]

function initialState(): DemoState {
  return {
    request: structuredClone(SAMPLE_REQUEST),
    crewBuilt: false,
    offers: { ...INITIAL_OFFERS },
    morningCheck: 'pending',
    dropout: 'none',
    wages: structuredClone(INITIAL_WAGES),
    dispute: { response: '', responseSent: false, review: 'open' },
    timeline: [...BASE_TIMELINE],
    phone: { call: 'B', step: 'ringing', log: [] },
    proposal: null,
    proposalAnswered: false,
  }
}

export type Action =
  | { type: 'reset' }
  | { type: 'setRequest'; request: CrewRequest }
  | { type: 'buildCrew' }
  | { type: 'offerAnswer'; status: OfferStatus }
  | { type: 'morningCheck'; coming: boolean }
  | { type: 'dropout' }
  | { type: 'searchReplacement' }
  | { type: 'fillReplacement' }
  | { type: 'wageReport'; workerId: string; report: WorkerReport }
  | { type: 'setAttendance'; workerId: string; attendance: WageEntry['attendance'] }
  | { type: 'setPaid'; workerId: string; paid: boolean }
  | { type: 'disputeResponse'; text: string }
  | { type: 'sendDisputeResponse' }
  | { type: 'review'; status: ReviewStatus }
  | { type: 'phone'; phone: PhoneState }
  | { type: 'standbyAccept' }
  | { type: 'propose'; ids: string[] }
  | { type: 'proposalAnswers' }

let seq = 0
const ev = (when: string, text: string, tone: TimelineEvent['tone']): TimelineEvent => ({
  id: `e${++seq}`,
  when,
  text,
  tone,
})

function reducer(s: DemoState, a: Action): DemoState {
  switch (a.type) {
    case 'reset':
      return initialState()
    case 'setRequest':
      return { ...s, request: a.request }
    case 'buildCrew':
      return { ...s, crewBuilt: true }
    case 'offerAnswer': {
      if (s.offers[OFFER_WORKER_ID] === a.status) return s
      const text =
        a.status === 'agreed'
          ? 'Rahim Mia pressed 1 — agreed to ৳900/day, 8 AM–5 PM, 5 days. Agreement recorded.'
          : a.status === 'declined'
            ? 'Rahim Mia pressed 2 — declined. Not penalised; place would be re-offered.'
            : 'Rahim Mia’s offer is waiting for a response.'
      return {
        ...s,
        offers: { ...s.offers, [OFFER_WORKER_ID]: a.status },
        timeline: [...s.timeline, ev('Fri 11 Dec · 7:05 PM', text, a.status === 'agreed' ? 'good' : 'bad')],
      }
    }
    case 'morningCheck':
      if (a.coming) {
        // After a drop-out the place is already re-filled; a replayed "1" does not undo it.
        if (s.morningCheck === 'coming' || s.dropout !== 'none') return s
        return {
          ...s,
          morningCheck: 'coming',
          timeline: [...s.timeline, ev('Sat 12 Dec · 6:32 AM', 'Babul Sheikh pressed 1 on the morning check — coming.', 'good')],
        }
      }
      return reducer({ ...s, morningCheck: 'not-coming' }, { type: 'dropout' })
    case 'dropout': {
      if (s.dropout !== 'none') return s
      const absent: WageEntry = {
        ...s.wages[DROPOUT_WORKER_ID],
        attendance: 'absent',
        contractorPaid: false,
        workerReport: 'awaiting',
        absenceReason: 'Worker cancelled on the morning check — recorded with reason, not as a rating',
      }
      return {
        ...s,
        dropout: 'vacant',
        morningCheck: 'not-coming',
        wages: { ...s.wages, [DROPOUT_WORKER_ID]: absent },
        timeline: [
          ...s.timeline,
          ev('Sat 12 Dec · 6:34 AM', 'Morning check: Babul Sheikh pressed 2 — cannot come today. 1 helper place open.', 'bad'),
        ],
      }
    }
    case 'searchReplacement':
      if (s.dropout !== 'vacant') return s
      return {
        ...s,
        dropout: 'searching',
        timeline: [...s.timeline, ev('Sat 12 Dec · 6:36 AM', 'Urgent offer sent to standby helpers who are free today.', 'wait')],
      }
    case 'fillReplacement':
      if (s.dropout !== 'searching') return s
      return {
        ...s,
        dropout: 'filled',
        timeline: [
          ...s.timeline,
          ev('Sat 12 Dec · 6:41 AM', 'Shafiq Islam pressed 1 first — replacement found. Crew complete before 8 AM.', 'good'),
        ],
      }
    case 'wageReport': {
      const cur = s.wages[a.workerId]
      if (!cur) return s
      const label = { full: 'full wage received', partial: 'partly paid', none: 'not paid', awaiting: 'awaiting' }[a.report]
      return {
        ...s,
        wages: { ...s.wages, [a.workerId]: { ...cur, workerReport: a.report } },
        timeline: [
          ...s.timeline,
          ev('Sat 12 Dec · 5:45 PM', `Wage call: Rahim Mia reported “${label}”.`, a.report === 'full' ? 'good' : 'bad'),
        ],
      }
    }
    case 'setAttendance': {
      const cur = s.wages[a.workerId]
      return {
        ...s,
        wages: {
          ...s.wages,
          [a.workerId]: { ...cur, attendance: a.attendance, contractorPaid: a.attendance === 'present' ? cur.contractorPaid : false },
        },
      }
    }
    case 'setPaid':
      return { ...s, wages: { ...s.wages, [a.workerId]: { ...s.wages[a.workerId], contractorPaid: a.paid } } }
    case 'disputeResponse':
      return { ...s, dispute: { ...s.dispute, response: a.text } }
    case 'sendDisputeResponse':
      return { ...s, dispute: { ...s.dispute, responseSent: true } }
    case 'review':
      return { ...s, dispute: { ...s.dispute, review: a.status } }
    case 'phone':
      return { ...s, phone: a.phone }
    case 'standbyAccept':
      // Call D: Shafiq presses 1 on the urgent standby offer. Only meaningful while a place is open.
      if (s.dropout !== 'vacant' && s.dropout !== 'searching') return s
      return {
        ...s,
        dropout: 'filled',
        timeline: [
          ...s.timeline,
          ...(s.dropout === 'vacant'
            ? [ev('Sat 12 Dec · 6:36 AM', 'Urgent offer sent to standby helpers who are free today.', 'wait' as const)]
            : []),
          ev(
            'Sat 12 Dec · 6:41 AM',
            'Shafiq Islam pressed 1 first on the standby call — replacement found. Crew complete before 8 AM.',
            'good',
          ),
        ],
      }
    case 'propose':
      if (!a.ids.length) return s
      return { ...s, proposal: Object.fromEntries(a.ids.map((id) => [id, 'waiting' as OfferStatus])), proposalAnswered: false }
    case 'proposalAnswers':
      if (!s.proposal || s.proposalAnswered) return s
      return {
        ...s,
        proposalAnswered: true,
        proposal: Object.fromEntries(Object.keys(s.proposal).map((id) => [id, PROPOSAL_ANSWERS[id] ?? 'waiting'])),
      }
  }
}

const Ctx = createContext<{ state: DemoState; dispatch: (a: Action) => void } | null>(null)

export function DemoProvider({ children }: { children: ReactNode }) {
  const [state, dispatch] = useReducer(reducer, undefined, initialState)
  const value = useMemo(() => ({ state, dispatch }), [state])
  return <Ctx.Provider value={value}>{children}</Ctx.Provider>
}

// oxlint-disable-next-line react/only-export-components
export function useDemo() {
  const v = useContext(Ctx)
  if (!v) throw new Error('useDemo must be used inside DemoProvider')
  return v
}
