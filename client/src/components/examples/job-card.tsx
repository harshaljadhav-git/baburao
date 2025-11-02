import { JobCard } from '../job-card'

export default function JobCardExample() {
  return (
    <JobCard
      id="1"
      title="Senior Full Stack Engineer"
      company="TechCorp Inc."
      location="San Francisco, CA"
      salary="$120k - $150k"
      jobType="Full-time"
      matchScore={92}
      tags={["React", "Node.js", "TypeScript"]}
      platform="LinkedIn"
    />
  )
}
