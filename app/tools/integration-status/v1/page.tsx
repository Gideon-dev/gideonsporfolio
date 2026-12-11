import type { Metadata } from "next";
import Link from "next/link";
import CodeBlock from "@/components/docs/CodeBlock";
import { Callout, Code, H2, H3, List, P, Step, Steps, Table } from "@/components/docs/DocPrimitives";
import DocsShell from "@/components/docs/DocsShell";
import IntegrationStatusHeader from "@/components/tools/IntegrationStatusHeader";
import StatusPreview from "@/components/tools/StatusPreview";
import { AskStatusBadge, KindBadge, ModuleBadge } from "@/components/tools/StatusBadge";
import { site } from "@/lib/site";
import {
  askExample,
  askKindLabels,
  askStatusLabels,
  integrationStatus as tool,
  integrationStatusV1 as v1,
  layoutExampleV1,
  moduleStatusLabels,
  routeExample,
  scriptsExampleV1,
  typesExampleV1,
  type AskKind,
  type AskStatus,
  type ModuleStatus,
} from "@/lib/tools";

// The docs as they were for version 1, kept so readers can compare it with v2.

const title = "integration-status v1 docs";
const description = v1.summary;
const path = `/tools/${tool.slug}/v1`;

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: path },
  openGraph: { type: "article", url: path, siteName: site.name, title, description, locale: site.locale },
  twitter: { card: "summary_large_image", title, description },
};

const toc = [
  { id: "introduction", label: "Introduction" },
  { id: "why", label: "Why it exists" },
  { id: "how-it-works", label: "How it works" },
  { id: "data-model", label: "Data model" },
  { id: "statuses", label: "Statuses" },
  { id: "ask-lifecycle", label: "Ask lifecycle" },
  { id: "status-page", label: "The status page" },
  { id: "installation", label: "Installation" },
  { id: "upkeep", label: "Keeping it current" },
  { id: "limits", label: "Limits" },
] as const;

const moduleStatuses = Object.keys(moduleStatusLabels) as ModuleStatus[];
const askStatuses = Object.keys(askStatusLabels) as AskStatus[];
const askKinds = Object.keys(askKindLabels) as AskKind[];

const linkClass = "text-zinc-200 underline decoration-zinc-600 underline-offset-4 hover:decoration-zinc-300";

export default function IntegrationStatusDocsV1() {
  return (
    <DocsShell toc={toc} header={<IntegrationStatusHeader current="v1" tagline={v1.tagline} tags={v1.tags} />}>
      <Callout title={`You are reading the docs for v${v1.version}`}>
        Version 2 is the latest. It turns the three limits at the end of this page into features: checks that test each
        claim, statuses that cannot fall behind, and a nightly run.{" "}
        <Link href={`/tools/${tool.slug}`} className={linkClass}>
          Read the v2 docs
        </Link>
        .
      </Callout>

      <div className="mt-10">
        <H2 id="introduction">Introduction</H2>
      </div>
      <P>{v1.summary}</P>
      <P>{v1.adoption}</P>
      <Callout title="The rule it enforces">
        If a screen is wired, or a backend problem is found, it is written down as data in the same pull request.
        Everything else (the doc, the page, the counts) is generated from that.
      </Callout>

      <H2 id="why">Why it exists</H2>
      <List items={tool.problem.points} />
      <H3>The idea</H3>
      <List items={tool.idea.points} />
      <H3>What it gives a team</H3>
      <List items={tool.benefits.points} />

      <H2 id="how-it-works">How it works</H2>
      <P>One package, one direction of flow: data in, doc and page out.</P>
      <Steps>
        {v1.steps.map((step) => (
          <Step key={step.title} title={step.title}>
            <p>{step.detail}</p>
          </Step>
        ))}
      </Steps>
      <CodeBlock title="Package layout" code={layoutExampleV1} />

      <H2 id="data-model">Data model</H2>
      <P>
        Two shapes carry everything. A <Code>Module</Code> is a screen or feature in one app. An <Code>Ask</Code> is
        something the frontend needs from the backend or from product, with where, what and why.
      </P>
      <CodeBlock title="src/types.ts (excerpt)" code={typesExampleV1} />
      <H3>An ask</H3>
      <P>
        Asks are written for the person who will fix them. <Code>where</Code> points at the endpoint and the screen,{" "}
        <Code>what</Code> is the exact request, and <Code>why</Code> says what it breaks for people using the app.
      </P>
      <CodeBlock title="src/data/asks.ts" code={askExample} />

      <H2 id="statuses">Statuses</H2>
      <H3>Module status</H3>
      <Table
        head={["Status", "Meaning"]}
        rows={moduleStatuses.map((status) => [<ModuleBadge key={status} status={status} />, moduleStatusLabels[status].meaning])}
      />
      <H3>Ask kind</H3>
      <Table
        head={["Kind", "Meaning"]}
        rows={askKinds.map((kind) => [<KindBadge key={kind} kind={kind} />, askKindLabels[kind].meaning])}
      />
      <H3>Priority</H3>
      <Table
        head={["Priority", "Use it when"]}
        rows={[
          [<Code key="u">urgent</Code>, "A security hole, or it blocks a demo."],
          [<Code key="h">high</Code>, "It blocks a module."],
          [<Code key="n">normal</Code>, "It limits a module."],
          [<Code key="l">low</Code>, "Nice to have."],
        ]}
      />

      <H2 id="ask-lifecycle">Ask lifecycle</H2>
      <P>Asks move forward and are never deleted. A fix is not a fix until someone has checked it.</P>
      <div className="mt-6 flex flex-wrap items-center gap-3">
        {askStatuses.map((status, index) => (
          <span key={status} className="flex items-center gap-3">
            <AskStatusBadge status={status} />
            {index < askStatuses.length - 1 && (
              <span className="text-zinc-600" aria-hidden="true">
                →
              </span>
            )}
          </span>
        ))}
      </div>
      <Table
        head={["Status", "Meaning"]}
        rows={askStatuses.map((status) => [<AskStatusBadge key={status} status={status} />, askStatusLabels[status].meaning])}
      />
      <Callout title="Why 'claimed' exists">
        Backends often report a fix before it reaches the test environment. Claimed asks keep holding their screens up
        on the page until the fix has been measured, so a status page never shows green on someone&apos;s word.
      </Callout>

      <H2 id="status-page">The status page</H2>
      <P>
        Each app serves <Code>/integration-status</Code> when <Code>INTEGRATION_STATUS_PAGE=on</Code>. It is off by
        default, never indexed, and needs no sign-in, so it can be opened in a meeting.
      </P>
      <div className="mt-6">
        <StatusPreview />
      </div>
      <List
        items={[
          "Summary tiles per status that filter the module list.",
          "Tabs for modules, open asks, claimed asks and fixed asks, with search and a priority filter.",
          "Ask cards with where, what and why, the modules each one blocks, and other apps it affects.",
          "A Copy ask button that copies an ask as plain text, ready for a ticket or a chat.",
          "Deep links to #module-<id> and #ask-<id> that open the right tab.",
        ]}
      />
      <CodeBlock title="apps/<app>/src/app/integration-status/page.tsx" code={routeExample} />

      <H2 id="installation">Installation</H2>
      <P>
        The tool ships as a Claude Code plugin with a setup skill that scaffolds it into an existing pnpm and Turborepo
        monorepo. The plugin repository is private; access is available on request.
      </P>
      <Steps>
        <Step title="Detect the repo">
          <p>
            Find the package scope, the apps and their dev ports, the shared UI package and the API client. Node 22.18 or
            later runs the TypeScript sources directly.
          </p>
        </Step>
        <Step title="Add the package">
          <p>
            Copy the package template to <Code>packages/integration-status</Code> and create one data file per app. List
            every existing screen as a module with an honest status: a status page that starts empty is never filled.
          </p>
        </Step>
        <Step title="Wire the scripts">
          <p>Add the doc script and append the check to lint, then generate the first doc.</p>
          <CodeBlock title="package.json" code={scriptsExampleV1} />
        </Step>
        <Step title="Add the page">
          <p>
            Copy the UI components into the shared UI package, add the route to each app, and add{" "}
            <Code>INTEGRATION_STATUS_PAGE=</Code> to each <Code>.env.example</Code>.
          </p>
        </Step>
        <Step title="Verify">
          <p>
            <Code>pnpm status:doc --check</Code> exits 0, lint and type checks pass, and the page loads with the flag on
            and returns 404 with it off.
          </p>
        </Step>
      </Steps>

      <H2 id="upkeep">Keeping it current</H2>
      <Table
        head={["When", "Do"]}
        rows={[
          ["A screen is wired", "Update the module's status, endpoints and note."],
          ["A backend problem is found", "Add an ask with where, what and why, and link it from the modules it blocks."],
          ["The backend says it is fixed", "Mark the ask claimed with the date."],
          ["The fix is measured on staging", "Mark it fixed, record the answer, and update the modules."],
          ["Any of the above", "Run pnpm status:doc and commit it separately as docs(integration-status): …"],
        ]}
      />
      <Callout title="Help for AI-assisted work">
        The plugin adds a Claude Code hook. If a session commits wiring code without a matching integration-status
        update, the assistant is sent back once to log it.
      </Callout>

      <H2 id="limits">Limits</H2>
      <List items={v1.limits} />
      <P>
        Version 2 is built around these three.{" "}
        <Link href={`/tools/${tool.slug}#whats-new`} className={linkClass}>
          See what changed
        </Link>
        .
      </P>
    </DocsShell>
  );
}
