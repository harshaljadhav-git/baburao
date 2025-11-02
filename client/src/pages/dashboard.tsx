import { StatsCard } from "@/components/stats-card";
import { JobCard } from "@/components/job-card";
import { CampaignCard } from "@/components/campaign-card";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { TrendingUp, Send, Calendar, Target, Plus, Zap } from "lucide-react";
import heroImage from "@assets/generated_images/AI_automation_hero_illustration_e9ea8255.png";

//todo: remove mock functionality
const mockJobs = [
  {
    id: "1",
    title: "Senior Full Stack Engineer",
    company: "TechCorp Inc.",
    location: "San Francisco, CA",
    salary: "$120k - $150k",
    jobType: "Full-time",
    matchScore: 92,
    tags: ["React", "Node.js", "TypeScript"],
    platform: "LinkedIn",
  },
  {
    id: "2",
    title: "Frontend Developer",
    company: "StartupXYZ",
    location: "Remote",
    salary: "$100k - $130k",
    jobType: "Full-time",
    matchScore: 88,
    tags: ["Vue.js", "JavaScript", "CSS"],
    platform: "Indeed",
  },
  {
    id: "3",
    title: "Software Engineer",
    company: "MegaCorp",
    location: "New York, NY",
    salary: "$110k - $140k",
    jobType: "Full-time",
    matchScore: 85,
    tags: ["Python", "Django", "AWS"],
    platform: "Greenhouse",
  },
];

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
    isActive: false,
    stats: { applied: 23, pending: 5, interviews: 1 },
    createdAt: "1 month ago",
  },
];

export default function Dashboard() {
  return (
    <div className="space-y-8">
      <section className="relative overflow-hidden rounded-lg bg-gradient-to-br from-primary/10 via-primary/5 to-background p-8 md:p-12">
        <div className="relative z-10">
          <h1 className="text-3xl md:text-4xl font-bold mb-2">Welcome Back!</h1>
          <p className="text-muted-foreground mb-6 max-w-2xl">
            Your AI-powered job application agent is working to find and apply to the best opportunities for you.
          </p>
          <div className="flex gap-3 flex-wrap">
            <Button data-testid="button-start-campaign">
              <Zap className="h-4 w-4 mr-2" />
              Start New Campaign
            </Button>
            <Button variant="outline" data-testid="button-search-jobs">
              Search Jobs
            </Button>
          </div>
        </div>
        <div className="absolute right-0 top-0 h-full w-1/3 opacity-20 hidden md:block">
          <img src={heroImage} alt="AI Automation" className="h-full w-full object-cover" />
        </div>
      </section>

      <section>
        <h2 className="text-2xl font-semibold mb-4">Overview</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          <StatsCard
            title="Applications Sent"
            value={24}
            description="This week"
            icon={Send}
            trend={{ value: 12, isPositive: true }}
          />
          <StatsCard
            title="Response Rate"
            value="18%"
            description="Above average"
            icon={TrendingUp}
            trend={{ value: 3, isPositive: true }}
          />
          <StatsCard
            title="Interviews Scheduled"
            value={5}
            description="Next 2 weeks"
            icon={Calendar}
          />
          <StatsCard
            title="Active Campaigns"
            value={2}
            description="Currently running"
            icon={Target}
          />
        </div>
      </section>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <section className="lg:col-span-2 space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="text-2xl font-semibold">Recently Matched Jobs</h2>
            <Button variant="ghost" data-testid="button-view-all-jobs">View All</Button>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {mockJobs.map((job) => (
              <JobCard key={job.id} {...job} />
            ))}
          </div>
        </section>

        <section className="space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="text-2xl font-semibold">Active Campaigns</h2>
            <Button variant="ghost" size="icon" data-testid="button-add-campaign">
              <Plus className="h-4 w-4" />
            </Button>
          </div>
          <div className="space-y-4">
            {mockCampaigns.map((campaign) => (
              <CampaignCard key={campaign.id} {...campaign} />
            ))}
          </div>
        </section>
      </div>

      <section>
        <Card>
          <CardHeader>
            <CardTitle>Upcoming Actions</CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            <div className="flex items-center justify-between p-3 rounded-md bg-muted/50">
              <div>
                <p className="font-medium">Interview with Google</p>
                <p className="text-sm text-muted-foreground">Tomorrow at 2:00 PM</p>
              </div>
              <Button variant="outline" size="sm" data-testid="button-prepare-interview">Prepare</Button>
            </div>
            <div className="flex items-center justify-between p-3 rounded-md bg-muted/50">
              <div>
                <p className="font-medium">Follow up with Amazon</p>
                <p className="text-sm text-muted-foreground">Application pending for 5 days</p>
              </div>
              <Button variant="outline" size="sm" data-testid="button-send-followup">Send Follow-up</Button>
            </div>
          </CardContent>
        </Card>
      </section>
    </div>
  );
}
