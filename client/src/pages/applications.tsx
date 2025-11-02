import { useState } from "react";
import { ApplicationTableRow } from "@/components/application-table-row";
import { EmptyState } from "@/components/empty-state";
import { Card } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Table, TableBody, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { ApplicationStatus } from "@/components/application-status-badge";
import emptyApplicationsImage from "@assets/generated_images/Empty_state_no_applications_fde15408.png";

//todo: remove mock functionality
const mockApplications = [
  {
    id: "1",
    company: "Google",
    position: "Senior Software Engineer",
    appliedDate: "2024-01-15",
    status: "interview" as ApplicationStatus,
    lastUpdated: "2 days ago",
    platform: "LinkedIn",
  },
  {
    id: "2",
    company: "Amazon",
    position: "Full Stack Developer",
    appliedDate: "2024-01-14",
    status: "reviewing" as ApplicationStatus,
    lastUpdated: "5 days ago",
    platform: "Indeed",
  },
  {
    id: "3",
    company: "Microsoft",
    position: "Cloud Engineer",
    appliedDate: "2024-01-12",
    status: "applied" as ApplicationStatus,
    lastUpdated: "1 week ago",
    platform: "Greenhouse",
  },
  {
    id: "4",
    company: "Meta",
    position: "Frontend Engineer",
    appliedDate: "2024-01-10",
    status: "rejected" as ApplicationStatus,
    lastUpdated: "3 days ago",
    platform: "Workday",
  },
  {
    id: "5",
    company: "Apple",
    position: "iOS Developer",
    appliedDate: "2024-01-08",
    status: "pending" as ApplicationStatus,
    lastUpdated: "1 day ago",
    platform: "LinkedIn",
  },
];

export default function Applications() {
  const [activeTab, setActiveTab] = useState("all");

  //todo: remove mock functionality
  const filteredApplications = mockApplications.filter(app => {
    if (activeTab === "all") return true;
    if (activeTab === "active") return !["rejected"].includes(app.status);
    if (activeTab === "interview") return app.status === "interview";
    if (activeTab === "rejected") return app.status === "rejected";
    return true;
  });

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold mb-2">Applications</h1>
        <p className="text-muted-foreground">
          Track and manage all your job applications in one place
        </p>
      </div>

      <Tabs value={activeTab} onValueChange={setActiveTab}>
        <TabsList>
          <TabsTrigger value="all" data-testid="tab-all-applications">
            All ({mockApplications.length})
          </TabsTrigger>
          <TabsTrigger value="active" data-testid="tab-active-applications">
            Active ({mockApplications.filter(a => !["rejected"].includes(a.status)).length})
          </TabsTrigger>
          <TabsTrigger value="interview" data-testid="tab-interview-applications">
            Interviews ({mockApplications.filter(a => a.status === "interview").length})
          </TabsTrigger>
          <TabsTrigger value="rejected" data-testid="tab-rejected-applications">
            Rejected ({mockApplications.filter(a => a.status === "rejected").length})
          </TabsTrigger>
        </TabsList>

        <TabsContent value={activeTab} className="mt-6">
          {filteredApplications.length > 0 ? (
            <Card>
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
                  {filteredApplications.map((application) => (
                    <ApplicationTableRow key={application.id} application={application} />
                  ))}
                </TableBody>
              </Table>
            </Card>
          ) : (
            <Card>
              <EmptyState
                image={emptyApplicationsImage}
                title="No applications found"
                description="Start applying to jobs to see them here"
                actionLabel="Search Jobs"
              />
            </Card>
          )}
        </TabsContent>
      </Tabs>
    </div>
  );
}
