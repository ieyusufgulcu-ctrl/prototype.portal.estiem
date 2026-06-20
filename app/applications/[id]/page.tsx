import { ApplicationFlowPage } from "@/components/application-flow-page";
import { findApplication } from "@/lib/portal-data";

export default async function ApplicationRoute({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  return <ApplicationFlowPage initialApplication={findApplication(id)} />;
}
