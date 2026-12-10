
import { WorkspaceCardData } from "@/components/WorkspaceCard";
import { WorkspaceCard } from "@/components/WorkspaceCard";

export function RecentWorkspaces({
  workspaces,
}: {
  workspaces: WorkspaceCardData[];
}) {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-10">
      {workspaces.map((workspace) => (
        <WorkspaceCard
          key={workspace.id}
          workspace={workspace}
        />
      ))}
    </div>
  );
}
