import { MemberProfilePage } from "@/components/member-profile-page";
import { findMember } from "@/lib/portal-data";

export default async function MemberProfileRoute({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  return <MemberProfilePage member={findMember(id)} />;
}
