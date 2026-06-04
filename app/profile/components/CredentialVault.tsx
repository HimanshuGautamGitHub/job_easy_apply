"use client";

import { useState } from "react";
import type { Credential } from "../types";

interface CredentialVaultProps {
  credentials: Credential[];
  onSuccess: () => void;
  onError: (error: string) => void;
}

const PORTALS = [
  { id: "linkedin", name: "LinkedIn", color: "#0A66C2", initial: "in" },
  { id: "naukri", name: "Naukri.com", color: "#111", initial: "N" },
  { id: "indeed", name: "Indeed India", color: "#003A9B", initial: "I" },
];

export function CredentialVault({ credentials, onSuccess, onError }: CredentialVaultProps) {
  const [isSubmitting, setIsSubmitting] = useState(false);

  const isConnected = (portalId: string) => {
    return credentials.some((c) => c.portal === portalId);
  };

  const getCredentialStatus = (portalId: string) => {
    const credential = credentials.find((c) => c.portal === portalId);
    if (!credential) return { text: "Not Connected", color: "var(--muted)" };

    const expiresAt = new Date(credential.expiresAt);
    const now = new Date();
    const isExpired = expiresAt < now;

    if (isExpired) {
      return { text: "Expired • Reconnect Required", color: "var(--danger)" };
    }

    return { text: "Connected • Session Active", color: "var(--success)" };
  };

  const handleConnect = async (portalId: string) => {
    setIsSubmitting(true);

    try {
      const username = prompt(`Enter your ${portalId} username/email:`);
      if (!username) {
        setIsSubmitting(false);
        return;
      }

      const password = prompt(`Enter your ${portalId} password:`);
      if (!password) {
        setIsSubmitting(false);
        return;
      }

      const response = await fetch("/api/graphql", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          query: `
            mutation AddCredential($input: AddCredentialInput!) {
              addCredential(input: $input) {
                success
                message
              }
            }
          `,
          variables: {
            input: {
              portal: portalId,
              username,
              password,
            },
          },
        }),
      });

      const json = await response.json();
      if (json.errors) {
        throw new Error(json.errors[0].message);
      }

      if (json.data.addCredential.success) {
        onSuccess();
      } else {
        onError(json.data.addCredential.message || "Failed to add credential");
      }
    } catch (err) {
      onError(err instanceof Error ? err.message : "Failed to add credential");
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
        Credential Vault
      </h2>
      <p className="color-muted mb-4" style={{ fontSize: "14px", marginBottom: "16px" }}>
        AES-256 encrypted. Used by Agent 6 to authenticate.
      </p>

      {PORTALS.map((portal) => {
        const connected = isConnected(portal.id);
        const status = getCredentialStatus(portal.id);

        return (
          <div
            key={portal.id}
            className="vault-item"
            style={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
              padding: "16px",
              border: "1px solid var(--border)",
              borderRadius: "8px",
              marginBottom: "12px",
            }}
          >
            <div
              className="flex items-center gap-4"
              style={{
                display: "flex",
                alignItems: "center",
                gap: "16px",
              }}
            >
              <div
                style={{
                  background: portal.color,
                  color: "white",
                  width: "32px",
                  height: "32px",
                  borderRadius: "4px",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  fontWeight: "bold",
                }}
              >
                {portal.initial}
              </div>
              <div>
                <div style={{ fontWeight: "500" }}>{portal.name}</div>
                <div style={{ fontSize: "12px", color: status.color }}>
                  {status.text}
                </div>
              </div>
            </div>
            <button
              onClick={() => handleConnect(portal.id)}
              disabled={isSubmitting}
              className={connected ? "btn-secondary" : "btn-primary"}
              style={{ padding: "6px 12px", fontSize: "13px" }}
            >
              {isSubmitting ? "..." : connected ? "Update" : "Connect"}
            </button>
          </div>
        );
      })}
    </section>
  );
}
