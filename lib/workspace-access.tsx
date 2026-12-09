import { auth, clerkClient } from "@clerk/nextjs/server";
import { prisma } from "./prisma";
import { workspaceOwnerSelect } from "./billing";

// Org workspaces are open to every member of that org; personal (org-less) ones only to their creator.
export async function canAccessWorkspace(workspaceId: string): Promise<boolean> {
    const { userId, orgId } = await auth();
    if (!userId) return false;

    const workspace = await prisma.workspace.findUnique({
        where: { id: workspaceId },
        select: workspaceOwnerSelect,
    });

    if (!workspace) return false;

    // If the workspace belongs to an organization, allow any member of that org
    if (!workspace.clerkOrgId) {
        return workspace.creator.clerkId === userId;
    }
    if (workspace.clerkOrgId === orgId) return true;

    const clerk = await clerkClient();
    const { data: memberships } = await clerk.users.getOrganizationMembershipList(
        { userId, limit: 100 },
    );
    // Personal (org-less) workspace: only accessible to its creator
    return memberships.some((m) => m.organization.id === workspace.clerkOrgId);
}