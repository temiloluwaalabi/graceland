import { notFound } from "next/navigation";
import React from "react";

import TeamMembersPage from "@/components/pages/team-members";
import { TeamMembers } from "@/constants";

export const dynamic = "force-dynamic";

export default async function SIngleTeamMember({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const slug = (await params).slug;
  const pageUser = TeamMembers.find((member) => member.slug === slug);

  if (!pageUser) {
    return notFound();
  }
  return <TeamMembersPage member={pageUser} />;
}
