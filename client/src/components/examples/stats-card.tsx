import { StatsCard } from '../stats-card'
import { TrendingUp } from 'lucide-react'

export default function StatsCardExample() {
  return (
    <StatsCard
      title="Applications Sent"
      value={24}
      description="This week"
      icon={TrendingUp}
      trend={{ value: 12, isPositive: true }}
    />
  )
}
