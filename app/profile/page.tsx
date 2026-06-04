"use client";

import { useState } from "react";
import Link from "next/link";
import { useQuery, useMutation } from "@tanstack/react-query";
import { ProfileForm } from "./components/ProfileForm";
import { PreferencesForm } from "./components/PreferencesForm";
import { SkipListForm } from "./components/SkipListForm";
import { CredentialVault } from "./components/CredentialVault";
import { Toast } from "./components/Toast";
import type { UserProfileData } from "./types";

async function fetchProfile(): Promise<UserProfileData> {
  const response = await fetch("/api/graphql", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      query: `
        query GetUserProfile {
          userProfile {
            id
            name
            email
            profile {
              id
              skills
              summary
              resumeUrl
              experience
            }
            preferences {
              id
              locations
              minSalary
              maxSalary
              workModes
              jobTypes
            }
            skipList {
              id
              companyName
              reason
            }
            credentials {
              id
              portal
              expiresAt
            }
          }
        }
      `,
    }),
  });

  const json = await response.json();
  if (json.errors) {
    throw new Error(json.errors[0].message);
  }
  return json.data.userProfile;
}

export default function Profile() {
  const [toast, setToast] = useState<{
    message: string;
    type: "success" | "error";
  } | null>(null);

  const { data: profile, isLoading, refetch } = useQuery({
    queryKey: ["profile"],
    queryFn: fetchProfile,
  });

  const showToast = (message: string, type: "success" | "error") => {
    setToast({ message, type });
    setTimeout(() => setToast(null), 5000);
  };

  if (isLoading) {
    return (
      <div className="app-layout">
        <aside className="sidebar">
          <div className="logo-area">
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{ color: "var(--accent)" }}>
              <path d="M12 2v20M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6"/>
            </svg>
            <span className="logo-text">AutoApply</span>
          </div>

          <nav className="flex-col gap-2">
            <Link href="/dashboard" className="nav-item">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <rect x="3" y="3" width="7" height="9"/>
                <rect x="14" y="3" width="7" height="5"/>
                <rect x="14" y="12" width="7" height="9"/>
                <rect x="3" y="16" width="7" height="5"/>
              </svg>
              <span className="label">Dashboard</span>
            </Link>
            <Link href="/applications" className="nav-item">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/>
                <polyline points="22 4 12 14.01 9 11.01"/>
              </svg>
              <span className="label">Applications</span>
            </Link>
            <Link href="/profile" className="nav-item active">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/>
                <circle cx="12" cy="7" r="4"/>
              </svg>
              <span className="label">Profile &amp; Settings</span>
            </Link>
          </nav>
        </aside>

        <main className="main-content">
          <div style={{ display: "flex", alignItems: "center", justifyContent: "center", minHeight: "400px" }}>
            <div style={{ color: "var(--muted)" }}>Loading profile...</div>
          </div>
        </main>
      </div>
    );
  }

  if (!profile) {
    return (
      <div className="app-layout">
        <main className="main-content">
          <div style={{ textAlign: "center", padding: "48px" }}>
            <p style={{ color: "var(--danger)", marginBottom: "16px" }}>Failed to load profile data.</p>
            <button className="btn-primary" onClick={() => refetch()}>Retry</button>
          </div>
        </main>
      </div>
    );
  }

  return (
    <div className="app-layout">
      <aside className="sidebar">
        <div className="logo-area">
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{ color: "var(--accent)" }}>
            <path d="M12 2v20M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6"/>
          </svg>
          <span className="logo-text">AutoApply</span>
        </div>

        <nav className="flex-col gap-2">
          <Link href="/dashboard" className="nav-item">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <rect x="3" y="3" width="7" height="9"/>
              <rect x="14" y="3" width="7" height="5"/>
              <rect x="14" y="12" width="7" height="9"/>
              <rect x="3" y="16" width="7" height="5"/>
            </svg>
            <span className="label">Dashboard</span>
          </Link>
          <Link href="/applications" className="nav-item">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/>
              <polyline points="22 4 12 14.01 9 11.01"/>
            </svg>
            <span className="label">Applications</span>
          </Link>
          <Link href="/profile" className="nav-item active">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/>
              <circle cx="12" cy="7" r="4"/>
            </svg>
            <span className="label">Profile &amp; Settings</span>
          </Link>
        </nav>
      </aside>

      <main className="main-content">
        <header className="flex justify-between items-center mb-8">
          <h1 style={{ fontSize: "28px" }}>Profile &amp; Settings</h1>
        </header>

        <div style={{
          display: "grid",
          gridTemplateColumns: "1fr 1fr",
          gap: "24px"
        }}>
          <div>
            <ProfileForm
              profile={profile}
              onSuccess={() => {
                showToast("Profile updated successfully", "success");
                refetch();
              }}
              onError={(error) => showToast(error, "error")}
            />

            <PreferencesForm
              preferences={profile.preferences}
              onSuccess={() => {
                showToast("Preferences updated successfully", "success");
                refetch();
              }}
              onError={(error) => showToast(error, "error")}
            />
          </div>

          <div>
            <SkipListForm
              skipList={profile.skipList}
              currentEmployer={profile.profile?.summary || ""}
              onSuccess={() => {
                showToast("Skip list updated successfully", "success");
                refetch();
              }}
              onError={(error) => showToast(error, "error")}
            />

            <CredentialVault
              credentials={profile.credentials}
              onSuccess={() => {
                showToast("Credentials updated successfully", "success");
                refetch();
              }}
              onError={(error) => showToast(error, "error")}
            />
          </div>
        </div>
      </main>

      {toast && <Toast message={toast.message} type={toast.type} onClose={() => setToast(null)} />}

      <style jsx>{`
        @media (max-width: 768px) {
          main > div {
            grid-template-columns: 1fr !important;
          }
        }
      `}</style>
    </div>
  );
}
