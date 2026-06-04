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
