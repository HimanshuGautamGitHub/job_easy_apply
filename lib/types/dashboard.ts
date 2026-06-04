// Dashboard types based on Prisma schema

export interface AgentConfig {
  maxJobsPerDay?: number;
  portalsToSearch?: string[];
  applyThreshold?: number;
  retryOnFailure?: boolean;
  maxRetries?: number;
  followUpDelay?: number;
  scoringWeights?: Record<string, number>;
  [key: string]: unknown;
}

export interface AgentStatus {
  type:
    | "scout"
    | "enricher"
    | "applier"
    | "summarizer"
    | "skip-guardian"
    | "credential-vault";
  name: string;
  status: "running" | "paused" | "idle" | "error";
  description: string;
  lastActivity: string;
  metrics: {
    primary: number;
    secondary: number;
    label: string;
  };
  config?: AgentConfig;
  errorTrace?: string;
}

export interface Job {
  id: string;
  portal: string;
  title: string;
  company: string;
  location: string;
  salary?: string;
  matchScore: number;
  url: string;
  discoveredAt: string;
}

export interface DashboardMetrics {
  jobsScoutedToday: number;
  applied: number;
  awaitingInput: number;
  skipped: number;
  avgMatchScore: number;
}

export interface ActivityEvent {
  id: string;
  time: string;
  agent: string;
  agentName: string;
  type: "success" | "warning" | "info" | "error";
  message: string;
  link?: string;
}

export interface JobFilters {
  location?: string;
  minSalary?: number;
  maxSalary?: number;
  workMode?: string;
  minMatchScore?: number;
  company?: string;
}
