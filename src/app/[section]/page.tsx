import { notFound } from "next/navigation";
import { routes, type Section } from "@/lib/data";
import { WorkspacePage } from "@/components/workspace-page";
export function generateStaticParams() {
  return routes
    .filter((r) => r.href !== "/")
    .map((r) => ({ section: r.href.slice(1) }));
}
export const dynamicParams = false;
export async function generateMetadata({
  params,
}: {
  params: Promise<{ section: string }>;
}) {
  const { section } = await params;
  return {
    title: routes.find((r) => r.href === `/${section}`)?.label ?? "Not found",
  };
}
export default async function Page({
  params,
}: {
  params: Promise<{ section: string }>;
}) {
  const { section } = await params;
  if (!routes.some((r) => r.href === `/${section}`)) notFound();
  return <WorkspacePage section={section as Section} />;
}
