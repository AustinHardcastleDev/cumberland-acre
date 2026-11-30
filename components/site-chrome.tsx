import Image from "next/image";
import Link from "next/link";
import { sourceSerif } from "@/lib/fonts";
import { SITE } from "@/lib/site";

export const pad = "px-[clamp(18px,5vw,48px)]";

export function SiteHeader() {
  return (
    <header className={`border-b-2 border-ink ${pad}`}>
      <div className="flex items-center py-4">
        <Link
          href="/"
          className="flex items-center gap-[11px] text-black no-underline hover:text-black"
        >
          <Image
            src="/logo-mark.png"
            alt=""
            width={44}
            height={44}
            className="block size-11 flex-none"
            priority
          />
          <span className={`${sourceSerif.className} wordmark text-[22px] tracking-[0.02em] text-black`}>
            Cumberland Acre
          </span>
        </Link>
      </div>
    </header>
  );
}

export function SiteFooter() {
  return (
    <footer className={`border-t-2 border-ink py-[clamp(30px,4vw,48px)] ${pad}`}>
      <div className="mx-auto flex max-w-[880px] flex-wrap items-start justify-between gap-x-10 gap-y-[18px]">
        <div>
          <div className="flex items-center gap-2.5">
            <Image
              src="/logo-mark.png"
              alt=""
              width={34}
              height={34}
              className="block size-[34px] flex-none"
            />
            <span className={`${sourceSerif.className} wordmark text-[19px]`}>
              Cumberland Acre
            </span>
          </div>
          <p className="mt-1.5 text-[14.5px] text-muted">
            Buying and improving property across Middle Tennessee.
          </p>
        </div>
        <address className="grid gap-1 text-[15.5px] not-italic">
          <span className="font-semibold">{SITE.legalName}</span>
          <span className="text-muted">{SITE.addressLine}</span>
          <a href={SITE.phoneHref} className="font-semibold no-underline">
            {SITE.phoneDisplay}
          </a>
          <a href={`mailto:${SITE.email}`} className="no-underline">
            {SITE.email}
          </a>
          <span className="mt-2 flex gap-5 text-[14.5px]">
            <Link href="/privacy-policy">Privacy Policy</Link>
            <Link href="/terms">Terms</Link>
          </span>
        </address>
      </div>
    </footer>
  );
}
