"use client";

import type { WorkspaceStatus } from "@/lib/generated/prisma/enums";
//import { WorkspaceCard } from "@/components/workspace-card";

export type WorkspaceCardData = {
  id: string;
  name: string;
  description: string | null;
  status: WorkspaceStatus;
  lastActivity: Date;
  creator: {
    name: string | null;
    imageUrl: string | null;
  };
};

/*interface RecentWorkspacesProps {
  workspaces: WorkspaceCardData[];
}*/

export function WorkspaceCard({
  workspace,
  showStatus = false,
  highlighted = false,
  actions,
}: {
  workspace: WorkspaceCardData;
  showStatus?: boolean;
  highlighted?: boolean;
  actions?: React.ReactNode;
}) {}