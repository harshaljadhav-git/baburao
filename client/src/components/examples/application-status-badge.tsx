import { ApplicationStatusBadge } from '../application-status-badge'

export default function ApplicationStatusBadgeExample() {
  return (
    <div className="flex gap-2 flex-wrap">
      <ApplicationStatusBadge status="pending" />
      <ApplicationStatusBadge status="applied" />
      <ApplicationStatusBadge status="reviewing" />
      <ApplicationStatusBadge status="interview" />
      <ApplicationStatusBadge status="rejected" />
    </div>
  )
}
