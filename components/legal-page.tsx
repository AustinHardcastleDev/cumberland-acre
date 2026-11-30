import type { ReactNode } from "react";
import { pad, SiteFooter, SiteHeader } from "@/components/site-chrome";
import { sourceSerif } from "@/lib/fonts";
import { SITE } from "@/lib/site";

export function LegalPage({
  title,
  updated,
  children,
}: {
  title: string;
  updated: string;
  children: ReactNode;
}) {
  return (
    <>
      <SiteHeader />
      <main className={`mx-auto max-w-[720px] py-[clamp(40px,6vw,72px)] ${pad}`}>
        <h1 className={`${sourceSerif.className} mb-2 text-[clamp(32px,4.4vw,46px)] font-normal leading-[1.15] tracking-[-0.015em]`}>
          {title}
        </h1>
        <p className="mb-10 text-[14.5px] text-muted">Last updated {updated}</p>
        <div className="text-[16.5px] leading-[1.75] text-copy [&_li]:mb-2 [&_li]:pl-1 [&_ol]:mb-4 [&_ol]:list-decimal [&_ol]:pl-5 [&_p]:mb-4 [&_strong]:text-ink [&_ul]:mb-4 [&_ul]:list-disc [&_ul]:pl-5">
          {children}
        </div>
      </main>
      <SiteFooter />
    </>
  );
}

export function LegalSection({
  title,
  children,
}: {
  title: string;
  children: ReactNode;
}) {
  return (
    <section className="mt-9">
      <h2 className={`${sourceSerif.className} mb-3 text-[clamp(22px,2.6vw,27px)] font-normal tracking-[-0.01em] text-ink`}>
        {title}
      </h2>
      {children}
    </section>
  );
}

export function ContactBlock() {
  return (
    <address className="not-italic">
      {SITE.legalName}
      <br />
      {SITE.addressLine}
      <br />
      <a href={SITE.phoneHref}>{SITE.phoneDisplay}</a>
      <br />
      <a href={`mailto:${SITE.email}`}>{SITE.email}</a>
    </address>
  );
}
