"use client";

import { useState } from "react";
import type { SkipListEntry } from "../types";

interface SkipListFormProps {
  skipList: SkipListEntry[];
  currentEmployer: string;
  onSuccess: () => void;
  onError: (error: string) => void;
}

export function SkipListForm({ skipList, currentEmployer, onSuccess, onError }: SkipListFormProps) {
  const [companies, setCompanies] = useState<SkipListEntry[]>(skipList || []);
  const [newCompany, setNewCompany] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  const extractCurrentEmployer = () => {
    const match = currentEmployer.match(/at\s+([^.]+)/i);
    return match ? match[1].trim() : "Current Employer";
  };

  const addCompany = async (e: React.KeyboardEvent) => {
    if (e.key === "Enter" && newCompany.trim()) {
      e.preventDefault();
      setIsSubmitting(true);

      try {
        const response = await fetch("/api/graphql", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            query: `
              mutation AddSkipListEntry($input: AddSkipListInput!) {
                addSkipListEntry(input: $input) {
                  success
                  message
                }
              }
            `,
            variables: {
              input: {
                companyName: newCompany.trim(),
              },
            },
          }),
        });

        const json = await response.json();
        if (json.errors) {
          throw new Error(json.errors[0].message);
        }

        if (json.data.addSkipListEntry.success) {
          onSuccess();
          setNewCompany("");
        } else {
          onError(json.data.addSkipListEntry.message || "Failed to add company");
        }
      } catch (err) {
        onError(err instanceof Error ? err.message : "Failed to add company");
      } finally {
        setIsSubmitting(false);
      }
    }
  };

  const removeCompany = async (companyId: string) => {
    setIsSubmitting(true);

    try {
      const response = await fetch("/api/graphql", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          query: `
            mutation RemoveSkipListEntry($id: String!) {
              removeSkipListEntry(id: $id) {
                success
                message
              }
            }
          `,
          variables: { id: companyId },
        }),
      });

      const json = await response.json();
      if (json.errors) {
        throw new Error(json.errors[0].message);
      }

      if (json.data.removeSkipListEntry.success) {
        onSuccess();
      } else {
        onError(json.data.removeSkipListEntry.message || "Failed to remove company");
      }
    } catch (err) {
      onError(err instanceof Error ? err.message : "Failed to remove company");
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
        Skip-List Guardian
      </h2>
      <p className="color-muted mb-4" style={{ fontSize: "14px", marginBottom: "16px" }}>
        Agents will never apply to these companies.
      </p>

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
          Current Employer (Auto-added)
        </label>
        <div
          className="chip-container mb-4"
          style={{
            display: "flex",
            flexWrap: "wrap",
            gap: "8px",
            marginBottom: "16px",
          }}
        >
          <div
            className="chip"
            style={{
              background: "var(--bg)",
              border: "1px solid var(--danger)",
              padding: "4px 12px",
              borderRadius: "100px",
              fontSize: "13px",
              display: "flex",
              alignItems: "center",
              gap: "6px",
              color: "var(--danger)",
            }}
          >
            {extractCurrentEmployer()}
          </div>
        </div>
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
          Additional Skip Rules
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
          {companies.map((entry) => (
            <div
              key={entry.id}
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
              {entry.companyName}{" "}
              <button
                type="button"
                onClick={() => removeCompany(entry.id)}
                disabled={isSubmitting}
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
          value={newCompany}
          onChange={(e) => setNewCompany(e.target.value)}
          onKeyDown={addCompany}
          placeholder="Add company to skip..."
          disabled={isSubmitting}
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
    </section>
  );
}
