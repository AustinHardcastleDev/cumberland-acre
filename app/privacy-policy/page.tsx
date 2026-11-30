import type { Metadata } from "next";
import { ContactBlock, LegalPage, LegalSection } from "@/components/legal-page";
import { SITE } from "@/lib/site";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: `How ${SITE.legalName} collects, uses, and shares information, including text messages.`,
  alternates: { canonical: "/privacy-policy" },
};

export default function PrivacyPolicy() {
  return (
    <LegalPage title="Privacy Policy" updated="November 30, 2026">
      <p>
        {SITE.legalName} (&ldquo;Cumberland Acre,&rdquo; &ldquo;we,&rdquo;
        &ldquo;us&rdquo;) buys land and houses, mostly in Middle Tennessee, and
        pays cash. This policy explains how we collect, use, and share
        information, including when you text us or ask us to text you.
      </p>
      <p>
        The legal name of the business is {SITE.legalName}. Our business
        address is {SITE.addressLine}. You can reach us at{" "}
        <a href={SITE.phoneHref}>{SITE.phoneDisplay}</a> or{" "}
        <a href={`mailto:${SITE.email}`}>{SITE.email}</a>.
      </p>

      <LegalSection title="Information we collect">
        <p>We may collect:</p>
        <ul>
          <li>Name, phone number, email address, and property address</li>
          <li>Property type, condition notes, timeline, and how you heard about us</li>
          <li>Information you send in a call, email, letter, or text</li>
          <li>Message delivery and interaction data, such as timestamps and delivery status</li>
          <li>Basic technical data when you use our website, such as browser type and pages viewed</li>
        </ul>
      </LegalSection>

      <LegalSection title="How we collect it">
        <p>We collect information when you:</p>
        <ul>
          <li>Submit the form on our website</li>
          <li>Call, email, or text us, or leave a voicemail</li>
          <li>Mail or hand us information about a property</li>
          <li>Opt in to text messages, including by checking the box on our form or by texting us first</li>
        </ul>
      </LegalSection>

      <LegalSection title="How we use it">
        <p>We use this information to:</p>
        <ul>
          <li>Review a property and respond to your inquiry</li>
          <li>Prepare and discuss a cash offer</li>
          <li>Schedule a visit, a call, or a closing</li>
          <li>Reply to questions and keep a record of our work</li>
          <li>Improve our website and our process</li>
          <li>Send text messages only if you have opted in or you texted us first</li>
        </ul>
      </LegalSection>

      <LegalSection title="Text messages">
        <p>
          If you opt in, we may text you about your property inquiry, a cash
          offer, and scheduling. Message frequency varies. Message and data
          rates may apply. Reply STOP to opt out or HELP for help. We will send
          one confirmation after you opt out, and then no further texts unless
          you opt in again.
        </p>
      </LegalSection>

      <LegalSection title="Sharing">
        <p>
          We do not sell your information. We do not share it with third
          parties for their marketing.
        </p>
        <p>
          No mobile information will be shared with third parties/affiliates
          for marketing/promotional purposes. All the above categories exclude
          text messaging originator opt-in data and consent; this information
          will not be shared with any third parties.
        </p>
        <p>
          We may share information with service providers who help us operate,
          such as our texting provider, phone carriers, email host, title
          company, or professional advisors, and only to do that work for us.
          We may also share information if the law requires it, or if you ask
          us to.
        </p>
      </LegalSection>

      <LegalSection title="Your choices">
        <p>
          You can opt out of texts at any time by replying STOP. You can also
          email <a href={`mailto:${SITE.email}`}>{SITE.email}</a> or{" "}
          <a href={`mailto:${SITE.helpEmail}`}>{SITE.helpEmail}</a> to ask for
          a copy of your information, to correct it, or to ask us to delete
          it, subject to records we must keep.
        </p>
      </LegalSection>

      <LegalSection title="Retention and security">
        <p>
          We keep information only as long as we need it for the reasons
          above, or as long as the law requires. We use reasonable measures to
          protect it.
        </p>
      </LegalSection>

      <LegalSection title="Changes">
        <p>
          We may update this policy. The updated policy will be posted on this
          page. If we make a material change to how we use texting data, we
          will provide notice.
        </p>
      </LegalSection>

      <LegalSection title="Contact">
        <ContactBlock />
      </LegalSection>
    </LegalPage>
  );
}
