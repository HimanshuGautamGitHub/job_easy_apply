import { useState, useEffect } from "react";
import {
  AgentStatus,
  DashboardMetrics,
  Job,
  ActivityEvent,
} from "@/lib/types/dashboard";

// Mock data generator for initial implementation
// TODO: Replace with real GraphQL queries + Socket.io updates

function generateMockAgents(): AgentStatus[] {
  return [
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
}

function generateMockMetrics(): DashboardMetrics {
  return {
    jobsScoutedToday: 142,
    applied: 18,
    awaitingInput: 3,
    skipped: 24,
    avgMatchScore: 84,
  };
}

function generateMockJobs(): Job[] {
  return [
    {
      id: "1",
      portal: "linkedin",
      title: "Senior Frontend Engineer",
      company: "Vercel",
      location: "Remote",
      salary: "$140k - $180k",
      matchScore: 94,
      url: "https://linkedin.com/jobs/1",
      discoveredAt: new Date().toISOString(),
    },
    {
      id: "2",
      portal: "naukri",
      title: "Full Stack Developer",
      company: "Stripe",
      location: "Bangalore",
      salary: "₹25L - ₹35L",
      matchScore: 91,
      url: "https://naukri.com/jobs/2",
      discoveredAt: new Date().toISOString(),
    },
    {
      id: "3",
      portal: "indeed",
      title: "React Developer",
      company: "Atlassian",
      location: "Hybrid - Mumbai",
      salary: "₹18L - ₹28L",
      matchScore: 87,
      url: "https://indeed.com/jobs/3",
      discoveredAt: new Date().toISOString(),
    },
    {
      id: "4",
      portal: "linkedin",
      title: "Frontend Architect",
      company: "Shopify",
      location: "Remote",
      salary: "$160k - $200k",
      matchScore: 89,
      url: "https://linkedin.com/jobs/4",
      discoveredAt: new Date().toISOString(),
    },
    {
      id: "5",
      portal: "naukri",
      title: "UI/UX Engineer",
      company: "Freshworks",
      location: "Chennai",
      salary: "₹22L - ₹32L",
      matchScore: 83,
      url: "https://naukri.com/jobs/5",
      discoveredAt: new Date().toISOString(),
    },
  ];
}

function generateMockActivity(): ActivityEvent[] {
  return [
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
}

export function useDashboardData() {
  const [agents, setAgents] = useState<AgentStatus[]>([]);
  const [metrics, setMetrics] = useState<DashboardMetrics | null>(null);
  const [jobs, setJobs] = useState<Job[]>([]);
  const [activity, setActivity] = useState<ActivityEvent[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let cancelled = false;

    async function load() {
      try {
        setAgents(generateMockAgents());
        setMetrics(generateMockMetrics());
        setJobs(generateMockJobs());
        setActivity(generateMockActivity());
      } finally {
        if (!cancelled) {
          setLoading(false);
        }
      }
    }

    load();

    const interval = setInterval(() => {
      if (!cancelled) {
        load();
      }
    }, 10000);

    return () => {
      cancelled = true;
      clearInterval(interval);
    };
  }, []);

  return {
    agents,
    metrics,
    jobs,
    activity,
    loading,
    refresh: () => Promise.resolve(),
  };
}
