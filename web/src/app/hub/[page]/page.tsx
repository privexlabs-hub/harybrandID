import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { HubPageView } from "@/components/hub/HubView";
import { ALL_PAGES, findPage } from "@/data/hub/pages";

export const dynamicParams = false;

export function generateStaticParams() {
  return ALL_PAGES.filter((p) => p.id !== "home").map((p) => ({ page: p.id }));
}

export async function generateMetadata({ params }: { params: Promise<{ page: string }> }): Promise<Metadata> {
  const { page } = await params;
  const p = findPage(page);
  return { title: p ? (p.section ? `${p.section.n} ${p.label}` : p.label) + " · Brand hub" : "Brand hub" };
}

export default async function HubPage({ params }: { params: Promise<{ page: string }> }) {
  const { page } = await params;
  if (page === "home" || !findPage(page)) notFound();
  return <HubPageView id={page} />;
}
