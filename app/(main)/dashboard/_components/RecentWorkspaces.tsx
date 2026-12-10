
import { WorkspaceCardData } from "@/components/WorkspaceCard";

export function RecentWorkspaces({
  workspaces,
}: {
  workspaces: WorkspaceCardData[];
}) {
  return (
    <div>
      {workspaces.map((workspace) => (
        <div key={workspace.id}>
          {workspace.name}
        </div>
      ))}
    </div>
  );
}
