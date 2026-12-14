import type { Metadata } from "next";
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
  installCommands,
  integrationStatus as tool,
  layoutExample,
  moduleStatusLabels,
  pendingExample,
  probeExample,
  releases,
  v1ToLatest,
  repoSetup,
  routeExample,
  scriptsExample,
  typesExample,
  updateCommands,
  updateLayers,
  v2Expectations,
  v2Limits,
  v2Polish,
  v2RemainingLimits,
  v2Scripts,
  v2UpgradeStages,
  v2Upgrades,
  v21Changes,
  type AskKind,
  type AskStatus,
  type ModuleStatus,
} from "@/lib/tools";

const title = "integration-status docs";
const description = tool.summary;

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: `/tools/${tool.slug}` },
  openGraph: { type: "article", url: `/tools/${tool.slug}`, siteName: site.name, title, description, locale: site.locale },
  twitter: { card: "summary_large_image", title, description },
};

const toc = [
  { id: "introduction", label: "Introduction" },
  { id: "whats-new", label: "What's new in v2" },
  { id: "releases", label: "Releases" },
  { id: "why", label: "Why it exists" },
  { id: "how-it-works", label: "How it works" },
  { id: "data-model", label: "Data model" },
  { id: "statuses", label: "Statuses" },
  { id: "ask-lifecycle", label: "Ask lifecycle" },
  { id: "status-page", label: "The status page" },
  { id: "testing", label: "Testing the claims" },
  { id: "scripts", label: "Scripts" },
  { id: "installation", label: "Install and update" },
  { id: "upgrading", label: "Upgrading from v1" },
  { id: "upkeep", label: "Keeping it current" },
  { id: "limits", label: "Limits" },
] as const;

const moduleStatuses = Object.keys(moduleStatusLabels) as ModuleStatus[];
const askStatuses = Object.keys(askStatusLabels) as AskStatus[];
const askKinds = Object.keys(askKindLabels) as AskKind[];

export default function IntegrationStatusDocs() {
  return (
    <DocsShell toc={toc} header={<IntegrationStatusHeader current="v2" tagline={tool.tagline} tags={tool.tags} />}>
      <H2 id="introduction">Introduction</H2>
      <P>{tool.summary}</P>
      <Callout title="The rule it enforces">
        If a screen is wired, or a backend problem is found, it is written down as data in the same pull request.
        Everything else (the doc, the page, the counts) is generated from that.
      </Callout>

      <H2 id="whats-new">What&apos;s new in v2</H2>
      <P>
        Version 1 ended its own documentation with three limits. Version 2 is built around them. The largest was that
        the tool described the integration without testing it, so a status was only ever someone&apos;s word.
      </P>
      <H3>The limits, and what v2 does about each</H3>
      <div className="mt-6 space-y-4">
        {v2Limits.map((item) => (
          <div key={item.limit} className="rounded-lg border border-zinc-800 bg-zinc-900/40 px-4 py-4">
            <p className="font-medium text-zinc-100">&ldquo;{item.limit}&rdquo;</p>
            <dl className="mt-3 space-y-2 text-sm leading-6">
              <div>
                <dt className="inline font-medium text-zinc-300">How v2 solves it: </dt>
                <dd className="inline text-zinc-400">{item.how}</dd>
              </div>
              <div>
                <dt className="inline font-medium text-zinc-300">What you gain: </dt>
                <dd className="inline text-zinc-400">{item.benefit}</dd>
              </div>
              <div>
                <dt className="inline font-medium text-zinc-300">Where it stands: </dt>
                <dd className="inline text-zinc-400">{item.state}.</dd>
              </div>
            </dl>
          </div>
        ))}
      </div>
      <H3>Upgrades</H3>
      <List items={v2Upgrades} />
      <H3>Polish</H3>
      <List items={v2Polish} />
      <H3>What changed in 2.1</H3>
      <P>
        Version 2.1 reworks the status page after a first run on a real monorepo, where the top of the page was crowded
        and some figures did not add up. The data files, the checks and the scripts are unchanged.
      </P>
      <List items={v21Changes} />
      <Callout title="Where v2 stands">
        Version 2 was tested against a throwaway monorepo with a stub backend, then rolled out to one of the two client
        monorepos, where it runs with the smoke layer and is now on 4.0. Version 2.1 comes from that first real use.
      </Callout>

      <H2 id="releases">Releases since 2.1</H2>
      <P>The data, the checks and the page work as before in each.</P>
      {releases.map((release) => (
        <div key={release.version}>
          <H3>
            {release.version}: {release.title}
          </H3>
          <List items={release.points} />
        </div>
      ))}

      <H2 id="why">Why it exists</H2>
      <List items={tool.problem.points} />
      <H3>The idea</H3>
      <List items={tool.idea.points} />
      <H3>What it gives a team</H3>
      <List items={tool.benefits.points} />

      <H2 id="how-it-works">How it works</H2>
      <P>One package, one direction of flow: data in, doc and page out.</P>
      <Steps>
        {tool.steps.map((step) => (
          <Step key={step.title} title={step.title}>
            <p>{step.detail}</p>
          </Step>
        ))}
      </Steps>
      <CodeBlock title="Package layout" code={layoutExample} />

      <H2 id="data-model">Data model</H2>
      <P>
        Two shapes carry everything. A <Code>Module</Code> is a screen or feature in one app. An <Code>Ask</Code> is
        something the frontend needs from the backend or from product, with where, what and why.
      </P>
      <CodeBlock title="src/types.ts (excerpt)" code={typesExample} />
      <H3>An ask</H3>
      <P>
        Asks are written for the person who will fix them. <Code>where</Code> points at the endpoint and the screen,{" "}
        <Code>what</Code> is the exact request, and <Code>why</Code> says what it breaks for people using the app.
      </P>
      <CodeBlock title="src/data/asks.ts" code={askExample} />
      <H3>A partly connected module says why</H3>
      <P>
        In version 2 a module that is wired but held back must name the reason: an open or claimed ask, or a{" "}
        <Code>pending</Code> item owned by <Code>frontend</Code> (code still to write) or <Code>check</Code> (it should
        work, and nobody has confirmed it). Lint fails when a partly connected module has no reason left, so the status
        cannot stay behind after the check is done.
      </P>
      <CodeBlock title="src/data/<app>.ts" code={pendingExample} />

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
          "New in v2: modules as a list or a grid, a tab per status, and a 'waiting on' filter (Frontend, Backend, Product, Check).",
          "New in v2: a 'How to read this page' panel, behind a notes icon in the header, that draws each label as its badge and says what it means, who acts on it and what they do next.",
          "New in v2: a Checks tab, and a test badge on each module and ask (Passing, Still failing, Not tested, or the verdict) that opens the evidence behind it.",
          "New in v2: an 'Automated tests' tile that says how many wired screens and backend asks have a test, and splits all of them into Needs action, Passing, Still failing as expected, Fix not on test yet and No test yet. Beside it, 'Needs action now' counts the results that show a break or a status to update.",
          "New in v2: a logs icon in the header listing what the last unrecorded run on this machine found, each entry linking to its module or ask.",
        ]}
      />
      <CodeBlock title="apps/<app>/src/app/integration-status/page.tsx" code={routeExample} />

      <H2 id="testing">Testing the claims</H2>
      <P>
        The smoke layer is optional and lives in its own folder; the core package never imports Playwright. A check
        points at the data by id, and the entry&apos;s status sets what is expected. The suite never edits a status: it
        reports a disagreement, and a person changes the data in a pull request.
      </P>
      <Table
        head={["The data says", "Expected", "A surprise means"]}
        rows={v2Expectations.map((row) => [row.status, row.expected, row.surprise])}
      />
      <H3>A probe</H3>
      <P>
        A probe asserts what the ask asks for, not what happens today. While the ask is open it is expected to fail. The
        day it passes, the run says the backend fixed it without notice.
      </P>
      <CodeBlock title="smoke/asks/profile-update-500.probe.ts" code={probeExample} />
      <H3>What the page shows for each check</H3>
      <List
        items={[
          "What a pass proves, in one sentence, written by whoever wrote the check.",
          "Each step and whether it passed, and each request with its method, path and status.",
          "What was expected from the status at the time, what happened, and what to do next.",
          "What a pass does not prove: the author's declared gaps, then a critique derived from the record.",
          "The check's code, and when it last ran.",
        ]}
      />
      <Callout title="Two files, on purpose">
        Every run writes a gitignored result, so an unattended run never dirties the working tree. Only an explicit{" "}
        <Code>--record</Code> writes the evidence file that is committed with the data, which keeps the generated doc the
        same for everyone.
      </Callout>
      <Callout title="Not an end-to-end suite">
        A smoke opens one screen and asserts that live data is on it; a probe calls one endpoint. Each is one shallow
        check that proves a status, not a user journey, and a red run never blocks a merge. Journeys such as sign in,
        create and pay still belong in an end-to-end suite.
      </Callout>

      <H2 id="scripts">Scripts</H2>
      <Table
        head={["Command", "What it does"]}
        rows={v2Scripts.map((row) => [<Code key={row.command}>{row.command}</Code>, row.does])}
      />

      <H2 id="installation">Install and update</H2>
      <P>A Claude Code plugin in a public repo. Install once per machine, from a terminal (works in VS Code too):</P>
      <CodeBlock title="Install" code={installCommands} />
      <P>Then start a new session, and ask Claude in the repo:</P>
      <Table
        head={["The repo", "Ask", "What happens"]}
        rows={repoSetup.map((row) => [row.repo, <Code key={row.ask}>{row.ask}</Code>, row.does])}
      />
      <H3>Get a new release</H3>
      <P>Update the plugin, start a new session, then ask each repo to update integration status.</P>
      <CodeBlock title="Update" code={updateCommands} />
      <Table
        head={["Layer", "An update refreshes", "Never touched"]}
        rows={updateLayers.map((row) => [row.layer, row.updates, row.never])}
      />
      <Callout title="Auto-update">
        Turn it on for <Code>dev-plugins</Code> under <Code>/plugin</Code> → Marketplaces to skip the commands. Repos
        still update only when asked.
      </Callout>
      <H3>What setup does</H3>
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
          <CodeBlock title="package.json" code={scriptsExample} />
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

      <H2 id="upgrading">Upgrading from v1</H2>
      <P>
        The tool copies its code into the repo. Up to 3.x, updating the plugin changed nothing in a repo already set up;
        the v1 to v2 upgrade is a guided merge in four stages. Each is one commit and can be reverted on its own, and the last two
        are opt-in.
      </P>
      <Table head={["Stage", "Adds", "New dependency"]} rows={v2UpgradeStages.map((row) => [row.stage, row.adds, row.dependency])} />
      <List
        items={[
          "Existing data files compile untouched: every new field is optional.",
          "Links to #module-<id> and #ask-<id> keep working, and the page still opens in the list view.",
          "Stage 1 lists every status that has fallen behind before the new rules are enforced, so they are corrected in that commit.",
          "The plugin keeps working with a repo that has not been upgraded, and an upgraded repo works for a teammate without the plugin.",
        ]}
      />
      <H3>From 2.0 to 2.1</H3>
      <P>
        Only the page and the package&apos;s labels and report changed, so the data, the checks and the evidence stay as
        they are. Ask Claude to upgrade integration status: it copies the new page components, which need the shadcn{" "}
        <Code>sheet</Code> component in the shared UI package, and regenerates the doc.
      </P>

      <H3>From 3.x to 4.0</H3>
      <P>
        Ask Claude to update integration status. On the first update it moves the repo&apos;s own lines into{" "}
        <Code>src/data/apps.ts</Code> and <Code>smoke/sign-in.ts</Code>, then stamps the repo. Later updates need no move.
      </P>

      <H3>From 1.x to 4.x</H3>
      <P>
        Ask Claude <Code>update integration status</Code>. It takes the repo through three commits, each leaving lint
        and the type check green:
      </P>
      <Table head={["Step", "What happens"]} rows={v1ToLatest.map((row) => [row.step, row.does])} />
      <Callout title="A custom page">
        From 4.0 the page components are the plugin&apos;s, so a repo that built its own takes the plugin&apos;s whole in
        step 2. What it customised becomes a change to the plugin.
      </Callout>

      <H2 id="upkeep">Keeping it current</H2>
      <Table
        head={["When", "Do"]}
        rows={[
          ["A screen is wired", "Update the module's status, endpoints and note."],
          ["A backend problem is found", "Add an ask with where, what and why, and link it from the modules it blocks."],
          ["The backend says it is fixed", "Mark the ask claimed with the date."],
          ["The fix is measured on staging", "Mark it fixed, record the answer, and update the modules."],
          ["A pending check is confirmed (v2)", "Remove the pending item. If nothing else holds the module back, promote it to connected."],
          ["An ask is logged or a screen is wired (v2)", "Write its probe or smoke, run pnpm status:smoke, then record."],
          ["Any of the above", "Run pnpm status:doc and commit it separately as docs(integration-status): …"],
        ]}
      />
      <Callout title="Help for AI-assisted work">
        The plugin adds Claude Code hooks. If a session commits wiring code without a matching integration-status update,
        the assistant is sent back once to log it. In version 2 it is also sent back when wiring has no check, and it is
        told at the start of a session what the checks found.
      </Callout>

      <H2 id="limits">Limits</H2>
      <P>
        The three limits of version 1 are covered under{" "}
        <a href="#whats-new" className="text-zinc-200 underline decoration-zinc-600 underline-offset-4">
          What&apos;s new in v2
        </a>
        . These are the ones that remain.
      </P>
      <List items={v2RemainingLimits} />
    </DocsShell>
  );
}
