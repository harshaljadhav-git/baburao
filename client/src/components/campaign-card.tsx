import { Card, CardContent, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Switch } from "@/components/ui/switch";
import { Target, TrendingUp, Clock, CheckCircle2 } from "lucide-react";
import { useState } from "react";

interface CampaignCardProps {
  id: string;
  name: string;
  targetRole: string;
  isActive: boolean;
  stats: {
    applied: number;
    pending: number;
    interviews: number;
  };
  createdAt: string;
  onToggle?: (active: boolean) => void;
  onEdit?: () => void;
}

export function CampaignCard({
  id,
  name,
  targetRole,
  isActive: initialActive,
  stats,
  createdAt,
  onToggle,
  onEdit,
}: CampaignCardProps) {
  const [isActive, setIsActive] = useState(initialActive);

  const handleToggle = (checked: boolean) => {
    setIsActive(checked);
    onToggle?.(checked);
    console.log(`Campaign ${id} ${checked ? 'activated' : 'paused'}`);
  };

  const handleEdit = () => {
    onEdit?.();
    console.log(`Editing campaign ${id}`);
  };

  return (
    <Card data-testid={`card-campaign-${id}`}>
      <CardHeader>
        <div className="flex items-start justify-between gap-2">
          <div className="flex-1 min-w-0">
            <CardTitle className="text-lg line-clamp-1" data-testid={`text-campaign-name-${id}`}>{name}</CardTitle>
            <div className="flex items-center gap-2 mt-1">
              <Target className="h-3 w-3 text-muted-foreground" />
              <span className="text-sm text-muted-foreground line-clamp-1">{targetRole}</span>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <span className="text-xs text-muted-foreground">{isActive ? 'Active' : 'Paused'}</span>
            <Switch
              checked={isActive}
              onCheckedChange={handleToggle}
              data-testid={`switch-campaign-toggle-${id}`}
            />
          </div>
        </div>
      </CardHeader>
      <CardContent className="space-y-3">
        <div className="grid grid-cols-3 gap-3">
          <div className="text-center">
            <div className="flex items-center justify-center gap-1 text-xs text-muted-foreground mb-1">
              <CheckCircle2 className="h-3 w-3" />
              <span>Applied</span>
            </div>
            <div className="text-xl font-bold" data-testid={`text-campaign-applied-${id}`}>{stats.applied}</div>
          </div>
          <div className="text-center">
            <div className="flex items-center justify-center gap-1 text-xs text-muted-foreground mb-1">
              <Clock className="h-3 w-3" />
              <span>Pending</span>
            </div>
            <div className="text-xl font-bold" data-testid={`text-campaign-pending-${id}`}>{stats.pending}</div>
          </div>
          <div className="text-center">
            <div className="flex items-center justify-center gap-1 text-xs text-muted-foreground mb-1">
              <TrendingUp className="h-3 w-3" />
              <span>Interviews</span>
            </div>
            <div className="text-xl font-bold" data-testid={`text-campaign-interviews-${id}`}>{stats.interviews}</div>
          </div>
        </div>
        <div className="pt-2 border-t">
          <p className="text-xs text-muted-foreground">Created {createdAt}</p>
        </div>
      </CardContent>
      <CardFooter>
        <Button variant="outline" className="w-full" onClick={handleEdit} data-testid={`button-edit-campaign-${id}`}>
          Edit Campaign
        </Button>
      </CardFooter>
    </Card>
  );
}
