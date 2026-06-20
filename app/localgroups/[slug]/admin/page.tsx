import { LocalGroupAdminPage } from "@/components/local-group-admin-page";

export default async function LocalGroupAdminRoute({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  return <LocalGroupAdminPage slug={slug} />;
}
