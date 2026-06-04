"use client";

import { useState } from "react";
import type { UserProfileData } from "../types";

interface ProfileFormProps {
  profile: UserProfileData;
  onSuccess: () => void;
  onError: (error: string) => void;
}

export function ProfileForm({ profile, onSuccess, onError }: ProfileFormProps) {
  const [name, setName] = useState(profile.name);
  const [skills, setSkills] = useState<string[]>(profile.profile?.skills || []);
  const [newSkill, _setNewSkill] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  const removeSkill = (skillToRemove: string) => {
    setSkills(skills.filter((s) => s !== skillToRemove));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    try {
      const response = await fetch("/api/graphql", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          query: `
            mutation UpdateProfile($input: UpdateProfileInput!) {
              updateProfile(input: $input) {
                success
                message
              }
            }
          `,
          variables: {
            input: {
              name,
              skills,
            },
          },
        }),
      });

      const json = await response.json();
      if (json.errors) {
        throw new Error(json.errors[0].message);
      }

      if (json.data.updateProfile.success) {
        onSuccess();
      } else {
        onError(json.data.updateProfile.message || "Update failed");
      }
    } catch (err) {
      onError(err instanceof Error ? err.message : "Failed to update profile");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section
      className="section-card"
      style={{
        background: "var(--surface)",
        border: "1px solid var(--border)",
        borderRadius: "12px",
        padding: "24px",
        marginBottom: "24px",
      }}
    >
      <h2 style={{ fontSize: "18px" }} className="mb-4">
        Parsed Profile
      </h2>

      <form onSubmit={handleSubmit}>
        <div className="form-group" style={{ marginBottom: "16px" }}>
          <label
            className="form-label"
            style={{
              display: "block",
              fontSize: "14px",
              fontWeight: "500",
              marginBottom: "8px",
            }}
          >
            Full Name
          </label>
          <input
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
            className="form-input"
            style={{
              width: "100%",
              padding: "10px 12px",
              border: "1px solid var(--border)",
              borderRadius: "8px",
              fontFamily: "var(--font-body)",
            }}
          />
        </div>

        <div className="form-group" style={{ marginBottom: "16px" }}>
          <label
            className="form-label"
            style={{
              display: "block",
              fontSize: "14px",
              fontWeight: "500",
              marginBottom: "8px",
            }}
          >
            Current Headline
          </label>
          <input
            type="text"
            value={profile.profile?.summary || ""}
            readOnly
            className="form-input"
            style={{
              width: "100%",
              padding: "10px 12px",
              border: "1px solid var(--border)",
              borderRadius: "8px",
              fontFamily: "var(--font-body)",
              background: "var(--bg)",
              color: "var(--muted)",
            }}
          />
        </div>

        <div className="form-group mt-4" style={{ marginTop: "16px" }}>
          <label
            className="form-label"
            style={{
              display: "block",
              fontSize: "14px",
              fontWeight: "500",
              marginBottom: "8px",
            }}
          >
            Parsed Skills{" "}
            <span
              style={{
                color: "var(--success)",
                fontWeight: "normal",
                fontSize: "12px",
                marginLeft: "8px",
              }}
            >
              High Confidence
            </span>
          </label>
          <div
            className="chip-container"
            style={{
              display: "flex",
              flexWrap: "wrap",
              gap: "8px",
              marginTop: "8px",
              marginBottom: "12px",
            }}
          >
            {skills.map((skill) => (
              <div
                key={skill}
                className="chip"
                style={{
                  background: "var(--bg)",
                  border: "1px solid var(--border)",
                  padding: "4px 12px",
                  borderRadius: "100px",
                  fontSize: "13px",
                  display: "flex",
                  alignItems: "center",
                  gap: "6px",
                }}
              >
                {skill}{" "}
                <button
                  type="button"
                  onClick={() => removeSkill(skill)}
                  style={{
                    padding: "0",
                    background: "none",
                    color: "var(--muted)",
                    border: "none",
                    fontSize: "14px",
                    display: "flex",
                    cursor: "pointer",
                  }}
                >
                  &times;
                </button>
              </div>
            ))}
            <div
              className="chip"
              style={{
                background: "var(--surface)",
                border: "1px dashed var(--border)",
                padding: "4px 12px",
                borderRadius: "100px",
                fontSize: "13px",
                cursor: "pointer",
              }}
              onClick={() => {
                const skillName = prompt("Enter skill name:");
                if (skillName?.trim()) {
                  setSkills([...skills, skillName.trim()]);
                }
              }}
            >
              + Add Skill
            </div>
          </div>
        </div>

        <div
          className="mt-4"
          style={{ marginTop: "16px", display: "flex", gap: "12px" }}
        >
          <button
            type="submit"
            className="btn-primary"
            disabled={isSubmitting}
            style={{ flex: 1 }}
          >
            {isSubmitting ? "Saving..." : "Save Changes"}
          </button>
          <button type="button" className="btn-secondary" style={{ flex: 1 }}>
            Re-parse from new Resume
          </button>
        </div>
      </form>
    </section>
  );
}
