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
  { id: "about", title: "About ValuXpert" },
  { id: "information-we-collect", title: "Information We Collect" },
  { id: "google-account", title: "Google Account Integration" },
  { id: "gmail-data", title: "Gmail Data Access and Usage" },
  { id: "how-we-use", title: "How We Use Information" },
  { id: "email-processing", title: "Email Processing and Automation" },
  { id: "storage-security", title: "Data Storage and Security" },
  { id: "sharing", title: "Data Sharing and Third-Party Services" },
  { id: "retention", title: "Data Retention" },
  { id: "deletion", title: "Data Deletion" },
  { id: "user-rights", title: "User Rights and Choices" },
  { id: "cookies", title: "Cookies and Tracking" },
  { id: "children", title: "Children's Privacy" },
  { id: "changes", title: "Changes to This Privacy Policy" },
  { id: "contact", title: "Contact Information" },
] as const;

export default function PrivacyPolicyPage() {
  usePageMeta(
    "Privacy Policy — ValuXpert",
    "Privacy Policy for ValuXpert, including how Google account and Gmail data is accessed, used, stored, and deleted for business email automation."
  );

  return (
    <LegalLayout>
      <article className="mx-auto w-full max-w-3xl px-5 py-12 sm:px-6 md:py-16" aria-labelledby="privacy-title">
        <p className="text-xs font-semibold uppercase tracking-[0.08em] text-brand-600">Legal</p>
        <h1 id="privacy-title" className="mt-3 font-body text-3xl font-semibold tracking-tight text-ink-light sm:text-4xl">
          Privacy Policy
        </h1>
        <p className="mt-3 text-sm text-ink-muted">
          Last updated <time dateTime={LEGAL_LAST_UPDATED_ISO}>{LEGAL_LAST_UPDATED_LABEL}</time>
        </p>

        <div className="mt-8 rounded-card border border-brand-500/20 bg-surface-light2 px-5 py-4 text-sm leading-6 text-ink-light">
          {APP_NAME} is business software for property valuation companies. You can read this website without a
          Google account. When a user connects Gmail, {APP_NAME} uses that data only to provide the email automation
          shown in the product. That use follows the{" "}
          <LegalLink href={GOOGLE_API_USER_DATA_POLICY_URL}>Google API Services User Data Policy</LegalLink>, including
          the Limited Use requirements. Gmail data is not used for advertising and is not sold.
        </div>

        <ProductIdentity />
        <OnThisPage sections={sections} />

        <div className="mt-10 space-y-10">
          <LegalSection id="introduction" title="1. Introduction">
            <p>
              This Privacy Policy explains how {APP_NAME} handles information when you use the public website at{" "}
              <LegalLink href={APP_WEBSITE}>{APP_WEBSITE}</LegalLink>, request a demo, or use the {APP_NAME} product,
              including when you connect a Google account for email automation.
            </p>
            <p>
              {APP_NAME} is the application name. This page does not publish a registered office address or a
              compliance certification. If a detail you need for a contract is not on this page, write to{" "}
              <LegalLink href={`mailto:${SUPPORT_EMAIL}`}>{SUPPORT_EMAIL}</LegalLink> before you rely on it.
            </p>
            <p>
              If your organization has a separate written agreement with {APP_NAME}, that agreement controls fees and
              commercial terms where it expressly says so. This policy still describes how personal information and
              Google user data are handled.
            </p>
          </LegalSection>

          <LegalSection id="about" title="2. About ValuXpert">
            <p>
              {APP_NAME} is an operating platform for property valuation companies. The product is built to bring case
              management, field-visit evidence, approvals, HR operations, and bank-ready reporting into one workspace.
              A published part of that workflow is email case creation: a valuation instruction often arrives by email,
              and the operations team creates a case from it.
            </p>
            <p>
              The public website explains the product, lets you request a conversation, and publishes this policy and
              the <LegalLink href="/terms">Terms of Service</LegalLink>. The website does not ask you to sign in, and
              it does not read your Gmail account.
            </p>
          </LegalSection>

          <LegalSection id="information-we-collect" title="3. Information We Collect">
            <p>The information {APP_NAME} handles depends on how you interact with us.</p>
            <LegalList
              items={[
                "Contact and booking details you submit, such as your name, work email, phone number, company, and the message you type into the contact form or meeting scheduler.",
                "Account and workspace details for the product, such as user names, work email addresses, role, and the organization a workspace belongs to. Access inside a workspace is limited by role.",
                "Valuation operations data your organization puts into the product, such as case files, property details, site photos, reports, and employee or attendance records used for the HR features.",
                "Google account and Gmail data, only after a user approves that access. The categories are described in the Gmail section below.",
                "Support correspondence you send to us.",
                "Technical data a browser normally sends when it loads this website, such as IP address, browser type, and the page requested. This public site does not run an advertising tracker.",
              ]}
            />
            <p>
              We do not ask you to send government identity numbers, passwords, or mailbox credentials through the
              contact form. Do not put secrets in a demo request.
            </p>
          </LegalSection>

          <LegalSection id="google-account" title="4. Google Account Integration">
            <p>
              {APP_NAME} requests Google account access so a valuation company can connect a business mailbox and use
              email automation inside the product. The purpose is operational: inbound bank or client email is a
              common way a valuation case starts, and teams also need to send operational email about those cases.
            </p>
            <p>
              Google shows a consent screen before access is granted. That screen is the list of permissions you are
              approving. If you decline, Gmail automation is not turned on for that account. Reading this website does
              not connect a Google account and does not grant Gmail access.
            </p>
            <p>
              Connect only a Google account you are authorized to connect for your organization. A mailbox may contain
              bank instructions, borrower details, and property documents. Your organization is responsible for having
              the right to process that information.
            </p>
            <p>
              You can revoke access at any time from your Google Account, without using {APP_NAME}. Open{" "}
              <LegalLink href={GOOGLE_PERMISSIONS_URL}>Google Account third-party access</LegalLink>, select{" "}
              {APP_NAME}, and remove access. Revoking access stops further Gmail calls for that account. It does not,
              by itself, delete case records already saved in the workspace. Use the deletion process below for that.
            </p>
            <p>
              If the product provides a disconnect control in workspace settings, you can use that as well. Removing
              the connection in the product and removing it in Google are both ways to stop further access.
            </p>
          </LegalSection>

          <LegalSection id="gmail-data" title="5. Gmail Data Access and Usage">
            <p>
              {APP_NAME}&apos;s use and transfer of information received from Google APIs adhere to the{" "}
              <LegalLink href={GOOGLE_API_USER_DATA_POLICY_URL}>Google API Services User Data Policy</LegalLink>,
              including the Limited Use requirements.
            </p>
            <p>
              Gmail data is used only to provide or improve the user-facing email automation features of {APP_NAME}.
              It is not used to serve advertisements. It is not sold. It is not used to determine creditworthiness or
              for lending decisions. It is not transferred to advertising platforms or data brokers.
            </p>
            <p>
              The exact Gmail permissions are the ones listed on Google&apos;s consent screen for the feature you
              enable. Depending on that approval, the product may access:
            </p>
            <LegalList
              items={[
                "The email address of the connected account, so the workspace can show which mailbox is connected.",
                "Message metadata, such as sender, recipients, date, and subject, so a valuation instruction can be found and matched to a case.",
                "Message content, when the feature needs the instruction or other text in the email to create or update a case, or to prepare a reply you requested.",
                "Attachments, such as a bank PDF or property document, when that file needs to be filed on a case.",
                "The ability to create or send mail, only if you enable a feature that drafts or sends operational email from the connected mailbox.",
              ]}
            />
            <p>
              {APP_NAME} staff do not read Gmail content unless you give affirmative permission for that review, it is
              necessary for security (such as investigating abuse), it is required by law, or the data is aggregated
              and used for internal operations in line with Google&apos;s Limited Use rules.
            </p>
            <p>
              People in your own organization who already have permission to see a case can see the case record,
              including email content that was saved onto that case. That is your organization using its own
              workspace. It is separate from {APP_NAME} staff reading Gmail.
            </p>
          </LegalSection>

          <LegalSection id="how-we-use" title="6. How We Use Information">
            <p>We use information for these purposes:</p>
            <LegalList
              items={[
                "To provide the valuation workspace: cases, field evidence, approvals, HR records, and reports your organization asks the product to handle.",
                "To provide email automation you enable, as described in this policy.",
                "To respond to demo requests, support emails, and meeting bookings.",
                "To authenticate users, apply role-based access, and keep one customer’s workspace separate from another customer’s workspace.",
                "To protect the service, investigate abuse, and fix faults.",
                "To meet a legal duty, or to establish or defend a legal claim.",
                "To understand, in aggregated form, whether the public website is working. This site does not use that information for advertising.",
              ]}
            />
            <p>
              We do not sell personal information. We do not use Google user data for advertising, retargeting, or
              credit scoring.
            </p>
          </LegalSection>

          <LegalSection id="email-processing" title="7. Email Processing and Automation">
            <p>
              Email automation supports the valuation workflow. A connected mailbox may be used to detect an inbound
              message that looks like a valuation request, help create or update a case from the details in that
              message, file an attachment on the case when the feature is set up to do so, and prepare or send an
              operational email when a user, or an automation the customer configured, asks the product to do so.
            </p>
            <p>
              Message content is processed to perform those steps. Where that processing creates or updates a
              workspace record — a case, a document, or a log of a message the product sent — that record is stored so
              the team can continue the work. {APP_NAME} does not claim that email bodies are never stored. A case
              built from an email may need to keep the message content or the attachment the case is based on.
            </p>
            <p>
              A message that is checked and not turned into a workspace record does not need to be kept as a case.
              This page does not promise that every unread message is discarded after a fixed number of seconds,
              because that depends on the automation the customer configures. What this page does promise is the
              Limited Use limit: Gmail data is processed for the user-facing email features, not for advertising or
              for an unrelated purpose.
            </p>
            <p>
              Automated reading can be wrong. Users must check case data before a report is finalized or sent to a
              bank. {APP_NAME} does not issue a valuation opinion and does not make a lending decision.
            </p>
            <p>
              Messages are sent only at the direction of the customer or its users, including an automation that the
              customer turned on. The customer is responsible for the content of those messages and for having a
              lawful basis to process email about clients, borrowers, and properties.
            </p>
          </LegalSection>

          <LegalSection id="storage-security" title="8. Data Storage and Security">
            <p>
              The {APP_NAME} product is hosted on Amazon Web Services. Workspace records, including valuation reports,
              client records, and documents, are encrypted in transit and at rest. Each valuation company operates in
              a logically isolated workspace, and role-based access limits what each user can open. One customer’s
              workspace is not made visible to another customer.
            </p>
            <p>
              Google OAuth access tokens and refresh tokens are confidential credentials. They are used only to call
              the Google APIs required by the feature you authorized. They are not embedded in this public website,
              they are not sent to the contact-form or scheduling tools on this website, and they are not shared with
              other {APP_NAME} customers. You can invalidate further use of a token immediately by revoking access in
              your Google Account.
            </p>
            <p>
              This page does not name a key-management product, a token-rotation interval, or a security certification.
              Those controls sit in the application environment. Ask {SUPPORT_EMAIL} if a procurement review needs
              that detail. No certification is claimed here.
            </p>
            <p>
              This public website does not store Gmail content or Google tokens. Case records and Google connection
              tokens belong to the product workspace, not to the marketing pages.
            </p>
          </LegalSection>

          <LegalSection id="sharing" title="9. Data Sharing and Third-Party Services">
            <p>We share information only in the situations below.</p>
            <LegalList
              items={[
                "Service providers that host or deliver the product. Application hosting is on Amazon Web Services. Providers process data to run the service, not for their own advertising.",
                "Google, when the product calls Gmail or another Google API you authorized.",
                "People and systems you direct us to use, including users in your organization and a bank or client channel you submit a finished report to. Sending a report to a bank is your organization’s action. It is not a sale of Gmail data.",
                "The contact form on this website, which is delivered through EmailJS to info@valuxpert.in. That form does not receive Gmail data.",
                "Cal.com, when you open the meeting scheduler on this website and enter booking details. The scheduler does not receive Gmail data.",
                "Google Fonts, which serves the typefaces used on this website.",
                "A disclosure required by law, regulation, or valid legal process, or a disclosure needed to investigate abuse and protect the security of the service.",
                "A business transfer, and only so the service can continue, with notice where the law requires it.",
              ]}
            />
            <p>
              We do not sell personal information or Gmail data. We do not transfer Gmail data to advertising
              networks, data brokers, or credit-decisioning services.
            </p>
          </LegalSection>

          <LegalSection id="retention" title="10. Data Retention">
            <p>
              Workspace information is kept while the customer workspace is active and as needed to provide the
              service, meet a legal duty, and resolve disputes. A message that was saved as part of a case stays with
              that case until the customer deletes it or asks us to delete the workspace. A message that was not
              turned into a case record is not kept as a case file.
            </p>
            <p>
              Google connection credentials are kept while that connection remains active. Revoking access stops
              further use. Deleting the underlying workspace record is a separate request, described below.
            </p>
            <p>
              This page does not publish one fixed number of days for every category of email, backup, or log. Backup
              copies may exist so the service can be restored. If your organization needs a written retention schedule
              for a contract, email {SUPPORT_EMAIL}. Until a record is deleted, it remains available to the authorized
              users of the workspace that created it.
            </p>
            <p>
              Contact-form and scheduling details are kept long enough to respond and to keep a record of the
              conversation. You can ask us to delete a demo request.
            </p>
          </LegalSection>

          <LegalSection id="deletion" title="11. Data Deletion">
            <p>
              To request deletion, email <LegalLink href={`mailto:${SUPPORT_EMAIL}`}>{SUPPORT_EMAIL}</LegalLink> from
              an address that can act for the workspace. Use the subject “Data deletion request”. Include the
              workspace name, the Google account email that was connected, and whether you want deletion of the Google
              connection, of specific cases, or of the workspace.
            </p>
            <p>
              We will confirm the request and delete the personal information we are required to delete. We may ask
              for enough information to verify that the requester is allowed to act for the workspace. We may retain
              information we must keep to comply with law, resolve a dispute, or complete a transaction you already
              asked us to perform, such as a report that was already delivered to a bank.
            </p>
            <p>
              Revoking Google access at{" "}
              <LegalLink href={GOOGLE_PERMISSIONS_URL}>{GOOGLE_PERMISSIONS_URL}</LegalLink> stops future Gmail access.
              It does not automatically erase valuation records already stored in the workspace. Send the deletion
              email if you want those records removed.
            </p>
          </LegalSection>

          <LegalSection id="user-rights" title="12. User Rights and Choices">
            <p>You can make the following choices:</p>
            <LegalList
              items={[
                "Refuse or later revoke Google account access, as described above.",
                "Ask for access to personal information we hold about you, or ask us to correct it.",
                "Ask for deletion, as described above.",
                "Ask for a copy of workspace information your organization stored, where we can provide it.",
                "Stop using the product, and ask a workspace administrator to remove your user.",
                "Decide not to submit the contact form or book a meeting.",
              ]}
            />
            <p>
              Additional rights may exist under the privacy law that applies where you or your organization are
              located. Write to us and we will honor a request we are legally required to honor, after we verify the
              requester. This page does not claim a specific statutory certification.
            </p>
            <p>
              Workspace administrators control which colleagues can see case data. A request from one user cannot
              override another organization’s ownership of a shared case file. We will tell you if we cannot complete
              a request, and why, unless the law restricts that notice.
            </p>
          </LegalSection>

          <LegalSection id="cookies" title="13. Cookies and Tracking">
            <p>
              This public website does not set {APP_NAME} advertising cookies, and it does not run a third-party
              advertising pixel. We do not sell browsing data.
            </p>
            <p>Your browser may still receive cookies or similar storage from services this website loads:</p>
            <LegalList
              items={[
                "Google Fonts, which provides the typefaces.",
                "Cal.com, if you open the meeting scheduler.",
                "EmailJS, if you submit the contact form.",
                "Ordinary browser storage required to load the site.",
              ]}
            />
            <p>
              The signed-in product may use strictly necessary cookies or similar storage to keep a session and to
              protect the account. Those cookies are not used to advertise to you. This marketing website does not
              itself sign you in.
            </p>
            <p>
              You can control cookies in your browser. Blocking them may stop the meeting scheduler or the contact
              form from working. It does not revoke Gmail access. Use the Google Account permissions page for that.
            </p>
          </LegalSection>

          <LegalSection id="children" title="14. Children's Privacy">
            <p>
              {APP_NAME} is not directed to children under 18. It is software for valuation businesses and their
              authorized staff. We do not knowingly let a child create an account, and we do not knowingly collect
              personal information from a child through this website.
            </p>
            <p>
              A case file a customer uploads may incidentally name a minor, for example a family member in a property
              document. That information is processed only as part of the customer’s case. If you believe a child has
              provided personal information directly to {APP_NAME}, email {SUPPORT_EMAIL} and we will delete it.
            </p>
          </LegalSection>

          <LegalSection id="changes" title="15. Changes to This Privacy Policy">
            <p>
              We may update this policy. When we do, we will change the “Last updated” date at the top of this page.
              If a change materially expands how Gmail data is used, we will describe that change on this page before
              or when it takes effect, and we will not use previously granted Google access for a new purpose that the
              consent screen and this policy did not cover.
            </p>
            <p>
              Continued use of the website or the product after the updated policy is posted means you have had a
              chance to read it. If you do not agree with a change, stop using the service and revoke Google access.
            </p>
          </LegalSection>

          <LegalSection id="contact" title="16. Contact Information">
            <p>Questions about this policy, Google access, or a deletion request:</p>
            <LegalList
              items={[
                <>
                  Application name: {APP_NAME}
                </>,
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
            <p>A postal address is not published on this page. Email is the contact method for privacy requests.</p>
          </LegalSection>
        </div>
      </article>
    </LegalLayout>
  );
}
