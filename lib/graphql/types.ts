// GraphQL Response Types

export interface LoginResponse {
  login: {
    accessToken: string;
    userId: string;
    email: string;
    name: string;
  };
}

export interface SignupResponse {
  signup: {
    accessToken: string;
    userId: string;
    email: string;
    name: string;
  };
}

export interface ParseResumeResponse {
  parseResume: string; // JSON string
}

export interface CreateProfileResponse {
  createProfile: {
    id: string;
    userId: string;
  };
}

export interface CreatePreferencesResponse {
  createPreferences: {
    id: string;
    userId: string;
  };
}

export interface ParsedResume {
  name: string;
  email: string;
  phone?: string;
  skills: string[];
  experience: number;
  education: Array<{
    degree: string;
    institution: string;
    year: number;
  }>;
  summary: string;
  resumeText: string;
}

export interface JobDetails {
  id: string;
  title: string;
  company: string;
  location: string;
  portal: string;
  url: string;
  salary?: string;
  matchScore: number;
}

export interface Application {
  id: string;
  status: string;
  matchScore: number;
  createdAt: string;
  submittedAt?: string;
  summary?: string;
  interruptCount: number;
  resumeUrl?: string;
  coverLetterUrl?: string;
  job: JobDetails;
}

export interface AgentInterrupt {
  id: string;
  applicationId: string;
  question: string;
  answer?: string;
  status: string;
  createdAt: string;
  application: unknown;
}

export interface GetApplicationsResponse {
  getApplications: {
    applications: Application[];
    total: number;
    offset: number;
    limit: number;
  };
}

export interface GetAgentInterruptsResponse {
  getAgentInterrupts: AgentInterrupt[];
}

export interface AnswerInterruptResponse {
  answerInterrupt: {
    success: boolean;
    message: string;
    interrupt: AgentInterrupt;
  };
}

export interface SkipApplicationResponse {
  skipApplication: {
    success: boolean;
    message: string;
    status: string;
    applicationId: string;
    application: unknown;
  };
}

export interface ExportApplicationsCSVResponse {
  exportApplicationsCSV: string;
}
