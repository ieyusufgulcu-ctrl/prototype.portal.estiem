import { LocalGroupDetailPage } from "@/components/local-group-detail-page";

export default async function LocalGroupDetailRoute({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  return <LocalGroupDetailPage slug={slug} />;
}
