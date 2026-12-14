import type { ReactNode } from "react";
import { Link, NavLink } from "react-router-dom";
import Container from "@/components/common/Container/Container";
import Logo from "@/components/common/Logo/Logo";
import {
  APP_NAME,
  APP_WEBSITE,
  LEGAL_LAST_UPDATED_ISO,
  LEGAL_LAST_UPDATED_LABEL,
  PRIVACY_POLICY_URL,
  SUPPORT_EMAIL,
  SUPPORT_PHONE_DISPLAY,
  SUPPORT_PHONE_TEL,
  TERMS_URL,
} from "@/data/siteIdentity";

const headerLinks = [
  { to: "/", label: "Home", end: true },
  { to: "/privacy-policy", label: "Privacy Policy", end: false },
  { to: "/terms", label: "Terms", end: false },
];

export function LegalLayout({ children }: { children: ReactNode }) {
  return (
    <div className="min-h-screen bg-surface-light1 font-body text-ink-light">
      <a
        href="#main-content"
        className="fixed left-4 top-4 z-[200] -translate-y-24 rounded-control bg-brand-500 px-4 py-2.5 text-nav font-semibold text-white opacity-0 transition-all duration-150 focus:translate-y-0 focus:opacity-100 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
      >
        Skip to main content
      </a>

      <header className="sticky top-0 z-50 border-b border-ink-light/10 bg-[#cbb9ff]">
        <Container>
          <div className="flex flex-col gap-3 py-3 sm:h-20 sm:flex-row sm:items-center sm:justify-between sm:py-0">
            <Logo href="/" height={36} className="h-9 w-auto" />
            <nav aria-label="Primary" className="flex flex-wrap items-center gap-x-5 gap-y-2">
              {headerLinks.map((link) => (
                <NavLink
                  key={link.to}
                  to={link.to}
                  end={link.end}
                  className={({ isActive }) =>
                    `text-sm font-medium transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brand-600 ${
                      isActive ? "text-brand-600" : "text-[#2B285A] hover:text-[#635BFF]"
                    }`
                  }
                >
                  {link.label}
                </NavLink>
              ))}
            </nav>
          </div>
        </Container>
      </header>

      <main id="main-content">{children}</main>
      <LegalFooter />
    </div>
  );
}

export function LegalSection({
  id,
  title,
  children,
}: {
  id: string;
  title: string;
  children: ReactNode;
}) {
  return (
    <section id={id} className="scroll-mt-28 border-t border-ink-light/10 pt-8" aria-labelledby={`${id}-heading`}>
      <h2 id={`${id}-heading`} className="font-body text-xl font-semibold tracking-tight text-ink-light sm:text-2xl">
        {title}
      </h2>
      <div className="mt-4 space-y-4 text-[15px] leading-7 text-ink-light/90 sm:text-base">{children}</div>
    </section>
  );
}

export function LegalLink({ href, children }: { href: string; children: ReactNode }) {
  const className =
    "font-medium text-brand-600 underline decoration-brand-400 underline-offset-[3px] hover:text-brand-500 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-600";

  if (href.startsWith("/")) {
    return (
      <Link to={href} className={className}>
        {children}
      </Link>
    );
  }

  const isWeb = href.startsWith("http://") || href.startsWith("https://");

  return (
    <a
      href={href}
      className={className}
      {...(isWeb ? { target: "_blank", rel: "noopener noreferrer" } : {})}
    >
      {children}
    </a>
  );
}

export function LegalList({ items }: { items: ReactNode[] }) {
  return (
    <ul className="list-disc space-y-2 pl-5 marker:text-brand-500">
      {items.map((item, index) => (
        <li key={index}>{item}</li>
      ))}
    </ul>
  );
}

export function ProductIdentity() {
  const rows: { label: string; value: ReactNode }[] = [
    { label: "Application name", value: APP_NAME },
    {
      label: "Application website",
      value: <LegalLink href={APP_WEBSITE}>{APP_WEBSITE}</LegalLink>,
    },
    {
      label: "Privacy Policy",
      value: <LegalLink href={PRIVACY_POLICY_URL}>{PRIVACY_POLICY_URL}</LegalLink>,
    },
    {
      label: "Terms of Service",
      value: <LegalLink href={TERMS_URL}>{TERMS_URL}</LegalLink>,
    },
    {
      label: "Support email",
      value: <LegalLink href={`mailto:${SUPPORT_EMAIL}`}>{SUPPORT_EMAIL}</LegalLink>,
    },
    {
      label: "Support phone",
      value: <LegalLink href={`tel:${SUPPORT_PHONE_TEL}`}>{SUPPORT_PHONE_DISPLAY}</LegalLink>,
    },
  ];

  return (
    <dl className="mt-8 grid gap-4 rounded-card border border-ink-light/10 bg-white p-5 sm:grid-cols-2">
      {rows.map((row) => (
        <div key={row.label} className="min-w-0">
          <dt className="text-xs font-semibold uppercase tracking-[0.08em] text-ink-muted">{row.label}</dt>
          <dd className="mt-1 break-words text-sm font-medium text-ink-light">{row.value}</dd>
        </div>
      ))}
    </dl>
  );
}

export function OnThisPage({ sections }: { sections: readonly { id: string; title: string }[] }) {
  return (
    <nav aria-label="On this page" className="mt-8 rounded-card border border-ink-light/10 bg-white p-5">
      <p className="text-xs font-semibold uppercase tracking-[0.08em] text-brand-600">On this page</p>
      <ol className="mt-3 grid gap-2 sm:grid-cols-2">
        {sections.map((section, index) => (
          <li key={section.id}>
            <a
              href={`#${section.id}`}
              className="text-sm text-ink-light/80 underline-offset-2 hover:text-brand-600 hover:underline focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-600"
            >
              {index + 1}. {section.title}
            </a>
          </li>
        ))}
      </ol>
    </nav>
  );
}

function LegalFooter() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-ink-light/10">
      <Container>
        <div className="flex flex-col gap-4 py-8 text-sm text-ink-muted sm:flex-row sm:items-center sm:justify-between">
          <p>© {year} ValuXpert. All rights reserved.</p>
          <nav aria-label="Legal" className="flex flex-wrap gap-x-6 gap-y-2">
            <NavLink
              to="/privacy-policy"
              rel="privacy-policy"
              className="hover:text-ink-light focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-600"
            >
              Privacy Policy
            </NavLink>
            <NavLink
              to="/terms"
              rel="terms-of-service"
              className="hover:text-ink-light focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-600"
            >
              Terms of Service
            </NavLink>
            <a
              href={`mailto:${SUPPORT_EMAIL}`}
              className="hover:text-ink-light focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-600"
            >
              {SUPPORT_EMAIL}
            </a>
          </nav>
        </div>
        <p className="pb-8 text-xs text-ink-muted">
          Last updated <time dateTime={LEGAL_LAST_UPDATED_ISO}>{LEGAL_LAST_UPDATED_LABEL}</time>.
        </p>
      </Container>
    </footer>
  );
}
