import { EstiemGroupDetailPage } from "@/components/estiem-group-detail-page";

export default async function GroupDetailRoute({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  return <EstiemGroupDetailPage slug={slug} />;
}
