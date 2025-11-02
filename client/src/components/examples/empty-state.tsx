import { EmptyState } from '../empty-state'
import { Search } from 'lucide-react'

export default function EmptyStateExample() {
  return (
    <EmptyState
      icon={Search}
      title="No jobs found"
      description="Try adjusting your search filters to find more opportunities"
      actionLabel="Clear Filters"
    />
  )
}
