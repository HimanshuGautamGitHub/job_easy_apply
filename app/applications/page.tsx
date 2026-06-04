"use client";

import { useState, useMemo } from "react";
import ApplicationTable from "@/components/applications/ApplicationTable";
import ApplicationDetailPanel from "@/components/applications/ApplicationDetailPanel";

interface MatchBreakdown {
  experience: number;
  skills: number;
  education: number;
  location: number;
}

interface JobSummary {
  id: string;
  title: string;
  company: string;
  location: string;
}

interface QALogEntry {
  question: string;
  answer: string;
}

interface TimelineEntry {
  label: string;
  date: string;
}

export interface Application {
  id: string;
  status: string;
  matchScore: number;
  appliedOn: string;
  portal: string;
  job: JobSummary;
  matchBreakdown: MatchBreakdown;
  resumeUrl: string;
  coverLetter: string;
  qaLog: QALogEntry[];
  timeline: TimelineEntry[];
  notes: string;
}

const MOCK_APPLICATIONS: Application[] = [
  {
    id: "1",
    status: "shortlisted",
    matchScore: 92,
    appliedOn: "2024-01-15",
    portal: "LinkedIn",
    job: {
      id: "j1",
      title: "Senior Full Stack Engineer",
      company: "TechCorp Inc.",
      location: "San Francisco, CA",
    },
    matchBreakdown: { experience: 90, skills: 95, education: 85, location: 98 },
    resumeUrl: "/resume/v3.pdf",
    coverLetter:
      "Dear Hiring Manager,\n\nI am excited to apply for the Senior Full Stack Engineer position. With 6+ years of experience building scalable web applications...",
    qaLog: [
      {
        question: "How many years of React experience?",
        answer: "6 years, including 3 years leading team migrations.",
      },
      {
        question: "Are you authorized to work in the US?",
        answer: "Yes, I am a US citizen.",
      },
    ],
    timeline: [
      { label: "Scouted", date: "2024-01-14" },
      { label: "Enriched", date: "2024-01-14" },
      { label: "Applied", date: "2024-01-15" },
      { label: "Shortlisted", date: "2024-01-18" },
    ],
    notes: "Strong match. Referral from Priya N.",
  },
  {
    id: "2",
    status: "applied",
    matchScore: 78,
    appliedOn: "2024-01-20",
    portal: "Naukri",
    job: {
      id: "j2",
      title: "Backend Engineer",
      company: "DataFlow Systems",
      location: "Bangalore, India",
    },
    matchBreakdown: { experience: 80, skills: 72, education: 88, location: 75 },
    resumeUrl: "/resume/v3.pdf",
    coverLetter:
      "Dear Hiring Team,\n\nI am writing to express my interest in the Backend Engineer position...",
    qaLog: [
      {
        question: "Notice period?",
        answer: "30 days.",
      },
    ],
    timeline: [
      { label: "Scouted", date: "2024-01-19" },
      { label: "Enriched", date: "2024-01-19" },
      { label: "Applied", date: "2024-01-20" },
    ],
    notes: "",
  },
  {
    id: "3",
    status: "under_review",
    matchScore: 85,
    appliedOn: "2024-01-10",
    portal: "LinkedIn",
    job: {
      id: "j3",
      title: "Full Stack Developer",
      company: "CloudBase Ltd.",
      location: "Remote",
    },
    matchBreakdown: { experience: 85, skills: 80, education: 90, location: 85 },
    resumeUrl: "/resume/v2.pdf",
    coverLetter: "",
    qaLog: [],
    timeline: [
      { label: "Scouted", date: "2024-01-09" },
      { label: "Enriched", date: "2024-01-09" },
      { label: "Applied", date: "2024-01-10" },
      { label: "Under Review", date: "2024-01-22" },
    ],
    notes: "Recruiter call scheduled for next week.",
  },
  {
    id: "4",
    status: "rejected",
    matchScore: 55,
    appliedOn: "2024-01-05",
    portal: "Indeed",
    job: {
      id: "j4",
      title: "Junior Developer",
      company: "StartupXYZ",
      location: "Mumbai, India",
    },
    matchBreakdown: { experience: 50, skills: 55, education: 60, location: 55 },
    resumeUrl: "/resume/v1.pdf",
    coverLetter: "",
    qaLog: [],
    timeline: [
      { label: "Scouted", date: "2024-01-04" },
      { label: "Enriched", date: "2024-01-04" },
      { label: "Applied", date: "2024-01-05" },
      { label: "Rejected", date: "2024-01-12" },
    ],
    notes: "Rejected — skills mismatch.",
  },
  {
    id: "5",
    status: "shortlisted",
    matchScore: 88,
    appliedOn: "2024-01-25",
    portal: "Naukri",
    job: {
      id: "j5",
      title: "Staff Software Engineer",
      company: "EnterpriseCo",
      location: "Hyderabad, India",
    },
    matchBreakdown: { experience: 88, skills: 90, education: 85, location: 88 },
    resumeUrl: "/resume/v3.pdf",
    coverLetter:
      "Dear Hiring Manager,\n\nWith 6+ years of experience, I am confident I can contribute effectively...",
    qaLog: [
      {
        question: "Current CTC?",
        answer: "₹28 LPA.",
      },
      {
        question: "Expected CTC?",
        answer: "₹38-42 LPA.",
      },
    ],
    timeline: [
      { label: "Scouted", date: "2024-01-24" },
      { label: "Enriched", date: "2024-01-24" },
      { label: "Applied", date: "2024-01-25" },
      { label: "Shortlisted", date: "2024-01-29" },
    ],
    notes: "HR round completed. Technical round pending.",
  },
  {
    id: "6",
    status: "awaiting_response",
    matchScore: 71,
    appliedOn: "2024-01-30",
    portal: "LinkedIn",
    job: {
      id: "j6",
      title: "React Developer",
      company: "FrontendFirst",
      location: "Pune, India",
    },
    matchBreakdown: { experience: 70, skills: 75, education: 72, location: 68 },
    resumeUrl: "/resume/v3.pdf",
    coverLetter: "",
    qaLog: [],
    timeline: [
      { label: "Scouted", date: "2024-01-29" },
      { label: "Enriched", date: "2024-01-29" },
      { label: "Applied", date: "2024-01-30" },
    ],
    notes: "",
  },
  {
    id: "7",
    status: "rejected",
    matchScore: 40,
    appliedOn: "2024-01-02",
    portal: "Indeed",
    job: {
      id: "j7",
      title: "DevOps Engineer",
      company: "InfraScale",
      location: "Bangalore, India",
    },
    matchBreakdown: { experience: 40, skills: 42, education: 38, location: 40 },
    resumeUrl: "/resume/v2.pdf",
    coverLetter: "",
    qaLog: [],
    timeline: [
      { label: "Scouted", date: "2024-01-01" },
      { label: "Enriched", date: "2024-01-01" },
      { label: "Applied", date: "2024-01-02" },
      { label: "Rejected", date: "2024-01-08" },
    ],
    notes: "Role required Kubernetes expertise not in profile.",
  },
  {
    id: "8",
    status: "applied",
    matchScore: 83,
    appliedOn: "2024-02-01",
    portal: "LinkedIn",
    job: {
      id: "j8",
      title: "Platform Engineer",
      company: "ScaleUp Tech",
      location: "Remote",
    },
    matchBreakdown: { experience: 82, skills: 85, education: 80, location: 84 },
    resumeUrl: "/resume/v3.pdf",
    coverLetter:
      "Dear Hiring Team,\n\nI am applying for the Platform Engineer role. My background in distributed systems...",
    qaLog: [
      {
        question: "Experience with AWS/GCP?",
        answer: "5 years on AWS, 2 years on GCP.",
      },
    ],
    timeline: [
      { label: "Scouted", date: "2024-01-31" },
      { label: "Enriched", date: "2024-01-31" },
      { label: "Applied", date: "2024-02-01" },
    ],
    notes: "Awaiting screening call.",
  },
];

const PORTALS = ["LinkedIn", "Naukri", "Indeed"];
const DATE_BANDS = ["Last 7 days", "Last 30 days", "Last 90 days", "All"];
const SCORE_BANDS = ["80-100", "60-79", "40-59", "0-39"];

export default function ApplicationsPage() {
  const [selectedApp, setSelectedApp] = useState<Application | null>(null);
  const [filters, setFilters] = useState({
    portal: "",
    dateBand: "",
    scoreBand: "",
    status: "",
    company: "",
    search: "",
  });

  const allApplications: Application[] = MOCK_APPLICATIONS;

  const kpis = useMemo(() => {
    const total = allApplications.length;
    const shortlisted = allApplications.filter(
      (a) => a.status === "shortlisted",
    ).length;
    const underReview = allApplications.filter(
      (a) => a.status === "under_review",
    ).length;
    const rejected = allApplications.filter(
      (a) => a.status === "rejected",
    ).length;
    const awaiting = allApplications.filter(
      (a) => a.status === "awaiting_response",
    ).length;
    return { total, shortlisted, underReview, rejected, awaiting };
  }, []);

  const filtered = useMemo(() => {
    return allApplications.filter((app) => {
      if (filters.portal && app.portal !== filters.portal) return false;
      if (filters.status && app.status !== filters.status) return false;
      if (filters.company) {
        const q = filters.company.toLowerCase();
        if (
          !app.job.company.toLowerCase().includes(q) &&
          !app.job.title.toLowerCase().includes(q)
        )
          return false;
      }
      if (filters.search) {
        const q = filters.search.toLowerCase();
        if (
          !app.job.company.toLowerCase().includes(q) &&
          !app.job.title.toLowerCase().includes(q) &&
          !app.portal.toLowerCase().includes(q)
        )
          return false;
      }
      if (filters.scoreBand) {
        const [min, max] = filters.scoreBand.split("-").map(Number);
        if (app.matchScore < min || app.matchScore > max) return false;
      }
      if (filters.dateBand && filters.dateBand !== "All") {
        const days =
          filters.dateBand === "Last 7 days"
            ? 7
            : filters.dateBand === "Last 30 days"
              ? 30
              : 90;
        const applied = new Date(app.appliedOn);
        const cutoff = new Date();
        cutoff.setDate(cutoff.getDate() - days);
        if (applied < cutoff) return false;
      }
      return true;
    });
  }, [filters]);

  const updateFilter = (key: string, value: string) => {
    setFilters((prev) => ({ ...prev, [key]: value }));
  };

  const resetFilters = () => {
    setFilters({
      portal: "",
      dateBand: "",
      scoreBand: "",
      status: "",
      company: "",
      search: "",
    });
  };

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
          <a href="/dashboard" className="nav-item">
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
          </a>
          <a href="/applications" className="nav-item active">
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
          </a>
          <a href="/qa-inbox" className="nav-item">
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
          </a>
          <a href="/profile" className="nav-item">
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
          </a>
        </nav>
      </aside>

      <main className="main-content">
        <header style={{ marginBottom: "24px" }}>
          <h1 style={{ fontSize: "28px", fontWeight: "700" }}>
            Applications Tracker
          </h1>
          <p
            className="color-muted"
            style={{ color: "var(--muted)", marginTop: "4px" }}
          >
            Track and manage all your AI-automated job applications
          </p>
        </header>

        {/* Summary KPI Strip */}
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(5, 1fr)",
            gap: "16px",
            marginBottom: "24px",
          }}
          className="kpi-strip"
        >
          {[
            {
              label: "Total Applied",
              value: kpis.total,
              color: "var(--foreground)",
            },
            {
              label: "Shortlisted",
              value: kpis.shortlisted,
              color: "var(--success)",
            },
            {
              label: "Under Review",
              value: kpis.underReview,
              color: "#b45309",
            },
            { label: "Rejected", value: kpis.rejected, color: "var(--danger)" },
            {
              label: "Awaiting Response",
              value: kpis.awaiting,
              color: "var(--muted)",
            },
          ].map((kpi) => (
            <div
              key={kpi.label}
              style={{
                background: "var(--surface)",
                border: "1px solid var(--border)",
                borderRadius: "12px",
                padding: "16px 20px",
              }}
            >
              <div
                style={{
                  color: "var(--muted)",
                  fontSize: "13px",
                  fontWeight: "500",
                }}
              >
                {kpi.label}
              </div>
              <div
                style={{
                  fontSize: "28px",
                  fontWeight: "700",
                  fontFamily: "var(--font-display, inherit)",
                  marginTop: "4px",
                  color: kpi.color,
                }}
              >
                {kpi.value}
              </div>
            </div>
          ))}
        </div>

        {/* Filter Bar */}
        <div
          style={{
            background: "var(--surface)",
            border: "1px solid var(--border)",
            borderRadius: "12px",
            padding: "16px 20px",
            marginBottom: "20px",
            display: "flex",
            gap: "12px",
            alignItems: "center",
            flexWrap: "wrap",
          }}
        >
          <input
            type="text"
            placeholder="Search company or role..."
            value={filters.search}
            onChange={(e) => updateFilter("search", e.target.value)}
            className="input"
            style={{
              flex: "1 1 180px",
              padding: "8px 12px",
              borderRadius: "8px",
              border: "1px solid var(--border)",
              background: "var(--bg)",
              color: "var(--foreground)",
              fontSize: "14px",
            }}
          />
          <select
            value={filters.portal}
            onChange={(e) => updateFilter("portal", e.target.value)}
            className="input"
            style={{
              padding: "8px 12px",
              borderRadius: "8px",
              border: "1px solid var(--border)",
              background: "var(--bg)",
              color: "var(--foreground)",
              fontSize: "14px",
              minWidth: "130px",
            }}
          >
            <option value="">All Portals</option>
            {PORTALS.map((p) => (
              <option key={p} value={p}>
                {p}
              </option>
            ))}
          </select>
          <select
            value={filters.dateBand}
            onChange={(e) => updateFilter("dateBand", e.target.value)}
            className="input"
            style={{
              padding: "8px 12px",
              borderRadius: "8px",
              border: "1px solid var(--border)",
              background: "var(--bg)",
              color: "var(--foreground)",
              fontSize: "14px",
              minWidth: "140px",
            }}
          >
            <option value="">All Dates</option>
            {DATE_BANDS.map((d) => (
              <option key={d} value={d}>
                {d}
              </option>
            ))}
          </select>
          <select
            value={filters.scoreBand}
            onChange={(e) => updateFilter("scoreBand", e.target.value)}
            className="input"
            style={{
              padding: "8px 12px",
              borderRadius: "8px",
              border: "1px solid var(--border)",
              background: "var(--bg)",
              color: "var(--foreground)",
              fontSize: "14px",
              minWidth: "130px",
            }}
          >
            <option value="">All Scores</option>
            {SCORE_BANDS.map((s) => (
              <option key={s} value={s}>
                {s}%
              </option>
            ))}
          </select>
          <select
            value={filters.status}
            onChange={(e) => updateFilter("status", e.target.value)}
            className="input"
            style={{
              padding: "8px 12px",
              borderRadius: "8px",
              border: "1px solid var(--border)",
              background: "var(--bg)",
              color: "var(--foreground)",
              fontSize: "14px",
              minWidth: "130px",
            }}
          >
            <option value="">All Statuses</option>
            <option value="applied">Applied</option>
            <option value="shortlisted">Shortlisted</option>
            <option value="under_review">Under Review</option>
            <option value="awaiting_response">Awaiting Response</option>
            <option value="rejected">Rejected</option>
          </select>
          <button
            onClick={resetFilters}
            style={{
              padding: "8px 14px",
              borderRadius: "8px",
              border: "1px solid var(--border)",
              background: "transparent",
              color: "var(--muted)",
              cursor: "pointer",
              fontSize: "13px",
              whiteSpace: "nowrap",
            }}
          >
            Reset
          </button>
        </div>

        {/* Table */}
        <ApplicationTable
          applications={filtered}
          onRowClick={setSelectedApp}
          count={filtered.length}
          total={allApplications.length}
        />

        {/* Detail Panel */}
        {selectedApp && (
          <ApplicationDetailPanel
            application={selectedApp}
            onClose={() => setSelectedApp(null)}
          />
        )}

        <style jsx>{`
          @media (max-width: 1023px) {
            .kpi-strip {
              grid-template-columns: repeat(3, 1fr) !important;
            }
          }
          @media (max-width: 639px) {
            .kpi-strip {
              grid-template-columns: repeat(2, 1fr) !important;
            }
          }
        `}</style>
      </main>
    </div>
  );
}
