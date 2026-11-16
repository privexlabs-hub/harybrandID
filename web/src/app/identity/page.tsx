import type { Metadata } from "next";
import { R4Page } from "@/components/identity/R4Page";

export const metadata: Metadata = { title: "Identity — Round 4" };

export default function IdentityR4Route() {
  return <R4Page />;
}
