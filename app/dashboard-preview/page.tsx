"use client";

import Link from "next/link";
import { AgentStatus, DashboardMetrics, ActivityEvent } from "@/lib/types/dashboard";
import { KPICard } from "@/components/dashboard/KPICard";
import { AgentCard } from "@/components/dashboard/AgentCard";
import { ActivityFeed } from "@/components/dashboard/ActivityFeed";

const DEMO_AGENTS: AgentStatus[] = [
  {
    type: "scout",
    name: "Job Scout",
    status: "running",
    description: "Scraping LinkedIn, Naukri, Indeed...",
    lastActivity: "Found 3 matches on Naukri",
    metrics: {
      primary: 142,
      secondary: 84,
      label: "Jobs found / Avg match",
    },
  },
  {
    type: "enricher",
    name: "Resume Enricher",
    status: "running",
    description: "Tailoring resumes & cover letters",
    lastActivity: "Generated cover letter for Stripe",
    metrics: {
      primary: 18,
      secondary: 4.2,
      label: "Resumes / Avg rating",
    },
  },
  {
    type: "applier",
    name: "Job Applier",
    status: "paused",
    description: "Submitting forms automatically",
    lastActivity: "Waiting on 3 questions",
    metrics: {
      primary: 18,
      secondary: 94,
      label: "Applications / Success rate",
    },
  },
  {
    type: "summarizer",
    name: "Summarizer",
    status: "idle",
    description: "Scoring and reporting applications",
    lastActivity: "Next run: 18:00 IST",
    metrics: {
      primary: 18,
      secondary: 18,
      label: "Summaries / Today",
    },
  },
  {
    type: "skip-guardian",
    name: "Skip-List Guardian",
    status: "running",
    description: "Enforcing company exclusion rules",
    lastActivity: 'Blocked "TCS BaNCS"',
    metrics: {
      primary: 24,
      secondary: 8,
      label: "Jobs skipped / Rules",
    },
  },
  {
    type: "credential-vault",
    name: "Credential Vault",
    status: "running",
    description: "Managing platform logins",
    lastActivity: "All sessions healthy",
    metrics: {
      primary: 5,
      secondary: 5,
      label: "Portals / Active",
    },
  },
];

const DEMO_METRICS: DashboardMetrics = {
  jobsScoutedToday: 142,
  applied: 18,
  awaitingInput: 3,
  skipped: 24,
  avgMatchScore: 84,
};

const DEMO_ACTIVITY: ActivityEvent[] = [
  {
    id: "1",
    time: "14:02",
    agent: "applier",
    agentName: "Agent 3",
    type: "warning",
    message: "Paused on Atlassian application. Unknown question encountered.",
    link: "/applications",
  },
  {
    id: "2",
    time: "13:58",
    agent: "applier",
    agentName: "Agent 3",
    type: "success",
    message:
      "Successfully submitted application to Vercel (Senior Frontend Engineer).",
  },
  {
    id: "3",
    time: "13:55",
    agent: "enricher",
    agentName: "Agent 2",
    type: "info",
    message:
      "Enriched resume for Vercel. Match score increased from 72% → 91%.",
  },
  {
    id: "4",
    time: "13:42",
    agent: "skip-guardian",
    agentName: "Agent 5",
    type: "info",
    message: "Skipped application for Infosys (Matched skip-list rule).",
  },
];

export default function DashboardPreview() {
  return (
    <div className="app-layout">
      <aside className="sidebar">
        <div className="logo-area">
          <svg
            width="24"
            height="24"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            style={{ color: "var(--accent)" }}
          >
            <path d="M12 2v20M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6" />
          </svg>
          <span className="logo-text">AutoApply</span>
        </div>

        <nav className="flex-col gap-2">
          <Link href="/dashboard" className="nav-item active">
            <svg
              width="20"
              height="20"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <rect x="3" y="3" width="7" height="9" />
              <rect x="14" y="3" width="7" height="5" />
              <rect x="14" y="12" width="7" height="9" />
              <rect x="3" y="16" width="7" height="5" />
            </svg>
            <span className="label">Dashboard</span>
          </Link>
          <Link href="/applications" className="nav-item">
            <svg
              width="20"
              height="20"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14" />
              <polyline points="22 4 12 14.01 9 11.01" />
            </svg>
            <span className="label">Applications</span>
          </Link>
          <Link href="/qa-inbox" className="nav-item">
            <svg
              width="20"
              height="20"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" />
            </svg>
            <span className="label">Q&amp;A Inbox</span>
          </Link>
          <Link href="/profile" className="nav-item">
            <svg
              width="20"
              height="20"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="M20 21v-2a4 4 0 0 0-4-4H8a2 2 0 0 0-4 4v2" />
              <circle cx="12" cy="7" r="4" />
            </svg>
            <span className="label">Profile &amp; Settings</span>
          </Link>
        </nav>
      </aside>

      <main className="main-content">
        <header className="flex justify-between items-center mb-8">
          <div>
            <h1 style={{ fontSize: "28px", fontWeight: "700" }}>
              Agent Control Center
            </h1>
            <p className="color-muted mt-4" style={{ color: "var(--muted)" }}>
              Session active. All systems nominal.
            </p>
          </div>
          <div className="flex gap-4">
            <button className="btn-secondary">Pause All</button>
          </div>
        </header>

        {/* KPI Grid */}
        <div
          className="kpi-grid"
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(5, 1fr)",
            gap: "16px",
            marginBottom: "32px",
          }}
        >
          <KPICard
            label="Jobs Scouted Today"
            value={DEMO_METRICS.jobsScoutedToday}
          />
          <KPICard label="Applied" value={DEMO_METRICS.applied} />
          <KPICard
            label="Awaiting Input"
            value={DEMO_METRICS.awaitingInput}
            variant="warn"
          />
          <KPICard label="Skipped" value={DEMO_METRICS.skipped} />
          <KPICard
            label="Avg Match Score"
            value={`${DEMO_METRICS.avgMatchScore}%`}
            variant="success"
          />
        </div>

        {/* Live Agents */}
        <h2 style={{ fontSize: "20px", fontWeight: "600", marginBottom: "16px" }}>
          Live Agents
        </h2>
        <div
          className="agent-grid"
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(3, 1fr)",
            gap: "16px",
            marginBottom: "32px",
          }}
        >
          {DEMO_AGENTS.map((agent) => (
            <AgentCard
              key={agent.type}
              agent={agent}
              onClick={() => {}}
            />
          ))}
        </div>

        {/* Activity Feed */}
        <h2
          style={{ fontSize: "20px", fontWeight: "600", marginBottom: "16px" }}
        >
          Activity Feed
        </h2>
        <ActivityFeed events={DEMO_ACTIVITY} />
      </main>

      <style jsx>{`
        @media (max-width: 1023px) {
          .kpi-grid {
            grid-template-columns: repeat(3, 1fr) !important;
          }
          .agent-grid {
            grid-template-columns: repeat(2, 1fr) !important;
          }
        }
        @media (max-width: 639px) {
          .kpi-grid {
            grid-template-columns: repeat(2, 1fr) !important;
          }
          .agent-grid {
            grid-template-columns: 1fr !important;
          }
        }
      `}</style>
    </div>
  );
}
