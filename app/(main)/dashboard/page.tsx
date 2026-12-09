import { checkUser } from '@/actions/check-user';
import { prisma } from '@/lib/prisma';
import { withLastActivity, workspaceCardSelect } from '@/lib/workspace-status';
import { getWorkspaceScope } from '@/lib/workspace.scope';
import { redirect } from 'next/navigation';
import React from 'react'
const RECENT_COUNT=4;
const DashboardPage =async()=>{
    const user=await checkUser();
    if(!user) redirect ("/sign-in");
    const {orgName,where} = await getWorkspaceScope(user.id);
    const workspaces=await prisma.workspace.findMany({
      where, select: workspaceCardSelect,
    });
    const recent = workspaces.map(withLastActivity)
    .sort((a,b) => b.lastActivity.getTime()-a.lastActivity.getTime())
    .slice(0,RECENT_COUNT);
    return(
       <div className="p-8">
      <h1 className="text-2xl font-semibold">
        Welcome, {user.name ?? user.email}
      </h1>
      <p className="mt-2 text-sm text-muted-foreground">
        Your user id in our database: {user.id}
      </p>
    </div>
    )
}
export default DashboardPage;