"use client";

import { useMemo, useState } from "react";

type PillarKey = "transform" | "secure" | "operate";
type ActionState = "Ready" | "Approved" | "Blocked";

type WorkItem = {
  title: string;
  estate: string;
  signal: string;
  recommendation: string;
  impact: string;
  confidence: number;
  severity: "Critical" | "High" | "Medium";
};

type Pillar = {
  key: PillarKey;
  label: string;
  purpose: string;
  activeAgents: number;
  risk: number;
  coverage: number;
  result: string;
  accent: string;
  work: WorkItem[];
  agents: string[];
};

type AgentAction = {
  id: string;
  pillar: PillarKey;
  action: string;
  owner: string;
  benefit: string;
  blastRadius: string;
  state: ActionState;
};

const pillars: Pillar[] = [
  {
    key: "transform",
    label: "Transform",
    purpose: "Modernize legacy applications and infrastructure.",
    activeAgents: 4,
    risk: 68,
    coverage: 74,
    result: "3 modernization waves ready",
    accent: "border-cyan-500",
    agents: [
      "Legacy Discovery Agent",
      "Code Modernization Agent",
      "Infra Transformation Agent",
      "Migration Planner Agent",
    ],
    work: [
      {
        title: "PaymentsCore monolith",
        estate: "Java 8, WebLogic, Oracle RAC",
        signal: "Tight coupling across billing, refunds, and settlement.",
        recommendation:
          "Extract settlement APIs first, containerize stateless jobs, and move batch orchestration to Kubernetes CronJobs.",
        impact: "Reduces release coupling by 42%",
        confidence: 87,
        severity: "High",
      },
      {
        title: "Claims batch platform",
        estate: "COBOL bridge, shell jobs, NFS shares",
        signal: "Nightly failures cluster around file locks and manual retries.",
        recommendation:
          "Wrap batch dependencies behind event contracts and replace shared files with managed object storage.",
        impact: "Removes 11 manual recovery steps",
        confidence: 82,
        severity: "Medium",
      },
    ],
  },
  {
    key: "secure",
    label: "Secure",
    purpose: "Continuously identify and remediate vulnerabilities.",
    activeAgents: 5,
    risk: 81,
    coverage: 91,
    result: "7 exposures prioritized",
    accent: "border-rose-500",
    agents: [
      "Vulnerability Detection Agent",
      "Patch Recommendation Agent",
      "Policy Guardrail Agent",
      "Remediation PR Agent",
    ],
    work: [
      {
        title: "Container base image drift",
        estate: "orders-api:prod-2026.05",
        signal: "Critical OpenSSL and glibc findings remain in inherited base layer.",
        recommendation:
          "Rebuild from hardened UBI image, pin patched packages, and open a remediation pull request.",
        impact: "Closes 5 critical CVEs",
        confidence: 93,
        severity: "Critical",
      },
      {
        title: "Identity policy expansion",
        estate: "Non-prod deployment role",
        signal: "Wildcard permissions added outside approved change window.",
        recommendation:
          "Revert wildcard statement, add scoped deploy permissions, and attach drift alert.",
        impact: "Restores least privilege",
        confidence: 89,
        severity: "High",
      },
    ],
  },
  {
    key: "operate",
    label: "Operate",
    purpose: "Monitor, predict, and self-heal non-prod and prod environments.",
    activeAgents: 6,
    risk: 54,
    coverage: 88,
    result: "2 incidents prevented",
    accent: "border-emerald-500",
    agents: [
      "Monitoring Agent",
      "Prediction Agent",
      "Runbook Agent",
      "Self-Healing Agent",
    ],
    work: [
      {
        title: "Checkout latency forecast",
        estate: "prod checkout service",
        signal: "p95 latency projected to breach SLO in 47 minutes.",
        recommendation:
          "Pre-scale checkout workers, drain one noisy node, and warm cache keys for top journeys.",
        impact: "Avoids predicted SLO breach",
        confidence: 91,
        severity: "High",
      },
      {
        title: "Inventory queue saturation",
        estate: "non-prod integration env",
        signal: "Consumer lag rising after failed schema replay.",
        recommendation:
          "Pause replay, roll back schema contract, and restart consumers with safe offset checkpoint.",
        impact: "Restores test environment health",
        confidence: 84,
        severity: "Medium",
      },
    ],
  },
];

const initialActions: AgentAction[] = [
  {
    id: "modernize-payments",
    pillar: "transform",
    action: "Generate migration wave plan for PaymentsCore",
    owner: "Migration Planner Agent",
    benefit: "Creates API extraction backlog and target runtime map.",
    blastRadius: "Planning only",
    state: "Ready",
  },
  {
    id: "patch-orders",
    pillar: "secure",
    action: "Open remediation PR for orders-api base image",
    owner: "Remediation PR Agent",
    benefit: "Patches critical image findings with version pinning.",
    blastRadius: "One service",
    state: "Ready",
  },
  {
    id: "scale-checkout",
    pillar: "operate",
    action: "Pre-scale checkout workers and drain noisy node",
    owner: "Self-Healing Agent",
    benefit: "Prevents projected SLO breach before customer impact.",
    blastRadius: "Prod checkout",
    state: "Ready",
  },
];

const traceByPillar: Record<PillarKey, string[]> = {
  transform: [
    "Discovery agent mapped 18 legacy dependencies across app and infra.",
    "Code agent found 6 API boundaries with low data coupling.",
    "Infra agent proposed Kubernetes, managed database, and batch orchestration targets.",
    "Planner produced 3 migration waves with rollback checkpoints.",
  ],
  secure: [
    "Detection agent correlated SBOM, image scan, and IAM drift findings.",
    "Policy agent ranked issues by exploitability and business service criticality.",
    "Patch agent selected safe package and base image upgrades.",
    "Remediation agent prepared a pull request and validation checklist.",
  ],
  operate: [
    "Monitoring agent summarized logs, metrics, traces, and recent deployments.",
    "Prediction agent forecasted SLO breach using latency and saturation trends.",
    "Runbook agent selected a proven recovery path from incident history.",
    "Self-healing agent prepared controlled actions for approval.",
  ],
};

const metrics = [
  { label: "Legacy assets analyzed", value: "18", delta: "+4 this run" },
  { label: "Critical exposures", value: "7", delta: "5 patchable" },
  { label: "Predicted incidents", value: "3", delta: "2 preventable" },
  { label: "Agent confidence", value: "88%", delta: "+6%" },
];

function severityClass(severity: WorkItem["severity"]) {
  if (severity === "Critical") {
    return "bg-rose-100 text-rose-800 ring-rose-200";
  }

  if (severity === "High") {
    return "bg-amber-100 text-amber-900 ring-amber-200";
  }

  return "bg-sky-100 text-sky-800 ring-sky-200";
}

export default function Home() {
  const [selected, setSelected] = useState<PillarKey>("transform");
  const [actions, setActions] = useState<AgentAction[]>(initialActions);
  const [runCount, setRunCount] = useState(1);
  const [isRunning, setIsRunning] = useState(false);

  const activePillar = useMemo(
    () => pillars.find((pillar) => pillar.key === selected) ?? pillars[0],
    [selected],
  );

  const approvedCount = actions.filter(
    (action) => action.state === "Approved",
  ).length;

  function runAgents() {
    setIsRunning(true);
    window.setTimeout(() => {
      setRunCount((count) => count + 1);
      setIsRunning(false);
    }, 900);
  }

  function approveAction(id: string) {
    setActions((current) =>
      current.map((action) =>
        action.id === id ? { ...action, state: "Approved" } : action,
      ),
    );
  }

  function blockAction(id: string) {
    setActions((current) =>
      current.map((action) =>
        action.id === id ? { ...action, state: "Blocked" } : action,
      ),
    );
  }

  return (
    <main className="min-h-screen bg-[#f6f7f4] text-[#151816]">
      <div className="mx-auto flex w-full max-w-[1480px] flex-col gap-5 px-4 py-4 sm:px-6 lg:px-8">
        <header className="grid gap-4 border-b border-[#d9ded4] pb-4 lg:grid-cols-[1fr_auto] lg:items-end">
          <div className="min-w-0">
            <p className="text-xs font-semibold uppercase text-[#526058]">
              AI Enterprise Control Tower
            </p>
            <h1 className="mt-2 text-3xl font-semibold text-[#101412] sm:text-4xl">
              Transform, secure, and operate with supervised AI agents
            </h1>
            <p className="mt-3 max-w-3xl text-sm leading-6 text-[#536059] sm:text-base">
              A POC dashboard where specialist agents inspect legacy estates,
              prioritize vulnerabilities, predict incidents, and prepare
              controlled remediation actions.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2 lg:justify-end">
            <div className="rounded-md border border-[#cfd6ca] bg-white px-3 py-2 text-sm shadow-sm">
              Run #{runCount} / {approvedCount} approved actions
            </div>
            <button
              className="rounded-md bg-[#13251d] px-4 py-2 text-sm font-semibold text-white shadow-sm transition hover:bg-[#203b30] disabled:cursor-wait disabled:bg-[#748078]"
              disabled={isRunning}
              onClick={runAgents}
              type="button"
            >
              {isRunning ? "Agents running" : "Run agents"}
            </button>
          </div>
        </header>

        <section className="grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
          {metrics.map((metric) => (
            <article
              className="rounded-lg border border-[#dfe4da] bg-white p-4 shadow-sm"
              key={metric.label}
            >
              <p className="text-xs font-medium uppercase text-[#68746c]">
                {metric.label}
              </p>
              <div className="mt-3 flex items-end justify-between gap-3">
                <strong className="text-3xl font-semibold">
                  {metric.value}
                </strong>
                <span className="rounded-md bg-[#eef2ea] px-2 py-1 text-xs font-medium text-[#425047]">
                  {metric.delta}
                </span>
              </div>
            </article>
          ))}
        </section>

        <section className="grid gap-5 xl:grid-cols-[280px_1fr_360px]">
          <aside className="flex flex-col gap-3">
            <div className="rounded-lg border border-[#dfe4da] bg-white p-3 shadow-sm">
              <div className="mb-3 flex items-center justify-between">
                <h2 className="text-sm font-semibold">Pillars</h2>
                <span className="text-xs text-[#68746c]">Agent scope</span>
              </div>
              <div className="grid gap-2" role="tablist">
                {pillars.map((pillar) => (
                  <button
                    aria-selected={selected === pillar.key}
                    className={`rounded-md border-l-4 ${pillar.accent} bg-[#f8faf6] px-3 py-3 text-left transition hover:bg-[#eef3ed] ${
                      selected === pillar.key
                        ? "ring-2 ring-[#203b30]"
                        : "ring-1 ring-[#e0e6dc]"
                    }`}
                    key={pillar.key}
                    onClick={() => setSelected(pillar.key)}
                    type="button"
                  >
                    <span className="block text-sm font-semibold">
                      {pillar.label}
                    </span>
                    <span className="mt-1 block text-xs leading-5 text-[#5d6961]">
                      {pillar.purpose}
                    </span>
                    <span className="mt-3 flex items-center justify-between text-xs">
                      <span>{pillar.activeAgents} agents</span>
                      <span>{pillar.result}</span>
                    </span>
                  </button>
                ))}
              </div>
            </div>

            <div className="rounded-lg border border-[#dfe4da] bg-white p-4 shadow-sm">
              <h2 className="text-sm font-semibold">Agent Runtime</h2>
              <dl className="mt-4 grid gap-3 text-sm">
                <div className="flex justify-between gap-3">
                  <dt className="text-[#68746c]">Orchestrator</dt>
                  <dd className="font-medium">Supervisor Agent</dd>
                </div>
                <div className="flex justify-between gap-3">
                  <dt className="text-[#68746c]">Tools</dt>
                  <dd className="font-medium">Scanners, logs, SBOM</dd>
                </div>
                <div className="flex justify-between gap-3">
                  <dt className="text-[#68746c]">Guardrail</dt>
                  <dd className="font-medium">Approval required</dd>
                </div>
              </dl>
            </div>
          </aside>

          <section className="flex min-w-0 flex-col gap-5">
            <div className="rounded-lg border border-[#dfe4da] bg-white shadow-sm">
              <div className="border-b border-[#e1e7dd] p-4">
                <div className="flex flex-wrap items-start justify-between gap-3">
                  <div>
                    <p className="text-xs font-semibold uppercase text-[#68746c]">
                      {activePillar.label}
                    </p>
                    <h2 className="mt-1 text-2xl font-semibold">
                      {activePillar.result}
                    </h2>
                  </div>
                  <div className="grid grid-cols-2 gap-2 text-sm">
                    <div className="rounded-md bg-[#f4f6f1] px-3 py-2">
                      <span className="block text-xs text-[#68746c]">
                        Risk
                      </span>
                      <strong>{activePillar.risk}/100</strong>
                    </div>
                    <div className="rounded-md bg-[#f4f6f1] px-3 py-2">
                      <span className="block text-xs text-[#68746c]">
                        Coverage
                      </span>
                      <strong>{activePillar.coverage}%</strong>
                    </div>
                  </div>
                </div>
              </div>

              <div className="grid gap-4 p-4 lg:grid-cols-2">
                {activePillar.work.map((item) => (
                  <article
                    className="rounded-lg border border-[#dfe4da] bg-[#fbfcf9] p-4"
                    key={item.title}
                  >
                    <div className="flex flex-wrap items-start justify-between gap-3">
                      <div className="min-w-0">
                        <h3 className="text-lg font-semibold">{item.title}</h3>
                        <p className="mt-1 text-sm text-[#68746c]">
                          {item.estate}
                        </p>
                      </div>
                      <span
                        className={`rounded-md px-2 py-1 text-xs font-semibold ring-1 ${severityClass(
                          item.severity,
                        )}`}
                      >
                        {item.severity}
                      </span>
                    </div>
                    <p className="mt-4 text-sm leading-6 text-[#38413b]">
                      {item.signal}
                    </p>
                    <div className="mt-4 rounded-md bg-white p-3 ring-1 ring-[#e0e6dc]">
                      <p className="text-xs font-semibold uppercase text-[#68746c]">
                        Agent recommendation
                      </p>
                      <p className="mt-2 text-sm leading-6">
                        {item.recommendation}
                      </p>
                    </div>
                    <div className="mt-4 flex flex-wrap items-center justify-between gap-3 text-sm">
                      <span className="font-medium text-[#284c3e]">
                        {item.impact}
                      </span>
                      <span>{item.confidence}% confidence</span>
                    </div>
                  </article>
                ))}
              </div>
            </div>

            <div className="grid gap-5 lg:grid-cols-[1fr_300px]">
              <section className="rounded-lg border border-[#dfe4da] bg-white p-4 shadow-sm">
                <div className="flex items-center justify-between gap-3">
                  <h2 className="text-sm font-semibold">Agent Trace</h2>
                  <span
                    className={`rounded-md px-2 py-1 text-xs font-semibold ${
                      isRunning
                        ? "bg-amber-100 text-amber-900"
                        : "bg-emerald-100 text-emerald-800"
                    }`}
                  >
                    {isRunning ? "Streaming" : "Complete"}
                  </span>
                </div>
                <ol className="mt-4 grid gap-3">
                  {traceByPillar[selected].map((event, index) => (
                    <li className="grid grid-cols-[28px_1fr] gap-3" key={event}>
                      <span className="flex h-7 w-7 items-center justify-center rounded-full bg-[#203b30] text-xs font-semibold text-white">
                        {index + 1}
                      </span>
                      <p className="pt-1 text-sm leading-6 text-[#465149]">
                        {event}
                      </p>
                    </li>
                  ))}
                </ol>
              </section>

              <section className="rounded-lg border border-[#dfe4da] bg-white p-4 shadow-sm">
                <h2 className="text-sm font-semibold">Active Agents</h2>
                <div className="mt-4 grid gap-2">
                  {activePillar.agents.map((agent) => (
                    <div
                      className="flex items-center justify-between gap-3 rounded-md bg-[#f5f8f1] px-3 py-2 text-sm"
                      key={agent}
                    >
                      <span>{agent}</span>
                      <span className="h-2.5 w-2.5 rounded-full bg-[#1d8a57]" />
                    </div>
                  ))}
                </div>
              </section>
            </div>
          </section>

          <aside className="rounded-lg border border-[#dfe4da] bg-white p-4 shadow-sm">
            <div className="flex items-center justify-between gap-3">
              <div>
                <h2 className="text-sm font-semibold">Approval Center</h2>
                <p className="mt-1 text-xs text-[#68746c]">
                  Supervised actions prepared by agents
                </p>
              </div>
              <span className="rounded-md bg-[#eef2ea] px-2 py-1 text-xs font-semibold">
                {actions.length}
              </span>
            </div>

            <div className="mt-4 grid gap-3">
              {actions.map((action) => {
                const pillar = pillars.find(
                  (item) => item.key === action.pillar,
                );

                return (
                  <article
                    className={`rounded-lg border border-[#dfe4da] bg-[#fbfcf9] p-3 ${
                      pillar?.accent ?? "border-l-[#dfe4da]"
                    } border-l-4`}
                    key={action.id}
                  >
                    <div className="flex items-start justify-between gap-3">
                      <h3 className="text-sm font-semibold leading-5">
                        {action.action}
                      </h3>
                      <span
                        className={`rounded-md px-2 py-1 text-xs font-semibold ${
                          action.state === "Approved"
                            ? "bg-emerald-100 text-emerald-800"
                            : action.state === "Blocked"
                              ? "bg-zinc-200 text-zinc-700"
                              : "bg-amber-100 text-amber-900"
                        }`}
                      >
                        {action.state}
                      </span>
                    </div>
                    <p className="mt-3 text-xs font-medium text-[#68746c]">
                      {action.owner}
                    </p>
                    <p className="mt-2 text-sm leading-6">{action.benefit}</p>
                    <p className="mt-2 text-xs text-[#68746c]">
                      Blast radius: {action.blastRadius}
                    </p>
                    <div className="mt-3 grid grid-cols-2 gap-2">
                      <button
                        className="rounded-md bg-[#203b30] px-3 py-2 text-xs font-semibold text-white transition hover:bg-[#284c3e] disabled:bg-[#9aa59d]"
                        disabled={action.state !== "Ready"}
                        onClick={() => approveAction(action.id)}
                        type="button"
                      >
                        Approve
                      </button>
                      <button
                        className="rounded-md border border-[#cfd6ca] bg-white px-3 py-2 text-xs font-semibold transition hover:bg-[#eef2ea] disabled:text-[#9aa59d]"
                        disabled={action.state !== "Ready"}
                        onClick={() => blockAction(action.id)}
                        type="button"
                      >
                        Hold
                      </button>
                    </div>
                  </article>
                );
              })}
            </div>
          </aside>
        </section>
      </div>
    </main>
  );
}
