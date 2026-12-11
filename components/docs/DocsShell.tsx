import Link from "next/link";
import type { ReactNode } from "react";
import OnThisPage from "@/components/docs/OnThisPage";
import { integrationStatus as tool } from "@/lib/tools";

/**
 * The three-column docs layout: site nav on the left, the page in the middle,
 * and "On this page" on the right, which follows the scroll position.
 */
export default function DocsShell({
  toc,
  header,
  children,
}: {
  toc: readonly { id: string; label: string }[];
  header: ReactNode;
  children: ReactNode;
}) {
  return (
    <div className="mx-auto max-w-7xl c-space pb-24 pt-28">
      <div className="lg:grid lg:grid-cols-[200px_minmax(0,1fr)] lg:gap-10 xl:grid-cols-[200px_minmax(0,1fr)_180px]">
        {/* Left: site-level docs nav */}
        <aside className="hidden lg:block" aria-label="Docs">
          <nav className="sticky top-28 space-y-6 text-sm">
            <div>
              <p className="mb-2 font-medium text-zinc-100">Internal tools</p>
              <ul className="space-y-1">
                <li>
                  <Link
                    href={`/tools/${tool.slug}`}
                    aria-current="page"
                    className="block rounded-md bg-zinc-900 px-2 py-1 font-mono text-zinc-100"
                  >
                    {tool.name}
                  </Link>
                </li>
              </ul>
            </div>
            <div>
              <p className="mb-2 font-medium text-zinc-100">Portfolio</p>
              <ul className="space-y-1 text-zinc-500">
                <li>
                  <Link href="/#tools" className="block px-2 py-1 transition-colors hover:text-zinc-100">
                    Tools overview
                  </Link>
                </li>
                <li>
                  <Link href="/#experience" className="block px-2 py-1 transition-colors hover:text-zinc-100">
                    Work
                  </Link>
                </li>
                <li>
                  <Link href="/#contact" className="block px-2 py-1 transition-colors hover:text-zinc-100">
                    Contact
                  </Link>
                </li>
              </ul>
            </div>
          </nav>
        </aside>

        {/* Main column */}
        <main id="main" className="min-w-0 max-w-3xl">
          {header}
          <div className="mt-10">
            {children}

            <div className="mt-16 flex flex-col gap-4 border-t border-zinc-800 pt-8 sm:flex-row sm:items-center sm:justify-between">
              <Link href="/#tools" className="hero-link text-sm">
                <span aria-hidden="true">←</span> Back to the portfolio
              </Link>
              <Link href="/#contact" className="hero-link text-sm">
                Ask me about it <span aria-hidden="true">→</span>
              </Link>
            </div>
          </div>
        </main>

        {/* Right: on this page */}
        <aside className="hidden xl:block" aria-label="On this page">
          <OnThisPage items={toc} />
        </aside>
      </div>
    </div>
  );
}
