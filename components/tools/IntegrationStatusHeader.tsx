import Link from "next/link";
import { integrationStatus as tool, integrationStatusVersions, type DocsVersion } from "@/lib/tools";

/** The docs header: breadcrumb, name, tagline, the v1 / v2 switch and the tags. */
export default function IntegrationStatusHeader({
  current,
  tagline,
  tags,
}: {
  current: DocsVersion;
  tagline: string;
  tags: readonly string[];
}) {
  return (
    <header>
      <nav aria-label="Breadcrumb" className="flex items-center gap-1.5 text-sm text-zinc-500">
        <Link href="/#tools" className="transition-colors hover:text-zinc-100">
          Tools
        </Link>
        <span aria-hidden="true">/</span>
        <span className="text-zinc-300">{tool.name}</span>
      </nav>

      <div className="mt-4 flex flex-wrap items-center justify-between gap-4">
        <h1 className="font-mono text-4xl font-semibold tracking-tight text-zinc-50">{tool.name}</h1>
        <nav
          aria-label="Documentation version"
          className="inline-flex rounded-lg border border-zinc-800 bg-zinc-900/60 p-0.5 font-mono text-xs"
        >
          {integrationStatusVersions.map((entry) => {
            const isCurrent = entry.id === current;
            return (
              <Link
                key={entry.id}
                href={entry.href}
                aria-current={isCurrent ? "page" : undefined}
                title={`Read the docs for v${entry.version}`}
                className={`flex items-center gap-1.5 rounded-md px-3 py-1.5 transition-colors ${
                  isCurrent ? "bg-zinc-100 text-zinc-900" : "text-zinc-400 hover:text-zinc-100"
                }`}
              >
                v{entry.version}
                {entry.latest ? (
                  <span
                    className={`rounded px-1 text-[10px] uppercase tracking-wide ${
                      isCurrent ? "bg-zinc-900/10 text-zinc-700" : "bg-zinc-800 text-zinc-400"
                    }`}
                  >
                    latest
                  </span>
                ) : null}
              </Link>
            );
          })}
        </nav>
      </div>

      <p className="mt-3 text-lg text-zinc-400">{tagline}</p>
      <div className="mt-5 flex flex-wrap gap-2">
        {tags.map((tag) => (
          <span key={tag} className="rounded-md border border-zinc-800 px-2 py-0.5 text-xs text-zinc-400">
            {tag}
          </span>
        ))}
      </div>
    </header>
  );
}
