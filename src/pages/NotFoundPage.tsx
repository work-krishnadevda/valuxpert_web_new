import { Link } from "react-router-dom";
import { LegalLayout } from "@/components/legal/LegalLayout";
import { usePageMeta } from "@/components/legal/usePageMeta";

export default function NotFoundPage() {
  usePageMeta(
    "Page not found — ValuXpert",
    "This address is not a page on the ValuXpert public website."
  );

  return (
    <LegalLayout>
      <article className="mx-auto w-full max-w-3xl px-5 py-16 sm:px-6 md:py-24">
        <p className="text-xs font-semibold uppercase tracking-[0.08em] text-brand-600">404</p>
        <h1 className="mt-3 font-body text-3xl font-semibold tracking-tight text-ink-light sm:text-4xl">
          Page not found
        </h1>
        <p className="mt-4 max-w-xl text-base leading-7 text-ink-light/90">
          This address is not part of the ValuXpert public website. The homepage, Privacy Policy, and Terms of
          Service remain available without signing in.
        </p>
        <div className="mt-8 flex flex-wrap gap-4 text-sm font-medium">
          <Link
            to="/"
            className="rounded-control bg-brand-600 px-4 py-2.5 text-white hover:bg-brand-500 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-600"
          >
            Back to homepage
          </Link>
          <Link
            to="/privacy-policy"
            className="rounded-control border border-ink-light/15 px-4 py-2.5 text-ink-light hover:border-brand-500 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-600"
          >
            Privacy Policy
          </Link>
          <Link
            to="/terms"
            className="rounded-control border border-ink-light/15 px-4 py-2.5 text-ink-light hover:border-brand-500 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-600"
          >
            Terms of Service
          </Link>
        </div>
      </article>
    </LegalLayout>
  );
}
