import { Card, CardContent, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { MapPin, DollarSign, Briefcase, Building2, ExternalLink, Bookmark } from "lucide-react";
import { useState } from "react";

interface JobCardProps {
  id: string;
  title: string;
  company: string;
  location: string;
  salary?: string;
  jobType: string;
  matchScore: number;
  tags: string[];
  platform: string;
  onApply?: () => void;
  onSave?: () => void;
  onViewDetails?: () => void;
}

export function JobCard({
  id,
  title,
  company,
  location,
  salary,
  jobType,
  matchScore,
  tags,
  platform,
  onApply,
  onSave,
  onViewDetails,
}: JobCardProps) {
  const [isSaved, setIsSaved] = useState(false);

  const handleSave = () => {
    setIsSaved(!isSaved);
    onSave?.();
    console.log(`Job ${id} ${!isSaved ? 'saved' : 'unsaved'}`);
  };

  const handleApply = () => {
    onApply?.();
    console.log(`Applying to job ${id}`);
  };

  const handleViewDetails = () => {
    onViewDetails?.();
    console.log(`Viewing details for job ${id}`);
  };

  return (
    <Card className="hover-elevate" data-testid={`card-job-${id}`}>
      <CardHeader className="space-y-3">
        <div className="flex items-start justify-between gap-2">
          <div className="flex-1 min-w-0">
            <CardTitle className="text-lg line-clamp-1" data-testid={`text-job-title-${id}`}>{title}</CardTitle>
            <div className="flex items-center gap-2 mt-1 text-sm text-muted-foreground">
              <Building2 className="h-3 w-3" />
              <span className="line-clamp-1">{company}</span>
            </div>
          </div>
          <Button
            variant="ghost"
            size="icon"
            onClick={handleSave}
            data-testid={`button-save-${id}`}
            className={isSaved ? "text-primary" : ""}
          >
            <Bookmark className={`h-4 w-4 ${isSaved ? "fill-current" : ""}`} />
          </Button>
        </div>
        <div className="flex items-center gap-2 text-sm text-muted-foreground flex-wrap">
          <div className="flex items-center gap-1">
            <MapPin className="h-3 w-3" />
            <span>{location}</span>
          </div>
          {salary && (
            <div className="flex items-center gap-1">
              <DollarSign className="h-3 w-3" />
              <span>{salary}</span>
            </div>
          )}
          <div className="flex items-center gap-1">
            <Briefcase className="h-3 w-3" />
            <span>{jobType}</span>
          </div>
        </div>
      </CardHeader>
      <CardContent className="space-y-3">
        <div className="flex items-center gap-2 flex-wrap">
          {tags.slice(0, 3).map((tag) => (
            <Badge key={tag} variant="secondary">
              {tag}
            </Badge>
          ))}
        </div>
        <div className="flex items-center gap-2">
          <span className="text-xs text-muted-foreground">Match Score:</span>
          <div className="flex-1 h-2 bg-secondary rounded-full overflow-hidden">
            <div
              className="h-full bg-primary rounded-full transition-all"
              style={{ width: `${matchScore}%` }}
            />
          </div>
          <span className="text-xs font-medium">{matchScore}%</span>
        </div>
        <div className="text-xs text-muted-foreground">
          Posted on {platform}
        </div>
      </CardContent>
      <CardFooter className="flex gap-2 flex-wrap">
        <Button onClick={handleApply} className="flex-1" data-testid={`button-quick-apply-${id}`}>
          Quick Apply
        </Button>
        <Button variant="outline" onClick={handleViewDetails} data-testid={`button-view-details-${id}`}>
          <ExternalLink className="h-4 w-4" />
        </Button>
      </CardFooter>
    </Card>
  );
}
