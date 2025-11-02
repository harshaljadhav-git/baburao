import { StatsCard } from "@/components/stats-card";
import { JobCard } from "@/components/job-card";
import { CampaignCard } from "@/components/campaign-card";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { TrendingUp, Send, Calendar, Target, Plus, Zap } from "lucide-react";
import { useQuery } from "@tanstack/react-query";
import { useLocation } from "wouter";
import type { Job, Campaign } from "@shared/schema";
import heroImage from "@assets/generated_images/AI_automation_hero_illustration_e9ea8255.png";

interface Stats {
  totalJobs: number;
  totalApplications: number;
  appliedToday: number;
  activeCampaigns: number;
  successRate: number;
  platformBreakdown: {
    indeed: number;
    linkedin: number;
    greenhouse: number;
  };
}

export default function Dashboard() {
  const [, navigate] = useLocation();

  const { data: stats, isLoading: statsLoading } = useQuery<Stats>({
    queryKey: ["/api/stats"],
  });

  const { data: jobs = [], isLoading: jobsLoading } = useQuery<Job[]>({
    queryKey: ["/api/jobs"],
    select: (data) => data
      .filter((job) => (job.matchScore || 0) >= 70)
      .sort((a, b) => (b.matchScore || 0) - (a.matchScore || 0))
      .slice(0, 6),
  });

  const { data: campaigns = [], isLoading: campaignsLoading } = useQuery<Campaign[]>({
    queryKey: ["/api/campaigns"],
    select: (data) => data.slice(0, 3),
  });
  return (
    <div className="space-y-8">
      <section className="relative overflow-hidden rounded-lg bg-gradient-to-br from-primary/10 via-primary/5 to-background p-8 md:p-12">
        <div className="relative z-10">
          <h1 className="text-3xl md:text-4xl font-bold mb-2">Welcome Back!</h1>
          <p className="text-muted-foreground mb-6 max-w-2xl">
            Your AI-powered job application agent is working to find and apply to the best opportunities for you.
          </p>
          <div className="flex gap-3 flex-wrap">
            <Button onClick={() => navigate("/campaigns")} data-testid="button-start-campaign">
              <Zap className="h-4 w-4 mr-2" />
              Start New Campaign
            </Button>
            <Button variant="outline" onClick={() => navigate("/jobs")} data-testid="button-search-jobs">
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
            value={statsLoading ? "..." : stats?.totalApplications || 0}
            description="Total applications"
            icon={Send}
          />
          <StatsCard
            title="Success Rate"
            value={statsLoading ? "..." : `${stats?.successRate || 0}%`}
            description="Applied jobs"
            icon={TrendingUp}
          />
          <StatsCard
            title="Jobs Found"
            value={statsLoading ? "..." : stats?.totalJobs || 0}
            description="Matching positions"
            icon={Calendar}
          />
          <StatsCard
            title="Active Campaigns"
            value={statsLoading ? "..." : stats?.activeCampaigns || 0}
            description="Currently running"
            icon={Target}
          />
        </div>
      </section>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <section className="lg:col-span-2 space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="text-2xl font-semibold">Recently Matched Jobs</h2>
            <Button variant="ghost" onClick={() => navigate("/jobs")} data-testid="button-view-all-jobs">View All</Button>
          </div>
          {jobsLoading ? (
            <div className="text-center text-muted-foreground py-8">Loading jobs...</div>
          ) : jobs.length === 0 ? (
            <Card className="p-8 text-center">
              <p className="text-muted-foreground mb-4">No jobs found yet. The scraper will run every 6 hours to find matching opportunities.</p>
              <Button onClick={() => navigate("/settings")}>
                Configure Your Profile
              </Button>
            </Card>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {jobs.map((job) => (
                <JobCard 
                  key={job.id} 
                  id={job.id}
                  title={job.title}
                  company={job.company}
                  location={job.location}
                  salary={job.salary}
                  jobType={job.jobType}
                  matchScore={job.matchScore || 0}
                  tags={job.tags || []}
                  platform={job.platform}
                />
              ))}
            </div>
          )}
        </section>

        <section className="space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="text-2xl font-semibold">Active Campaigns</h2>
            <Button 
              variant="ghost" 
              size="icon" 
              onClick={() => navigate("/campaigns")} 
              data-testid="button-add-campaign"
            >
              <Plus className="h-4 w-4" />
            </Button>
          </div>
          {campaignsLoading ? (
            <div className="text-center text-muted-foreground py-4">Loading campaigns...</div>
          ) : campaigns.length === 0 ? (
            <Card className="p-6 text-center">
              <p className="text-muted-foreground mb-4">No campaigns yet. Create one to start automatically applying to jobs.</p>
              <Button onClick={() => navigate("/campaigns")}>
                <Plus className="h-4 w-4 mr-2" />
                Create Campaign
              </Button>
            </Card>
          ) : (
            <div className="space-y-4">
              {campaigns.map((campaign) => {
                const stats = {
                  applied: 0,
                  pending: 0,
                  interviews: 0
                };
                const createdDate = new Date(campaign.createdAt);
                const createdText = createdDate.toLocaleDateString();
                
                return (
                  <CampaignCard 
                    key={campaign.id} 
                    id={campaign.id}
                    name={campaign.name}
                    targetRole={campaign.keywords?.join(", ") || "Not specified"}
                    isActive={campaign.isActive}
                    stats={stats}
                    createdAt={createdText}
                  />
                );
              })}
            </div>
          )}
        </section>
      </div>

      <section>
        <Card>
          <CardHeader>
            <CardTitle>Quick Actions</CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            <div className="flex items-center justify-between p-3 rounded-md bg-muted/50">
              <div>
                <p className="font-medium">View All Applications</p>
                <p className="text-sm text-muted-foreground">Track your application status</p>
              </div>
              <Button 
                variant="outline" 
                size="sm" 
                onClick={() => navigate("/applications")}
                data-testid="button-view-applications"
              >
                View
              </Button>
            </div>
            <div className="flex items-center justify-between p-3 rounded-md bg-muted/50">
              <div>
                <p className="font-medium">Configure Settings</p>
                <p className="text-sm text-muted-foreground">Set up your profile and preferences</p>
              </div>
              <Button 
                variant="outline" 
                size="sm" 
                onClick={() => navigate("/settings")}
                data-testid="button-goto-settings"
              >
                Settings
              </Button>
            </div>
          </CardContent>
        </Card>
      </section>
    </div>
  );
}
