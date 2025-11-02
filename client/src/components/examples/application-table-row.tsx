import { ApplicationTableRow } from '../application-table-row'
import { Table, TableBody, TableHead, TableHeader, TableRow } from "@/components/ui/table"

export default function ApplicationTableRowExample() {
  return (
    <Table>
      <TableHeader>
        <TableRow>
          <TableHead>Company</TableHead>
          <TableHead>Position</TableHead>
          <TableHead>Applied</TableHead>
          <TableHead>Status</TableHead>
          <TableHead>Last Updated</TableHead>
          <TableHead>Platform</TableHead>
          <TableHead className="text-right">Actions</TableHead>
        </TableRow>
      </TableHeader>
      <TableBody>
        <ApplicationTableRow
          application={{
            id: "1",
            company: "Google",
            position: "Senior Software Engineer",
            appliedDate: "2024-01-15",
            status: "interview",
            lastUpdated: "2 days ago",
            platform: "LinkedIn"
          }}
        />
      </TableBody>
    </Table>
  )
}
