import type { IconName } from '../components/Icon'
import type { Route } from '../lib/router'

export type PlanOption = { title: string; summary: string; steps: string[] }
export type PlanArea = { id: string; title: string; intro: string; route: Route; icon: IconName; options: PlanOption[] }

export const operatingPlan: PlanArea[] = [
  {
    id: 'booking', title: 'Booking & scheduling', route: 'request', icon: 'calendar',
    intro: 'Set clear terms before a worker is asked to commit.',
    options: [
      { title: 'Dates can change', summary: 'Keep confirmed days separate from estimated duration.', steps: ['Book only the committed days.', 'For an extension or reschedule, check availability and explain the new dates and wage.', 'Finalise the change only after each worker agrees.'] },
      { title: 'Early finish or cancellation', summary: 'Give notice, settle completed work, and release unused days.', steps: ['Record the date and reason for the change.', 'Calculate earned wages and any compensation under the agreed terms and applicable law.', 'Make released workers available for other jobs.'] },
      { title: 'Rain or site delay', summary: 'Pause work without silently changing the agreement.', steps: ['Record the interruption and any payable waiting time.', 'Offer revised dates to the existing crew first.', 'Confirm worker availability and consent before resuming.'] },
      { title: 'Site or role changes', summary: 'A different location or task needs a new agreement.', steps: ['Share the new location, travel needs, duties and required skills.', 'Agree on any wage or transport adjustment.', 'Keep the original terms until workers accept the revised ones.'] },
    ],
  },
  {
    id: 'crew', title: 'Crew & allocation', route: 'crew', icon: 'users',
    intro: 'Build a workable crew while protecting existing commitments.',
    options: [
      { title: 'No overlapping bookings', summary: 'A confirmed worker is reserved for those dates.', steps: ['Check the worker’s date-based availability.', 'Protect an earlier confirmed booking.', 'Treat a new crew as a proposal until each worker accepts.'] },
      { title: 'Crew size changes', summary: 'Add workers or release individuals under the same job.', steps: ['Specify the new headcount, skills, dates and wage.', 'Offer only the added places to eligible workers.', 'Give released workers notice and record any agreed compensation.'] },
      { title: 'Replacement & standby', summary: 'Fill a vacancy without taking away another worker’s opportunity.', steps: ['Contact the original worker before confirming a replacement.', 'Offer the opening to available, consenting workers.', 'Set a standby time limit; agree on compensation if standby must be exclusive.'] },
      { title: 'Fair, capable selection', summary: 'Hard requirements come before preferences.', steps: ['Check safety, eligibility, skills, availability and crew dependencies.', 'Then consider continuity, fair access, experience, travel and preferences.', 'Show a reason for the proposal and seek each worker’s consent.'] },
    ],
  },
  {
    id: 'site', title: 'Attendance & site safety', route: 'crew', icon: 'hardhat',
    intro: 'Separate a promise to arrive from what actually happens on site.',
    options: [
      { title: 'Arrival & partial day', summary: 'Morning confirmation is not proof of attendance.', steps: ['Let the site supervisor record arrival and departure.', 'Let workers report delays or early departure.', 'Calculate earned pay from the verified time and agreed terms.'] },
      { title: 'Different attendance accounts', summary: 'Keep both answers visible for review.', steps: ['Store contractor and worker confirmations separately.', 'Flag mismatches without automatically deciding who is right.', 'Use a supervisor or crew leader account as supporting evidence.'] },
      { title: 'Site not ready', summary: 'Workers should not lose their record when work cannot start.', steps: ['Ask the contractor to confirm materials and a responsible site contact.', 'Record contractor-caused idle time or a site no-show.', 'Record applicable travel, waiting pay or compensation claims.'] },
      { title: 'Safety incident or complaint', summary: 'Give workers a safe reporting route.', steps: ['Record unsafe conditions, injury or harassment confidentially.', 'Provide emergency contact and incident follow-up.', 'Do not automatically penalise a worker for raising a safety concern.'] },
    ],
  },
  {
    id: 'wages', title: 'Wages & resolution', route: 'wages', icon: 'ledger',
    intro: 'Make the payment arrangement and every change understandable to both sides.',
    options: [
      { title: 'Payment schedule', summary: 'Agree when payment is due at booking time.', steps: ['Choose daily, weekly, milestone or job-completion terms.', 'Name the responsible payer and tell the worker.', 'Check payment when it is due, not before.'] },
      { title: 'Partial or advance payment', summary: 'Keep payable, paid and outstanding amounts distinct.', steps: ['Record each payment amount and date.', 'Confirm advances with both sides and show how they affect settlement.', 'Keep a partial-payment status until the balance is resolved.'] },
      { title: 'Overtime & wage changes', summary: 'Extra hours or new duties must be visible.', steps: ['Record hours beyond the agreed schedule separately.', 'Explain revised duties, rate and allowances.', 'Seek fresh worker consent and preserve the earlier agreement.'] },
      { title: 'Dispute review', summary: 'A mismatch creates a review, not a verdict.', steps: ['Keep worker and payer statements side by side.', 'Collect the relevant booking, attendance and payment history.', 'Record the review outcome and any remaining balance.'] },
    ],
  },
  {
    id: 'crew-leader', title: 'Crew leader coordination', route: 'sardar', icon: 'shield',
    intro: 'A leader coordinates a group but cannot speak for an individual worker.',
    options: [
      { title: 'Personal consent', summary: 'A proposed member remains pending until they answer.', steps: ['A leader suggests an available worker.', 'The worker hears their own job terms and confirms personally.', 'A decline or no response is not treated as a bad rating.'] },
      { title: 'Membership & selection', summary: 'A worker may belong to more than one crew.', steps: ['Record membership only with worker consent.', 'Use one availability calendar across crews.', 'Track recommendations so eligible workers are not quietly excluded.'] },
      { title: 'Clear wage and fee', summary: 'Separate worker pay from coordination charges.', steps: ['Show the worker’s agreed wage to the worker.', 'Show the full labour cost and any management fee to the contractor.', 'Name who pays the worker and allow unauthorised deductions to be disputed.'] },
    ],
  },
  {
    id: 'voice', title: 'Worker voice access', route: 'phone', icon: 'phone',
    intro: 'Important choices must work on a basic phone in clear Bangla.',
    options: [
      { title: 'Confirm the right person', summary: 'A shared number does not mean a shared identity.', steps: ['Name the worker and read out the job terms.', 'Use a worker PIN for important agreements when needed.', 'Keep the booking pending when identity cannot be verified.'] },
      { title: 'Make answers correctable', summary: 'A mistaken key press should not become a final decision.', steps: ['Read the choice back and ask for final confirmation.', 'Allow repeat or back options in the call.', 'Allow a correction within the response deadline.'] },
      { title: 'When a call is missed', summary: 'No answer is its own status.', steps: ['Retry within a stated window and ask a consenting crew leader when appropriate.', 'Begin replacement only after the deadline.', 'Do not automatically penalise a worker who could not be reached.'] },
      { title: 'Worker-initiated help', summary: 'Workers can call back for information or support.', steps: ['Offer inbound IVR or a missed-call callback.', 'Share bookings, wage balance and availability by voice.', 'Allow late-arrival reports, disputes and a human callback request.'] },
    ],
  },
]
