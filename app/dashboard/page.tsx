"use client";

import Link from "next/link";
import { useState } from "react";
import { useDashboardData } from "@/lib/hooks/useDashboardData";
import { AgentStatus, AgentConfig } from "@/lib/types/dashboard";
import { KPICard } from "@/components/dashboard/KPICard";
import { AgentCard } from "@/components/dashboard/AgentCard";
import { JobCard } from "@/components/dashboard/JobCard";
import { ActivityFeed } from "@/components/dashboard/ActivityFeed";
import { JobFilters } from "@/lib/types/dashboard";
import { AgentDetailDrawer } from "@/components/dashboard/AgentDetailDrawer";

export default function Dashboard() {
  const { agents, metrics, jobs, activity, loading } = useDashboardData();
  const [filters, setFilters] = useState<JobFilters>({});
  const [showJobFeed, setShowJobFeed] = useState(false);
  const [selectedAgent, setSelectedAgent] = useState<AgentStatus | null>(null);
  const [drawerOpen, setDrawerOpen] = useState(false);

  const handleApplyJob = (jobId: string) => {
    console.log("Applying to job:", jobId);
  };

  const openAgentDrawer = (agent: AgentStatus) => {
    setSelectedAgent(agent);
    setDrawerOpen(true);
  };

  const closeDrawer = () => {
    setDrawerOpen(false);
  };

  const handlePause = (type: string) => {
    console.log("Pause agent:", type);
  };

  const handleResume = (type: string) => {
    console.log("Resume agent:", type);
  };

  const handleRestart = (type: string) => {
    console.log("Restart agent:", type);
  };

  const handleConfigChange = (_type: string, _patch: Partial<AgentConfig>) => {
    console.log("Config changed:", _type, _patch);
  };

  if (loading) {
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
          <div
            style={{
              display: "flex",
              justifyContent: "center",
              alignItems: "center",
              minHeight: "400px",
            }}
          >
            <div style={{ textAlign: "center", color: "var(--muted)" }}>
              Loading dashboard...
            </div>
          </div>
        </main>
      </div>
    );
  }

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
        {metrics && (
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
              value={metrics.jobsScoutedToday}
            />
            <KPICard label="Applied" value={metrics.applied} />
            <KPICard
              label="Awaiting Input"
              value={metrics.awaitingInput}
              variant="warn"
            />
            <KPICard label="Skipped" value={metrics.skipped} />
            <KPICard
              label="Avg Match Score"
              value={`${metrics.avgMatchScore}%`}
              variant="success"
            />
          </div>
        )}

        {/* Live Agents */}
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            marginBottom: "16px",
          }}
        >
          <h2 style={{ fontSize: "20px", fontWeight: "600" }}>Live Agents</h2>
        </div>
        <div
          className="agent-grid"
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(3, 1fr)",
            gap: "16px",
            marginBottom: "32px",
          }}
        >
          {agents.map((agent) => (
            <AgentCard
              key={agent.type}
              agent={agent}
              onClick={() => openAgentDrawer(agent)}
            />
          ))}
        </div>

        {/* Job Feed Section */}
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            marginBottom: "16px",
          }}
        >
          <h2 style={{ fontSize: "20px", fontWeight: "600" }}>Top Matches</h2>
          <button
            className="btn-secondary"
            onClick={() => setShowJobFeed(!showJobFeed)}
          >
            {showJobFeed ? "Hide" : "Show All Jobs"}
          </button>
        </div>

        {showJobFeed && (
          <div style={{ marginBottom: "32px" }}>
            {/* Filter Controls */}
            <div
              style={{
                display: "flex",
                gap: "12px",
                padding: "16px",
                background: "var(--surface)",
                border: "1px solid var(--border)",
                borderRadius: "12px",
                marginBottom: "16px",
              }}
            >
              <input
                type="text"
                placeholder="Location..."
                className="input"
                style={{
                  flex: 1,
                  padding: "8px 12px",
                  borderRadius: "8px",
                  border: "1px solid var(--border)",
                  background: "var(--bg)",
                }}
                onChange={(e) =>
                  setFilters({ ...filters, location: e.target.value })
                }
              />
              <select
                className="input"
                style={{
                  padding: "8px 12px",
                  borderRadius: "8px",
                  border: "1px solid var(--border)",
                  background: "var(--bg)",
                }}
                onChange={(e) =>
                  setFilters({ ...filters, workMode: e.target.value })
                }
              >
                <option value="">All Work Modes</option>
                <option value="remote">Remote</option>
                <option value="hybrid">Hybrid</option>
                <option value="onsite">Onsite</option>
              </select>
              <input
                type="number"
                placeholder="Min Match Score"
                className="input"
                style={{
                  width: "150px",
                  padding: "8px 12px",
                  borderRadius: "8px",
                  border: "1px solid var(--border)",
                  background: "var(--bg)",
                }}
                onChange={(e) =>
                  setFilters({
                    ...filters,
                    minMatchScore: parseInt(e.target.value, 10) || undefined,
                  })
                }
              />
            </div>

            {/* Job Cards */}
            <div
              style={{ display: "flex", flexDirection: "column", gap: "12px" }}
            >
              {jobs
                .filter((job) => {
                  if (
                    filters.location &&
                    !job.location
                      .toLowerCase()
                      .includes(filters.location.toLowerCase())
                  ) {
                    return false;
                  }
                  if (
                    filters.minMatchScore &&
                    job.matchScore < filters.minMatchScore
                  ) {
                    return false;
                  }
                  return true;
                })
                .map((job) => (
                  <JobCard key={job.id} job={job} onApply={handleApplyJob} />
                ))}
            </div>
          </div>
        )}

        {/* Activity Feed */}
        <h2
          style={{ fontSize: "20px", fontWeight: "600", marginBottom: "16px" }}
        >
          Activity Feed
        </h2>
        <ActivityFeed events={activity} />
      </main>

      <AgentDetailDrawer
        agent={selectedAgent}
        open={drawerOpen}
        onClose={closeDrawer}
        onPause={handlePause}
        onResume={handleResume}
        onRestart={handleRestart}
        onConfigChange={handleConfigChange}
      />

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
        .agent-card:hover {
          transform: translateY(-2px);
          box-shadow: 0 4px 12px rgba(0, 0, 0, 0.05);
        }
        .job-card:hover {
          transform: translateY(-2px);
          box-shadow: 0 4px 12px rgba(0, 0, 0, 0.05);
        }
      `}</style>
    </div>
  );
}
