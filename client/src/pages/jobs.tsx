import { useState } from "react";
import { JobCard } from "@/components/job-card";
import { EmptyState } from "@/components/empty-state";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Slider } from "@/components/ui/slider";
import { Switch } from "@/components/ui/switch";
import { Search, SlidersHorizontal } from "lucide-react";
import emptyJobsImage from "@assets/generated_images/Empty_state_no_jobs_5283063e.png";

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
  {
    id: "4",
    title: "Backend Developer",
    company: "CloudTech",
    location: "Remote",
    salary: "$115k - $145k",
    jobType: "Full-time",
    matchScore: 90,
    tags: ["Go", "Kubernetes", "Docker"],
    platform: "Workday",
  },
  {
    id: "5",
    title: "DevOps Engineer",
    company: "DataCorp",
    location: "Austin, TX",
    salary: "$105k - $135k",
    jobType: "Full-time",
    matchScore: 82,
    tags: ["AWS", "Terraform", "CI/CD"],
    platform: "LinkedIn",
  },
  {
    id: "6",
    title: "Mobile Developer",
    company: "AppStudio",
    location: "Seattle, WA",
    salary: "$100k - $125k",
    jobType: "Full-time",
    matchScore: 78,
    tags: ["React Native", "iOS", "Android"],
    platform: "Indeed",
  },
];

export default function Jobs() {
  const [searchQuery, setSearchQuery] = useState("");
  const [matchScore, setMatchScore] = useState([70]);
  const [remoteOnly, setRemoteOnly] = useState(false);
  const [showFilters, setShowFilters] = useState(true);

  //todo: remove mock functionality
  const filteredJobs = mockJobs.filter(job => {
    const matchesSearch = job.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         job.company.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesScore = job.matchScore >= matchScore[0];
    const matchesRemote = !remoteOnly || job.location.toLowerCase().includes("remote");
    return matchesSearch && matchesScore && matchesRemote;
  });

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold mb-2">Search Jobs</h1>
        <p className="text-muted-foreground">
          Browse and apply to jobs across LinkedIn, Indeed, Greenhouse, and Workday
        </p>
      </div>

      <div className="flex gap-4 flex-col md:flex-row">
        <div className="flex-1">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            <Input
              placeholder="Search by job title, company, or keywords..."
              className="pl-10"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              data-testid="input-search-jobs"
            />
          </div>
        </div>
        <Button
          variant="outline"
          onClick={() => setShowFilters(!showFilters)}
          data-testid="button-toggle-filters"
        >
          <SlidersHorizontal className="h-4 w-4 mr-2" />
          Filters
        </Button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
        {showFilters && (
          <aside className="lg:col-span-1">
            <Card className="sticky top-4">
              <CardHeader>
                <CardTitle>Filters</CardTitle>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="space-y-2">
                  <Label>Minimum Match Score: {matchScore[0]}%</Label>
                  <Slider
                    value={matchScore}
                    onValueChange={setMatchScore}
                    min={0}
                    max={100}
                    step={5}
                    data-testid="slider-match-score"
                  />
                </div>
                <div className="flex items-center justify-between">
                  <Label htmlFor="remote-only">Remote Only</Label>
                  <Switch
                    id="remote-only"
                    checked={remoteOnly}
                    onCheckedChange={setRemoteOnly}
                    data-testid="switch-remote-only"
                  />
                </div>
                <Button
                  variant="outline"
                  className="w-full"
                  onClick={() => {
                    setSearchQuery("");
                    setMatchScore([70]);
                    setRemoteOnly(false);
                  }}
                  data-testid="button-clear-filters"
                >
                  Clear Filters
                </Button>
              </CardContent>
            </Card>
          </aside>
        )}

        <div className={showFilters ? "lg:col-span-3" : "lg:col-span-4"}>
          <div className="mb-4 flex items-center justify-between">
            <p className="text-sm text-muted-foreground">
              {filteredJobs.length} jobs found
            </p>
          </div>

          {filteredJobs.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
              {filteredJobs.map((job) => (
                <JobCard key={job.id} {...job} />
              ))}
            </div>
          ) : (
            <Card>
              <EmptyState
                image={emptyJobsImage}
                title="No jobs match your criteria"
                description="Try adjusting your filters or search terms to find more opportunities"
                actionLabel="Clear Filters"
                onAction={() => {
                  setSearchQuery("");
                  setMatchScore([70]);
                  setRemoteOnly(false);
                }}
              />
            </Card>
          )}
        </div>
      </div>
    </div>
  );
}
