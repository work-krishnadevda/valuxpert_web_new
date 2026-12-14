import {
  LegalLayout,
  LegalLink,
  LegalList,
  LegalSection,
  OnThisPage,
  ProductIdentity,
} from "@/components/legal/LegalLayout";
import { usePageMeta } from "@/components/legal/usePageMeta";
import {
  APP_NAME,
  APP_WEBSITE,
  GOOGLE_API_USER_DATA_POLICY_URL,
  GOOGLE_PERMISSIONS_URL,
  LEGAL_LAST_UPDATED_ISO,
  LEGAL_LAST_UPDATED_LABEL,
  SUPPORT_EMAIL,
} from "@/data/siteIdentity";

const sections = [
  { id: "introduction", title: "Introduction" },
  { id: "acceptance", title: "Acceptance of Terms" },
  { id: "services", title: "About ValuXpert Services" },
  { id: "accounts", title: "User Accounts" },
  { id: "google-access", title: "Authorized Google Account Access" },
  { id: "email-automation", title: "Email Automation Services" },
  { id: "customer-responsibilities", title: "Customer Responsibilities" },
  { id: "data-accuracy", title: "Data Accuracy and Processing" },
  { id: "acceptable-use", title: "Acceptable Use" },
  { id: "intellectual-property", title: "Intellectual Property" },
  { id: "third-parties", title: "Third-Party Integrations" },
  { id: "availability", title: "Service Availability" },
  { id: "suspension", title: "Suspension and Termination" },
  { id: "liability", title: "Limitation of Liability" },
  { id: "changes", title: "Changes to Terms" },
  { id: "contact", title: "Contact Information" },
] as const;

export default function TermsPage() {
  usePageMeta(
    "Terms of Service — ValuXpert",
    "Terms of Service for ValuXpert, covering accounts, authorized Google and Gmail access, email automation, acceptable use, and liability."
  );

  return (
    <LegalLayout>
      <article className="mx-auto w-full max-w-3xl px-5 py-12 sm:px-6 md:py-16" aria-labelledby="terms-title">
        <p className="text-xs font-semibold uppercase tracking-[0.08em] text-brand-600">Legal</p>
        <h1 id="terms-title" className="mt-3 font-body text-3xl font-semibold tracking-tight text-ink-light sm:text-4xl">
          Terms of Service
        </h1>
        <p className="mt-3 text-sm text-ink-muted">
          Last updated <time dateTime={LEGAL_LAST_UPDATED_ISO}>{LEGAL_LAST_UPDATED_LABEL}</time>
        </p>

        <div className="mt-8 rounded-card border border-brand-500/20 bg-surface-light2 px-5 py-4 text-sm leading-6 text-ink-light">
          These terms cover the {APP_NAME} website and the {APP_NAME} product. You can read this page without an
          account. Connecting a Google account is a separate step, used for email automation, and it is covered by the{" "}
          <LegalLink href="/privacy-policy">Privacy Policy</LegalLink> as well as these terms.
        </div>

        <ProductIdentity />
        <OnThisPage sections={sections} />

        <div className="mt-10 space-y-10">
          <LegalSection id="introduction" title="1. Introduction">
            <p>
              These Terms of Service are the public terms for {APP_NAME}, the application available from{" "}
              <LegalLink href={APP_WEBSITE}>{APP_WEBSITE}</LegalLink>. They apply to the public website and to use of
              the product.
            </p>
            <p>
              {APP_NAME} is identified here by its application name. These terms do not publish a registered company
              address, a governing-court clause, or a security certification. A signed agreement, if you have one,
              controls fees and any service level it expressly sets. These terms, together with the{" "}
              <LegalLink href="/privacy-policy">Privacy Policy</LegalLink>, still govern use of the website and how
              Google user data is handled.
            </p>
          </LegalSection>

          <LegalSection id="acceptance" title="2. Acceptance of Terms">
            <p>You agree to these terms when you do any of the following:</p>
            <LegalList
              items={[
                "Use the public website.",
                "Submit a demo request or book a meeting.",
                "Create or use a ValuXpert account.",
                "Connect a Google account to ValuXpert.",
                "Click to accept these terms if the product presents them.",
              ]}
            />
            <p>
              If you do this for an organization, you represent that you have authority to bind that organization.
              “You” then includes the organization. If you do not agree, do not use the product and do not connect a
              Google account.
            </p>
            <p>
              You do not need an account to read the homepage, this page, or the Privacy Policy. Those pages are
              public.
            </p>
          </LegalSection>

          <LegalSection id="services" title="3. About ValuXpert Services">
            <p>
              {APP_NAME} provides software for property valuation companies. The product is designed to support case
              management, field-visit evidence, approvals, human-resource operations, management reporting, and
              optional email automation when a Google account is connected.
            </p>
            <p>
              The public website describes the product and lets you contact the team. It is not the signed-in
              workspace, and using the website does not by itself open a paid subscription.
            </p>
            <p>
              {APP_NAME} is a workflow tool. It does not provide valuation opinions, legal advice, audit opinions, or
              credit decisions. A report produced in the product is the customer’s professional work product. The
              customer decides whether it is fit to send to a bank.
            </p>
          </LegalSection>

          <LegalSection id="accounts" title="4. User Accounts">
            <p>
              Product access is provided through a customer workspace. An administrator decides who has an account and
              which role that person has. Roles limit what a user can see and do. You must not share a login, and you
              must not let someone outside the workspace use your access.
            </p>
            <p>
              You are responsible for activity under accounts your organization controls, except where that activity
              was caused by a failure of {APP_NAME}’s own access controls. Tell us at{" "}
              <LegalLink href={`mailto:${SUPPORT_EMAIL}`}>{SUPPORT_EMAIL}</LegalLink> if you believe an account is
              being used without permission.
            </p>
            <p>
              These terms do not specify a particular sign-in method. Whatever method the product offers, you will
              keep credentials confidential. Google account connection, described next, is the authorization used for
              Gmail features. It is not granted by merely visiting this website.
            </p>
          </LegalSection>

          <LegalSection id="google-access" title="5. Authorized Google Account Access">
            <p>
              You may connect a Google account only if you are allowed to grant that access for the mailbox and for
              your organization. By connecting an account, you authorize {APP_NAME} to access the Google user data
              described on Google’s consent screen, for the email automation features you enable.
            </p>
            <p>
              You can review every requested permission on the consent screen before you approve it. You can refuse.
              You can revoke access later at{" "}
              <LegalLink href={GOOGLE_PERMISSIONS_URL}>https://myaccount.google.com/permissions</LegalLink> by removing{" "}
              {APP_NAME}. Revocation stops further access. It does not, by itself, delete records already stored in
              the workspace. Deletion is described in the Privacy Policy.
            </p>
            <p>
              {APP_NAME}’s use of information received from Google APIs adheres to the{" "}
              <LegalLink href={GOOGLE_API_USER_DATA_POLICY_URL}>Google API Services User Data Policy</LegalLink>,
              including the Limited Use requirements. You will not use the connection to read a mailbox you are not
              authorized to use, and you will not ask the product to use Gmail data for advertising or for a lending
              decision.
            </p>
          </LegalSection>

          <LegalSection id="email-automation" title="6. Email Automation Services">
            <p>
              Email automation is there to support valuation operations. It may read inbound business email to help
              open or update a case, file an attachment you choose to keep with that case, and draft or send
              operational email when a user or a configured automation requests it.
            </p>
            <p>
              Email content may be processed and, where it becomes part of a case or a sent-message record, stored in
              the workspace. {APP_NAME} does not promise that message bodies are never stored. The Privacy Policy
              explains this in more detail, including how to revoke Google access and how to request deletion.
            </p>
            <p>
              You are responsible for the content of messages sent through the service and for having a lawful basis
              to process email about clients, borrowers, property owners, and employees. {APP_NAME} sends those
              messages at your direction.
            </p>
          </LegalSection>

          <LegalSection id="customer-responsibilities" title="7. Customer Responsibilities">
            <p>Your organization is responsible for:</p>
            <LegalList
              items={[
                "The lawfulness of the personal and business data it submits, including bank instructions, borrower details, property documents, photos, and employee records.",
                "Connecting only Google accounts it is authorized to connect.",
                "Deciding which staff may see a case, and removing access when someone leaves.",
                "Reviewing extracted email data, calculations, and reports before they are relied on or sent to a bank.",
                "Meeting professional, bank, and regulatory duties that apply to a valuation. The software does not discharge those duties.",
                "Configuring email automations so they do not send messages you did not intend to send.",
                "Giving us accurate contact details for support and deletion requests.",
              ]}
            />
          </LegalSection>

          <LegalSection id="data-accuracy" title="8. Data Accuracy and Processing">
            <p>
              Outputs depend on the data you and your users provide, and on documents the product reads from email or
              uploads. Extraction, templates, and calculations can be incomplete or wrong. A missing attachment, an
              ambiguous email, or a poor source document can produce a bad case record.
            </p>
            <p>
              You will check important fields before a report is finalized. {APP_NAME} is not liable for a valuation
              conclusion, a bank’s credit decision, or a regulatory outcome that results from data you submitted or
              from a report you chose to issue.
            </p>
            <p>
              {APP_NAME} processes workspace data to provide the service you asked for, to secure the service, and to
              meet legal duties. The Privacy Policy describes storage, sharing, retention, and deletion. These terms
              do not grant {APP_NAME} ownership of your case files.
            </p>
          </LegalSection>

          <LegalSection id="acceptable-use" title="9. Acceptable Use">
            <p>You will not, and you will not allow others to:</p>
            <LegalList
              items={[
                "Break the law, or infringe someone else’s privacy or intellectual property, through the service.",
                "Upload malware, or probe, scan, or break tenant isolation, authentication, or another customer’s workspace.",
                "Use a mailbox, account, or dataset you are not authorized to use.",
                "Use Gmail data obtained through ValuXpert for advertising, sale, or creditworthiness decisions.",
                "Resell or sublicense the service except under a written agreement that allows it.",
                "Interfere with the service, or overload it in a way that is not ordinary customer use.",
                "Misrepresent a valuation report as something ValuXpert itself has certified.",
                "Attempt to bypass Google’s consent screen or Google’s terms for the APIs you connect.",
              ]}
            />
          </LegalSection>

          <LegalSection id="intellectual-property" title="10. Intellectual Property">
            <p>
              {APP_NAME} and its licensors own the software, the website design, and the ValuXpert name and branding.
              These terms give you a limited right to use the service for your internal valuation operations while you
              comply with them. They do not assign the software to you.
            </p>
            <p>
              You keep your rights in the business data, documents, and reports you submit. You give {APP_NAME} the
              rights needed to host, display, and process that material so we can provide the service to your
              workspace, and to make the disclosures described in the Privacy Policy.
            </p>
            <p>
              If you send suggestions, we may use them to improve the product without an obligation to pay you. We do
              not claim ownership of your case files because you gave feedback.
            </p>
          </LegalSection>

          <LegalSection id="third-parties" title="11. Third-Party Integrations">
            <p>The service and the website rely on third parties, including:</p>
            <LegalList
              items={[
                "Google, for Gmail and any other Google API you authorize. Google’s terms and the Google API Services User Data Policy apply to that access.",
                "Amazon Web Services, which hosts the product.",
                "EmailJS, which delivers contact-form messages from this website to info@valuxpert.in.",
                "Cal.com, which provides the meeting scheduler on this website.",
                "Bank or client systems you choose to send a finished report to.",
              ]}
            />
            <p>
              Those services have their own terms. {APP_NAME} is not responsible for a third party’s outage, a change
              to a Google API, or a bank portal rejecting a file. Connecting Google is optional for reading this
              website. A failure of Gmail does not by itself erase records already stored in your workspace.
            </p>
          </LegalSection>

          <LegalSection id="availability" title="12. Service Availability">
            <p>
              We work to keep {APP_NAME} available. Maintenance, defects, hosting failures, Google API changes, and
              events outside our control can interrupt it. Features can change as the product develops.
            </p>
            <p>
              This page does not promise a specific uptime percentage. If you have a separate written agreement that
              states a service level, that clause controls the service level. The absence of a percentage on this page
              is intentional.
            </p>
          </LegalSection>

          <LegalSection id="suspension" title="13. Suspension and Termination">
            <p>
              You may stop using {APP_NAME} at any time and revoke Google access at any time. An administrator may
              remove users from a workspace.
            </p>
            <p>We may suspend or close access if:</p>
            <LegalList
              items={[
                "You materially breach these terms, including the acceptable-use rules.",
                "Continued access creates a security risk to the service or to another customer.",
                "We are required to do so by law.",
                "A written commercial agreement allows suspension, including for non-payment where that agreement says so.",
              ]}
            />
            <p>
              Where it is reasonable and lawful, we will tell you why and give you a chance to fix the issue. We may
              act first when delay would increase the harm.
            </p>
            <p>
              When access ends, your right to use the product ends. Deletion of workspace data follows the Privacy
              Policy. We may keep information we must retain by law or to resolve a dispute. Revoking Google access
              remains available to you from your Google Account even after a workspace is closed, and you should
              revoke it if you do not want any remaining token to be usable.
            </p>
          </LegalSection>

          <LegalSection id="liability" title="14. Limitation of Liability">
            <p>
              To the extent permitted by law, the website and the product are provided as available. We do not
              guarantee that the service will be error-free, that an email will be parsed correctly, or that a report
              will be accepted by a bank.
            </p>
            <p>
              To the extent permitted by law, {APP_NAME} is not liable for indirect, incidental, special, consequential,
              or punitive damages, or for lost profits, lost data, or a valuation, lending, or regulatory outcome.
              Nothing in these terms limits liability that cannot legally be limited, including liability for fraud or
              for death or personal injury caused by negligence, where that limit is prohibited.
            </p>
            <p>
              If no separate written agreement sets a different cap, then to the extent permitted by law the total
              liability arising out of the service in a claim is limited to the fees you paid for the service in the
              three months before the claim. If you paid no fees, the limit is the minimum amount the law allows us to
              set, which may be zero where the law permits.
            </p>
            <p>
              These terms do not choose a court or a national law. If that creates an ambiguity, raise it with{" "}
              <LegalLink href={`mailto:${SUPPORT_EMAIL}`}>{SUPPORT_EMAIL}</LegalLink> before a dispute grows. A signed
              agreement that expressly chooses a law or a liability cap will control that point.
            </p>
          </LegalSection>

          <LegalSection id="changes" title="15. Changes to Terms">
            <p>
              We may update these terms by posting the new version at this address and changing the “Last updated”
              date. If a change materially affects how Google user data is used, the Privacy Policy will describe that
              change as well, and previously granted access will not be used for a new purpose that was not disclosed.
            </p>
            <p>
              If you keep using the website or the product after the update is posted, you accept the updated terms.
              If you do not agree, stop using the service and revoke Google access.
            </p>
          </LegalSection>

          <LegalSection id="contact" title="16. Contact Information">
            <p>Questions about these terms:</p>
            <LegalList
              items={[
                <>Application name: {APP_NAME}</>,
                <>
                  Website: <LegalLink href={APP_WEBSITE}>{APP_WEBSITE}</LegalLink>
                </>,
                <>
                  Privacy Policy: <LegalLink href="/privacy-policy">https://valuxpert.in/privacy-policy</LegalLink>
                </>,
                <>
                  Terms of Service: <LegalLink href="/terms">https://valuxpert.in/terms</LegalLink>
                </>,
                <>
                  Email: <LegalLink href={`mailto:${SUPPORT_EMAIL}`}>{SUPPORT_EMAIL}</LegalLink>
                </>,
              ]}
            />
            <p>A postal address is not published on this page.</p>
          </LegalSection>
        </div>
      </article>
    </LegalLayout>
  );
}
