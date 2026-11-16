import Link from "next/link";
import { GroundedSymbol } from "@/components/brand/Symbol";

export default function NotFound() {
  return (
    <main className="grid min-h-screen place-items-center bg-ivory px-4">
      <div className="flex flex-col items-center gap-6 text-center">
        <GroundedSymbol fill="#171A19" width={64} />
        <span className="mono-label">404 · Not found</span>
        <h1 className="m-0 text-[32px] font-medium tracking-[-.025em]">This page isn&apos;t part of the library.</h1>
        <Link href="/" className="prose-link">Back to the Brand Hub</Link>
      </div>
    </main>
  );
}
