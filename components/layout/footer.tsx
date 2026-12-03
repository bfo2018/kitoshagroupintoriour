import Link from "next/link";

import { FOOTER_LINKS, SITE } from "@/lib/constants";

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="relative mt-10 border-t border-border bg-bg text-text md:mt-14">
      <div className="mx-auto grid max-w-7xl gap-12 px-5 py-16 md:grid-cols-12 md:px-8 md:py-20">
        <div className="md:col-span-5">
          <Link
            href="/"
            prefetch={false}
            className="font-display text-3xl tracking-tight text-text"
          >
            <span className="text-text">Kitosha</span> Interiors
          </Link>
          <p className="mt-4 max-w-sm text-sm leading-relaxed text-muted">
            {SITE.tagline} Complete packages for hotels, cabins, hospitals,
            schools, and commercial offices — priced transparently in INR.
          </p>
          <div className="mt-6 space-y-1 text-sm text-text/85">
            <a
              href={`mailto:${SITE.email}`}
              className="block transition-colors hover:text-text"
            >
              {SITE.email}
            </a>
            <a
              href={`tel:${SITE.phone.replace(/\s/g, "")}`}
              className="block transition-colors hover:text-text"
            >
              {SITE.phone}
            </a>
            <p className="text-muted">{SITE.location}</p>
          </div>
        </div>

        <div className="md:col-span-3 md:col-start-7">
          <h2 className="text-xs font-medium uppercase tracking-[0.18em] text-muted">
            Explore
          </h2>
          <ul className="mt-4 space-y-2">
            {FOOTER_LINKS.explore.map((link) => (
              <li key={link.href}>
                <Link
                  href={link.href}
                  className="text-sm text-text/75 transition-colors hover:text-text"
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div className="md:col-span-3">
          <h2 className="text-xs font-medium uppercase tracking-[0.18em] text-muted">
            Company
          </h2>
          <ul className="mt-4 space-y-2">
            {FOOTER_LINKS.company.map((link) => (
              <li key={link.href}>
                <Link
                  href={link.href}
                  className="text-sm text-text/75 transition-colors hover:text-text"
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className="border-t border-border">
        <div className="mx-auto flex max-w-7xl flex-col gap-2 px-5 py-6 text-xs text-muted md:flex-row md:items-center md:justify-between md:px-8">
          <p>
            © {year} {SITE.name}. All rights reserved.
          </p>
          <p>Prices shown ex-GST · GST @ 18% applicable</p>
        </div>
      </div>
    </footer>
  );
}
