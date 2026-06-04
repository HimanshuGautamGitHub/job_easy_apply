export interface UserProfile {
  id: string;
  skills: string[];
  summary: string;
  resumeUrl: string;
  experience: number;
}

export interface UserPreferences {
  id: string;
  locations: string[];
  minSalary?: number;
  maxSalary?: number;
  workModes: string[];
  jobTypes: string[];
}

export interface SkipListEntry {
  id: string;
  companyName: string;
  reason?: string;
}

export interface Credential {
  id: string;
  portal: string;
  expiresAt: string;
}

export interface UserProfileData {
  id: string;
  name: string;
  email: string;
  profile: UserProfile;
  preferences: UserPreferences;
  skipList: SkipListEntry[];
  credentials: Credential[];
}

export interface UpdateProfileInput {
  name?: string;
  skills?: string[];
  summary?: string;
}

export interface UpdatePreferencesInput {
  locations?: string[];
  minSalary?: number;
  maxSalary?: number;
  workModes?: string[];
  jobTypes?: string[];
}

export interface AddSkipListInput {
  companyName: string;
  reason?: string;
}

export interface AddCredentialInput {
  portal: string;
  username: string;
  password: string;
}
