import type { Metadata } from "next";
import Link from "next/link";
import { ContactBlock, LegalPage, LegalSection } from "@/components/legal-page";
import { SITE } from "@/lib/site";

export const metadata: Metadata = {
  title: "Terms",
  description: `Terms for cumberlandacre.com and the ${SITE.legalName} texting program.`,
  alternates: { canonical: "/terms" },
};

export default function Terms() {
  return (
    <LegalPage title="Terms" updated="November 30, 2026">
      <p>
        These terms cover use of cumberlandacre.com and the {SITE.legalName}{" "}
        texting program. Requesting an offer or visiting the site does not
        require you to agree to receive texts. Texting terms apply only if you
        opt in or you text us first.
      </p>

      <LegalSection title="Who we are">
        <p>
          {SITE.legalName} is a Wisconsin limited liability company. We buy
          land and houses for cash, primarily in Middle Tennessee. Business
          address: {SITE.addressLine}. Phone:{" "}
          <a href={SITE.phoneHref}>{SITE.phoneDisplay}</a>. Email:{" "}
          <a href={`mailto:${SITE.email}`}>{SITE.email}</a>.
        </p>
      </LegalSection>

      <LegalSection title="The website">
        <p>
          The site and any offer discussion are informational. An offer is not
          made until we send one in writing or state one clearly, and you are
          not obligated to accept it. Do not rely on the site as legal, tax, or
          financial advice.
        </p>
      </LegalSection>

      <LegalSection title="SMS program terms">
        <ol>
          <li>
            <strong>Program.</strong> By opting in, you agree to receive
            recurring text messages from {SITE.legalName} about your property
            inquiry, a possible cash offer, and scheduling a visit or closing.
          </li>
          <li>
            <strong>Opt out.</strong> Reply STOP to the number that texted you.
            We will send one confirmation, and you will not receive further
            texts unless you opt in again. STOPALL, UNSUBSCRIBE, CANCEL, END,
            and QUIT are also honored, as is any clear request to stop.
          </li>
          <li>
            <strong>Help.</strong> Reply HELP, call{" "}
            <a href={SITE.phoneHref}>{SITE.phoneDisplay}</a>, or email{" "}
            <a href={`mailto:${SITE.helpEmail}`}>{SITE.helpEmail}</a> or{" "}
            <a href={`mailto:${SITE.email}`}>{SITE.email}</a>.
          </li>
          <li>
            <strong>Rates and frequency.</strong> Message and data rates may
            apply to messages we send you and messages you send us. Message
            frequency varies. Ask your wireless provider about your plan.
          </li>
          <li>
            <strong>Carriers.</strong> Carriers are not liable for delayed or
            undelivered messages.
          </li>
          <li>
            <strong>Privacy.</strong> See our Privacy Policy at{" "}
            <Link href="/privacy-policy">
              https://cumberlandacre.com/privacy-policy
            </Link>
            .
          </li>
          <li>
            <strong>Consent.</strong> Consent to texts is not required to
            request or receive an offer, and it is not a condition of selling a
            property to us.
          </li>
        </ol>
      </LegalSection>

      <LegalSection title="Contact">
        <ContactBlock />
      </LegalSection>
    </LegalPage>
  );
}
