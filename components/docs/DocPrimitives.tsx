import type { ReactNode } from "react";

// Small building blocks shared by the docs pages.

export function H2({ id, children }: { id: string; children: ReactNode }) {
  return (
    <h2 id={id} className="mt-14 scroll-mt-28 border-b border-zinc-800 pb-2 text-2xl font-semibold tracking-tight text-zinc-100 first:mt-0">
      <a href={`#${id}`} className="hover:underline hover:decoration-zinc-600 hover:underline-offset-4">
        {children}
      </a>
    </h2>
  );
}

export function H3({ children }: { children: ReactNode }) {
  return <h3 className="mt-8 text-lg font-semibold tracking-tight text-zinc-100">{children}</h3>;
}

export function P({ children }: { children: ReactNode }) {
  return <p className="mt-5 leading-7 text-zinc-400">{children}</p>;
}

export function Code({ children }: { children: ReactNode }) {
  return (
    <code className="rounded-md border border-zinc-800 bg-zinc-900 px-1.5 py-0.5 font-mono text-[0.85em] text-zinc-200">
      {children}
    </code>
  );
}

export function Callout({ title: heading, children }: { title: string; children: ReactNode }) {
  return (
    <div className="mt-6 rounded-lg border border-zinc-800 bg-zinc-900/40 px-4 py-3">
      <p className="text-sm font-medium text-zinc-100">{heading}</p>
      <div className="mt-1 text-sm leading-6 text-zinc-400">{children}</div>
    </div>
  );
}

export function Steps({ children }: { children: ReactNode }) {
  return <ol className="mt-6 ml-3 border-l border-zinc-800 [counter-reset:step]">{children}</ol>;
}

export function Step({ title: heading, children }: { title: string; children: ReactNode }) {
  return (
    <li className="relative pb-8 pl-8 [counter-increment:step] last:pb-0 before:absolute before:-left-[13px] before:top-0 before:flex before:h-[26px] before:w-[26px] before:items-center before:justify-center before:rounded-full before:border before:border-zinc-700 before:bg-zinc-950 before:font-mono before:text-xs before:text-zinc-300 before:content-[counter(step)]">
      <h3 className="pt-0.5 font-semibold text-zinc-100">{heading}</h3>
      <div className="text-zinc-400 [&>p]:mt-2 [&>p]:leading-7">{children}</div>
    </li>
  );
}

export function List({ items }: { items: readonly string[] }) {
  return (
    <ul className="mt-5 ml-6 list-disc space-y-2 text-zinc-400 marker:text-zinc-600">
      {items.map((item) => (
        <li key={item} className="leading-7">
          {item}
        </li>
      ))}
    </ul>
  );
}

export function Table({ head, rows }: { head: readonly string[]; rows: readonly (readonly ReactNode[])[] }) {
  return (
    <div className="mt-6 overflow-x-auto rounded-lg border border-zinc-800">
      <table className="w-full text-left text-sm">
        <thead className="bg-zinc-900/60 text-zinc-300">
          <tr>
            {head.map((cell) => (
              <th key={cell} className="px-4 py-2.5 font-medium">
                {cell}
              </th>
            ))}
          </tr>
        </thead>
        <tbody className="divide-y divide-zinc-800">
          {rows.map((row, index) => (
            <tr key={index} className="align-top">
              {row.map((cell, cellIndex) => (
                <td key={cellIndex} className={`px-4 py-3 ${cellIndex === 0 ? "whitespace-nowrap" : "text-zinc-400"}`}>
                  {cell}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
