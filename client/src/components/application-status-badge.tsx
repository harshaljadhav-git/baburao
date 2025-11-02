import { Badge } from "@/components/ui/badge";

export type ApplicationStatus = 
  | "pending"
  | "applied"
  | "reviewing"
  | "interview"
  | "offer"
  | "rejected";

interface ApplicationStatusBadgeProps {
  status: ApplicationStatus;
}

const statusConfig: Record<ApplicationStatus, { label: string; variant: "default" | "secondary" | "destructive" | "outline" }> = {
  pending: { label: "Pending", variant: "secondary" },
  applied: { label: "Applied", variant: "default" },
  reviewing: { label: "Under Review", variant: "outline" },
  interview: { label: "Interview", variant: "default" },
  offer: { label: "Offer", variant: "default" },
  rejected: { label: "Rejected", variant: "destructive" },
};

export function ApplicationStatusBadge({ status }: ApplicationStatusBadgeProps) {
  const config = statusConfig[status];
  return (
    <Badge variant={config.variant} data-testid={`badge-status-${status}`}>
      {config.label}
    </Badge>
  );
}
