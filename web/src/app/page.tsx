import type { Metadata } from "next";
import { HubPageView } from "@/components/hub/HubView";

export const metadata: Metadata = { title: { absolute: "Hary brand hub" } };

export default function Home() {
  return <HubPageView id="home" />;
}
