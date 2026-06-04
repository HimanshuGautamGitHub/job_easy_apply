"use client";

import { useState } from "react";
import type { UserPreferences } from "../types";

interface PreferencesFormProps {
  preferences: UserPreferences;
  onSuccess: () => void;
  onError: (error: string) => void;
}

export function PreferencesForm({ preferences, onSuccess, onError }: PreferencesFormProps) {
  const [locations, setLocations] = useState<string[]>(preferences?.locations || []);
  const [newLocation, setNewLocation] = useState("");
  const [minSalary, setMinSalary] = useState(preferences?.minSalary?.toString() || "");
  const [maxSalary, setMaxSalary] = useState(preferences?.maxSalary?.toString() || "");
  const [isSubmitting, setIsSubmitting] = useState(false);

  const addLocation = (e: React.KeyboardEvent) => {
    if (e.key === "Enter" && newLocation.trim() && !locations.includes(newLocation.trim())) {
      e.preventDefault();
      setLocations([...locations, newLocation.trim()]);
      setNewLocation("");
    }
  };

  const removeLocation = (locationToRemove: string) => {
    setLocations(locations.filter(l => l !== locationToRemove));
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
            mutation UpdatePreferences($input: UpdatePreferencesInput!) {
              updatePreferences(input: $input) {
                success
                message
              }
            }
          `,
          variables: {
            input: {
              locations,
              minSalary: minSalary ? parseInt(minSalary, 10) : undefined,
              maxSalary: maxSalary ? parseInt(maxSalary, 10) : undefined,
            },
          },
        }),
      });

      const json = await response.json();
      if (json.errors) {
        throw new Error(json.errors[0].message);
      }

      if (json.data.updatePreferences.success) {
        onSuccess();
      } else {
        onError(json.data.updatePreferences.message || "Update failed");
      }
    } catch (err) {
      onError(err instanceof Error ? err.message : "Failed to update preferences");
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
        Job Preferences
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
            Target Locations
          </label>
          <div
            className="chip-container mb-2"
            style={{
              display: "flex",
              flexWrap: "wrap",
              gap: "8px",
              marginBottom: "8px",
            }}
          >
            {locations.map((location) => (
              <div
                key={location}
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
                {location}{" "}
                <button
                  type="button"
                  onClick={() => removeLocation(location)}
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
          </div>
          <input
            type="text"
            value={newLocation}
            onChange={(e) => setNewLocation(e.target.value)}
            onKeyDown={addLocation}
            placeholder="Add location..."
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

        <div
          style={{
            display: "grid",
            gridTemplateColumns: "1fr 1fr",
            gap: "24px",
            marginTop: "16px",
          }}
        >
          <div className="form-group">
            <label
              className="form-label"
              style={{
                display: "block",
                fontSize: "14px",
                fontWeight: "500",
                marginBottom: "8px",
              }}
            >
              Min CTC (LPA)
            </label>
            <input
              type="number"
              value={minSalary}
              onChange={(e) => setMinSalary(e.target.value)}
              placeholder="e.g., 35"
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
          <div className="form-group">
            <label
              className="form-label"
              style={{
                display: "block",
                fontSize: "14px",
                fontWeight: "500",
                marginBottom: "8px",
              }}
            >
              Max CTC (LPA)
            </label>
            <input
              type="number"
              value={maxSalary}
              onChange={(e) => setMaxSalary(e.target.value)}
              placeholder="e.g., 45"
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
        </div>

        <div className="mt-4" style={{ marginTop: "16px" }}>
          <button
            type="submit"
            className="btn-primary"
            disabled={isSubmitting}
            style={{ width: "100%" }}
          >
            {isSubmitting ? "Saving..." : "Save Preferences"}
          </button>
        </div>
      </form>
    </section>
  );
}
