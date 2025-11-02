import { CampaignCard } from "@/components/campaign-card";
import { EmptyState } from "@/components/empty-state";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Plus, Zap } from "lucide-react";

//todo: remove mock functionality
const mockCampaigns = [
  {
    id: "1",
    name: "Tech Startup Applications",
    targetRole: "Software Engineer",
    isActive: true,
    stats: { applied: 45, pending: 12, interviews: 3 },
    createdAt: "2 weeks ago",
  },
  {
    id: "2",
    name: "Remote Opportunities",
    targetRole: "Full Stack Developer",
    isActive: true,
    stats: { applied: 23, pending: 5, interviews: 1 },
    createdAt: "1 month ago",
  },
  {
    id: "3",
    name: "Senior Positions",
    targetRole: "Senior Software Engineer",
    isActive: false,
    stats: { applied: 18, pending: 3, interviews: 2 },
    createdAt: "3 weeks ago",
  },
];

export default function Campaigns() {
  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold mb-2">Campaigns</h1>
          <p className="text-muted-foreground">
            Create and manage automated job application campaigns
          </p>
        </div>
        <Button data-testid="button-create-campaign">
          <Plus className="h-4 w-4 mr-2" />
          New Campaign
        </Button>
      </div>

      {mockCampaigns.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {mockCampaigns.map((campaign) => (
            <CampaignCard key={campaign.id} {...campaign} />
          ))}
        </div>
      ) : (
        <Card>
          <EmptyState
            icon={Zap}
            title="No campaigns yet"
            description="Create your first campaign to start automating job applications"
            actionLabel="Create Campaign"
          />
        </Card>
      )}

      <Card className="p-6">
        <div className="flex items-start gap-4">
          <div className="p-3 rounded-lg bg-primary/10">
            <Zap className="h-6 w-6 text-primary" />
          </div>
          <div>
            <h3 className="font-semibold mb-1">What are campaigns?</h3>
            <p className="text-sm text-muted-foreground">
              Campaigns allow you to automate job applications based on your preferences. Set your target role, 
              location, and other criteria, and let the AI apply to matching jobs automatically. You can pause or 
              adjust campaigns anytime.
            </p>
          </div>
        </div>
      </Card>
    </div>
  );
}
