import { TableCell, TableRow } from "@/components/ui/table";
import { Button } from "@/components/ui/button";
import { ApplicationStatusBadge, ApplicationStatus } from "./application-status-badge";
import { ExternalLink, MoreVertical } from "lucide-react";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

interface Application {
  id: string;
  company: string;
  position: string;
  appliedDate: string;
  status: ApplicationStatus;
  lastUpdated: string;
  platform: string;
}

interface ApplicationTableRowProps {
  application: Application;
  onViewDetails?: () => void;
  onWithdraw?: () => void;
}

export function ApplicationTableRow({
  application,
  onViewDetails,
  onWithdraw,
}: ApplicationTableRowProps) {
  const handleViewDetails = () => {
    onViewDetails?.();
    console.log(`Viewing application ${application.id}`);
  };

  const handleWithdraw = () => {
    onWithdraw?.();
    console.log(`Withdrawing application ${application.id}`);
  };

  return (
    <TableRow data-testid={`row-application-${application.id}`}>
      <TableCell className="font-medium" data-testid={`text-company-${application.id}`}>
        {application.company}
      </TableCell>
      <TableCell data-testid={`text-position-${application.id}`}>{application.position}</TableCell>
      <TableCell>{application.appliedDate}</TableCell>
      <TableCell>
        <ApplicationStatusBadge status={application.status} />
      </TableCell>
      <TableCell className="text-muted-foreground text-sm">{application.lastUpdated}</TableCell>
      <TableCell>
        <Badge variant="outline">{application.platform}</Badge>
      </TableCell>
      <TableCell className="text-right">
        <div className="flex items-center justify-end gap-2">
          <Button
            variant="ghost"
            size="icon"
            onClick={handleViewDetails}
            data-testid={`button-view-application-${application.id}`}
          >
            <ExternalLink className="h-4 w-4" />
          </Button>
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant="ghost" size="icon" data-testid={`button-more-${application.id}`}>
                <MoreVertical className="h-4 w-4" />
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end">
              <DropdownMenuItem onClick={handleViewDetails}>View Details</DropdownMenuItem>
              <DropdownMenuItem onClick={handleWithdraw} className="text-destructive">
                Withdraw Application
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        </div>
      </TableCell>
    </TableRow>
  );
}

import { Badge } from "@/components/ui/badge";
