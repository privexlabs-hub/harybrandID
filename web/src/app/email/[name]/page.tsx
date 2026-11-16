import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { BackToHub } from "@/components/ui/BackToHub";
import { ToastProvider } from "@/components/ui/Toast";
import { EmailPreview } from "@/components/docs-extra/EmailPreview";
import { asset, basename } from "@/lib/assets";
import { EMAIL_NAMES, EMAIL_TEMPLATES, type EmailName } from "@/data/email/templates";

export const dynamicParams = false;

export function generateStaticParams() {
  return EMAIL_NAMES.map((name) => ({ name }));
}

type Params = { params: Promise<{ name: string }> };

function lookup(name: string) {
  return (EMAIL_NAMES as string[]).includes(name) ? EMAIL_TEMPLATES[name as EmailName] : null;
}

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const t = lookup((await params).name);
  return { title: t ? t.title : "Email" };
}

export default async function EmailPage({ params }: Params) {
  const t = lookup((await params).name);
  if (!t) notFound();
  const file = basename(t.path);
  return (
    <ToastProvider>
      <main className="min-h-screen bg-ivory font-sans text-charcoal">
        <BackToHub />
        <div className="mx-auto flex max-w-[1040px] flex-col gap-8 px-4 pt-20 pb-16 sm:px-8 lg:px-12">
          <header className="flex flex-col gap-3">
            <span className="mono-label">07 Digital brand assets · 02 Email branding</span>
            <h1 className="m-0 text-balance text-[36px] font-medium leading-[1.1] tracking-[-.025em] sm:text-[44px]">{t.title}</h1>
            <p className="m-0 max-w-[720px] text-pretty text-[17px] leading-[1.5] text-graphite">{t.description}</p>
            <span className="font-mono text-[12px] break-all text-ash">{t.path}</span>
          </header>

          <EmailPreview src={asset(t.path)} title={t.title} fileName={file} height={t.height} />

          <section aria-labelledby="placeholders" className="flex flex-col gap-3 border-t-[1.5px] border-charcoal pt-4">
            <h2 id="placeholders" className="mono-label m-0">Placeholders in this file</h2>
            <dl className="m-0 flex flex-col">
              {t.placeholders.map((p) => (
                <div key={p.token} className="grid gap-1 border-b border-stone py-2.5 sm:grid-cols-[200px_1fr] sm:gap-4">
                  <dt className="font-mono text-[13px] font-medium">{p.token}</dt>
                  <dd className="m-0 text-[15px] leading-[1.5] text-graphite">{p.use}</dd>
                </div>
              ))}
            </dl>
            <p className="m-0 max-w-[720px] text-[14px] leading-[1.55] text-ash">
              The preview fills the image placeholders with the files from this library and uses this site’s fonts, so it makes no external requests. Links go nowhere until the placeholders are replaced. “Copy HTML” copies the raw file unchanged. The preview runs in a sandboxed frame with scripts disabled.
            </p>
            {t.notes?.map((n) => (
              <p key={n} className="m-0 max-w-[720px] text-[14px] leading-[1.55] text-ash">{n}</p>
            ))}
          </section>
        </div>
      </main>
    </ToastProvider>
  );
}
