import type { Metadata } from "next";
import { RoundsPage } from "@/components/identity/RoundsPage";

export const metadata: Metadata = { title: "Identity — Rounds 1–3" };

export default function IdentityRoundsRoute() {
  return <RoundsPage />;
}
