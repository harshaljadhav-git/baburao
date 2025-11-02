import { CampaignCard } from '../campaign-card'

export default function CampaignCardExample() {
  return (
    <CampaignCard
      id="1"
      name="Tech Startup Applications"
      targetRole="Software Engineer"
      isActive={true}
      stats={{
        applied: 45,
        pending: 12,
        interviews: 3
      }}
      createdAt="2 weeks ago"
    />
  )
}
