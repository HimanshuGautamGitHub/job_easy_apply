"use client";

import { useState } from "react";
import { AgentStatus, AgentConfig } from "@/lib/types/dashboard";

interface LogEntry {
  id: string;
  timestamp: string;
  action: string;
  level: "info" | "success" | "warn" | "error";
  message: string;
}

interface AgentDetailDrawerProps {
  agent: AgentStatus | null;
  open: boolean;
  onClose: () => void;
  onPause: (type: string) => void;
  onResume: (type: string) => void;
  onRestart: (type: string) => void;
  onConfigChange?: (type: string, config: Partial<AgentConfig>) => void;
}

const MOCK_LOGS: LogEntry[] = [
  {
    id: "1",
    timestamp: "14:10:42",
    action: "SCAN",
    level: "info",
    message: "Scanning LinkedIn for new postings",
  },
  {
    id: "2",
    timestamp: "14:10:38",
    action: "FETCH",
    level: "success",
    message: "Fetched 23 new jobs from Indeed",
  },
  {
    id: "3",
    timestamp: "14:10:35",
    action: "FILTER",
    level: "info",
    message: "Filtered 87 jobs by location criteria",
  },
  {
    id: "4",
    timestamp: "14:10:30",
    action: "MATCH",
    level: "success",
    message: "Scored 34 jobs above 75% match threshold",
  },
  {
    id: "5",
    timestamp: "14:10:25",
    action: "SCAN",
    level: "info",
    message: "Scanning Glassdoor for company reviews",
  },
  {
    id: "6",
    timestamp: "14:10:20",
    action: "ENRICH",
    level: "success",
    message: "Enriched 12 job listings with company data",
  },
  {
    id: "7",
    timestamp: "14:10:15",
    action: "APPLY",
    level: "success",
    message: "Submitted application for Senior Engineer at Acme Corp",
  },
  {
    id: "8",
    timestamp: "14:10:10",
    action: "RETRY",
    level: "warn",
    message: "Retrying failed application to TechStart Inc (attempt 2/3)",
  },
  {
    id: "9",
    timestamp: "14:10:05",
    action: "SCAN",
    level: "info",
    message: "Checking AngelList startup board",
  },
  {
    id: "10",
    timestamp: "14:10:00",
    action: "FETCH",
    level: "success",
    message: "Fetched 8 new remote positions",
  },
  {
    id: "11",
    timestamp: "14:09:55",
    action: "FILTER",
    level: "info",
    message: "Removed 15 duplicate job listings",
  },
  {
    id: "12",
    timestamp: "14:09:50",
    action: "MATCH",
    level: "success",
    message: "Updated match scores for 45 jobs",
  },
  {
    id: "13",
    timestamp: "14:09:45",
    action: "ERROR",
    level: "error",
    message: "Rate limited by LinkedIn API (429)",
  },
  {
    id: "14",
    timestamp: "14:09:40",
    action: "RETRY",
    level: "warn",
    message: "Backing off for 30 seconds",
  },
  {
    id: "15",
    timestamp: "14:09:35",
    action: "SCAN",
    level: "info",
    message: "Scanning Wellfound for startup roles",
  },
];

const LEVEL_COLORS: Record<string, string> = {
  success: "var(--success)",
  info: "var(--accent)",
  warn: "var(--warn)",
  error: "var(--danger)",
};

function ScoutConfig({
  config,
  onChange,
}: {
  config: AgentConfig;
  onChange: (patch: Partial<AgentConfig>) => void;
}) {
  return (
    <div style={{ display: "flex", flexDirection: "column", gap: "14px" }}>
      <label
        style={{
          display: "flex",
          flexDirection: "column",
          gap: "6px",
          fontSize: "13px",
        }}
      >
        <span style={{ color: "var(--muted)" }}>Max jobs per day</span>
        <input
          type="number"
          min={1}
          max={500}
          value={config.maxJobsPerDay ?? 100}
          onChange={(e) =>
            onChange({ maxJobsPerDay: parseInt(e.target.value, 10) || 1 })
          }
          style={{
            padding: "8px 10px",
            borderRadius: "8px",
            border: "1px solid var(--border)",
            background: "var(--bg)",
            color: "var(--foreground)",
            fontSize: "13px",
            width: "100%",
          }}
        />
      </label>
      <label
        style={{
          display: "flex",
          flexDirection: "column",
          gap: "6px",
          fontSize: "13px",
        }}
      >
        <span style={{ color: "var(--muted)" }}>Portals to search</span>
        <select
          multiple
          value={config.portalsToSearch ?? ["linkedin", "indeed", "glassdoor"]}
          onChange={(e) => {
            const selected = Array.from(
              e.target.selectedOptions,
              (opt) => opt.value,
            );
            onChange({ portalsToSearch: selected });
          }}
          style={{
            padding: "8px 10px",
            borderRadius: "8px",
            border: "1px solid var(--border)",
            background: "var(--bg)",
            color: "var(--foreground)",
            fontSize: "13px",
            minHeight: "90px",
            width: "100%",
          }}
        >
          {["linkedin", "indeed", "glassdoor", "wellfound", "angellist"].map(
            (portal) => (
              <option key={portal} value={portal}>
                {portal}
              </option>
            ),
          )}
        </select>
        <span style={{ fontSize: "11px", color: "var(--muted)" }}>
          Hold Cmd/Ctrl to select multiple
        </span>
      </label>
      <label
        style={{
          display: "flex",
          flexDirection: "column",
          gap: "6px",
          fontSize: "13px",
        }}
      >
        <span style={{ color: "var(--muted)" }}>Minimum match score (%)</span>
        <input
          type="number"
          min={0}
          max={100}
          value={config.applyThreshold ?? 70}
          onChange={(e) =>
            onChange({ applyThreshold: parseInt(e.target.value, 10) })
          }
          style={{
            padding: "8px 10px",
            borderRadius: "8px",
            border: "1px solid var(--border)",
            background: "var(--bg)",
            color: "var(--foreground)",
            fontSize: "13px",
            width: "100%",
          }}
        />
      </label>
    </div>
  );
}

function ApplierConfig({
  config,
  onChange,
}: {
  config: AgentConfig;
  onChange: (patch: Partial<AgentConfig>) => void;
}) {
  return (
    <div style={{ display: "flex", flexDirection: "column", gap: "14px" }}>
      <label
        style={{
          display: "flex",
          flexDirection: "column",
          gap: "6px",
          fontSize: "13px",
        }}
      >
        <span style={{ color: "var(--muted)" }}>Auto-apply threshold (%)</span>
        <input
          type="number"
          min={0}
          max={100}
          value={config.applyThreshold ?? 80}
          onChange={(e) =>
            onChange({ applyThreshold: parseInt(e.target.value, 10) })
          }
          style={{
            padding: "8px 10px",
            borderRadius: "8px",
            border: "1px solid var(--border)",
            background: "var(--bg)",
            color: "var(--foreground)",
            fontSize: "13px",
            width: "100%",
          }}
        />
      </label>
      <label
        style={{
          display: "flex",
          flexDirection: "column",
          gap: "6px",
          fontSize: "13px",
        }}
      >
        <span style={{ color: "var(--muted)" }}>Retry on failure</span>
        <select
          value={config.retryOnFailure ? "true" : "false"}
          onChange={(e) =>
            onChange({ retryOnFailure: e.target.value === "true" })
          }
          style={{
            padding: "8px 10px",
            borderRadius: "8px",
            border: "1px solid var(--border)",
            background: "var(--bg)",
            color: "var(--foreground)",
            fontSize: "13px",
            width: "100%",
          }}
        >
          <option value="true">Yes</option>
          <option value="false">No</option>
        </select>
      </label>
      <label
        style={{
          display: "flex",
          flexDirection: "column",
          gap: "6px",
          fontSize: "13px",
        }}
      >
        <span style={{ color: "var(--muted)" }}>Max retries</span>
        <input
          type="number"
          min={0}
          max={10}
          value={config.maxRetries ?? 3}
          onChange={(e) =>
            onChange({ maxRetries: parseInt(e.target.value, 10) })
          }
          style={{
            padding: "8px 10px",
            borderRadius: "8px",
            border: "1px solid var(--border)",
            background: "var(--bg)",
            color: "var(--foreground)",
            fontSize: "13px",
            width: "100%",
          }}
        />
      </label>
    </div>
  );
}

function EnricherConfig({
  config,
  onChange,
}: {
  config: AgentConfig;
  onChange: (patch: Partial<AgentConfig>) => void;
}) {
  return (
    <div style={{ display: "flex", flexDirection: "column", gap: "14px" }}>
      <label
        style={{
          display: "flex",
          flexDirection: "column",
          gap: "6px",
          fontSize: "13px",
        }}
      >
        <span style={{ color: "var(--muted)" }}>Follow-up delay (minutes)</span>
        <input
          type="number"
          min={1}
          max={168}
          value={config.followUpDelay ?? 48}
          onChange={(e) =>
            onChange({ followUpDelay: parseInt(e.target.value, 10) })
          }
          style={{
            padding: "8px 10px",
            borderRadius: "8px",
            border: "1px solid var(--border)",
            background: "var(--bg)",
            color: "var(--foreground)",
            fontSize: "13px",
            width: "100%",
          }}
        />
      </label>
    </div>
  );
}

function DefaultConfig({
  config,
  onChange,
}: {
  config: AgentConfig;
  onChange: (patch: Partial<AgentConfig>) => void;
}) {
  return (
    <div style={{ display: "flex", flexDirection: "column", gap: "14px" }}>
      <p style={{ fontSize: "13px", color: "var(--muted)", margin: 0 }}>
        No specialized configuration available for this agent type.
      </p>
    </div>
  );
}

export function AgentDetailDrawer({
  agent,
  open,
  onClose,
  onPause,
  onResume,
  onRestart,
  onConfigChange,
}: AgentDetailDrawerProps) {
  const [expandedLogs, setExpandedLogs] = useState(false);
  const [expandedError, setExpandedError] = useState(false);
  const [localConfig, setLocalConfig] = useState<AgentConfig>(
    agent?.config ?? {},
  );

  if (!open || !agent) return null;

  const handleConfigChange = (patch: Partial<AgentConfig>) => {
    const next = { ...localConfig, ...patch } as AgentConfig;
    setLocalConfig(next);
    onConfigChange?.(agent.type, patch);
  };

  const visibleLogs = expandedLogs ? MOCK_LOGS : MOCK_LOGS.slice(0, 4);

  const badgeColor =
    agent.status === "running"
      ? "var(--success)"
      : agent.status === "paused"
        ? "var(--warn)"
        : agent.status === "error"
          ? "var(--danger)"
          : "var(--muted)";

  const drawerStyle: React.CSSProperties = {
    position: "fixed",
    right: 0,
    top: 0,
    height: "100vh",
    width: "420px",
    maxWidth: "100vw",
    background: "var(--surface)",
    borderLeft: "1px solid var(--border)",
    transform: open ? "translateX(0)" : "translateX(100%)",
    transition: "transform 300ms ease",
    zIndex: 50,
    display: "flex",
    flexDirection: "column",
    boxShadow: "-4px 0 24px rgba(0,0,0,0.08)",
    overflow: "hidden",
  };

  const scrollableStyle: React.CSSProperties = {
    flex: 1,
    overflowY: "auto",
    padding: "20px",
  };

  return (
    <>
      {/* Backdrop */}
      <div
        onClick={onClose}
        style={{
          position: "fixed",
          inset: 0,
          background: "rgba(0,0,0,0.25)",
          zIndex: 40,
          transition: "opacity 300ms ease",
          opacity: open ? 1 : 0,
          pointerEvents: open ? "auto" : "none",
        }}
      />

      {/* Drawer */}
      <div style={drawerStyle}>
        {/* Header */}
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "flex-start",
            padding: "16px 20px",
            borderBottom: "1px solid var(--border)",
            gap: "12px",
          }}
        >
          <div style={{ flex: 1 }}>
            <h2
              style={{
                fontSize: "18px",
                fontWeight: "600",
                margin: "0 0 6px 0",
                color: "var(--foreground)",
              }}
            >
              {agent.name}
            </h2>
            <div style={{ display: "flex", alignItems: "center", gap: "8px" }}>
              <span
                style={{
                  display: "inline-flex",
                  alignItems: "center",
                  gap: "6px",
                  padding: "3px 10px",
                  borderRadius: "999px",
                  fontSize: "12px",
                  fontWeight: "500",
                  background: badgeColor,
                  color: "#fff",
                }}
              >
                <span
                  style={{
                    width: "6px",
                    height: "6px",
                    borderRadius: "50%",
                    background: "#fff",
                    opacity: agent.status === "running" ? 1 : 0.7,
                  }}
                />
                {agent.status.charAt(0).toUpperCase() + agent.status.slice(1)}
              </span>
              <span style={{ fontSize: "12px", color: "var(--muted)" }}>
                {agent.lastActivity}
              </span>
            </div>
          </div>
          <button
            onClick={onClose}
            aria-label="Close drawer"
            style={{
              background: "var(--bg)",
              border: "1px solid var(--border)",
              borderRadius: "8px",
              padding: "6px 8px",
              cursor: "pointer",
              color: "var(--muted)",
              fontSize: "16px",
              lineHeight: 1,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
            }}
          >
            ✕
          </button>
        </div>

        {/* Scrollable content */}
        <div style={scrollableStyle}>
          {/* Description */}
          <p
            style={{
              fontSize: "13px",
              color: "var(--muted)",
              margin: "0 0 18px 0",
            }}
          >
            {agent.description}
          </p>

          {/* Metrics */}
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(2, 1fr)",
              gap: "10px",
              marginBottom: "22px",
              padding: "12px",
              background: "var(--bg)",
              borderRadius: "10px",
              border: "1px solid var(--border)",
            }}
          >
            <div>
              <div
                style={{
                  fontSize: "11px",
                  color: "var(--muted)",
                  marginBottom: "2px",
                }}
              >
                Primary
              </div>
              <div
                style={{
                  fontSize: "20px",
                  fontWeight: "700",
                  color: "var(--foreground)",
                }}
              >
                {agent.metrics.primary}
              </div>
            </div>
            <div>
              <div
                style={{
                  fontSize: "11px",
                  color: "var(--muted)",
                  marginBottom: "2px",
                }}
              >
                Secondary
              </div>
              <div
                style={{
                  fontSize: "20px",
                  fontWeight: "700",
                  color: "var(--foreground)",
                }}
              >
                {agent.metrics.secondary}
              </div>
            </div>
          </div>

          {/* Controls */}
          <div
            style={{
              display: "flex",
              gap: "8px",
              marginBottom: "22px",
            }}
          >
            {agent.status === "running" ? (
              <button
                className="btn-secondary"
                onClick={() => onPause(agent.type)}
                style={{ flex: 1 }}
              >
                Pause
              </button>
            ) : (
              <button
                className="btn-primary"
                onClick={() => onResume(agent.type)}
                style={{ flex: 1, background: "var(--success)" }}
              >
                Resume
              </button>
            )}
            <button
              className="btn-secondary"
              onClick={() => onRestart(agent.type)}
              style={{ flex: 1 }}
            >
              Restart
            </button>
          </div>

          {/* Configuration */}
          <section style={{ marginBottom: "22px" }}>
            <h3
              style={{
                fontSize: "13px",
                fontWeight: "600",
                textTransform: "uppercase",
                letterSpacing: "0.08em",
                color: "var(--muted)",
                margin: "0 0 12px 0",
              }}
            >
              Configuration
            </h3>
            <div
              style={{
                padding: "14px",
                background: "var(--bg)",
                borderRadius: "10px",
                border: "1px solid var(--border)",
              }}
            >
              {agent.type === "scout" && (
                <ScoutConfig
                  config={localConfig}
                  onChange={handleConfigChange}
                />
              )}
              {agent.type === "applier" && (
                <ApplierConfig
                  config={localConfig}
                  onChange={handleConfigChange}
                />
              )}
              {agent.type === "enricher" && (
                <EnricherConfig
                  config={localConfig}
                  onChange={handleConfigChange}
                />
              )}
              {!["scout", "applier", "enricher"].includes(agent.type) && (
                <DefaultConfig
                  config={localConfig}
                  onChange={handleConfigChange}
                />
              )}
            </div>
          </section>

          {/* Log tail */}
          <section style={{ marginBottom: "22px" }}>
            <div
              style={{
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
                marginBottom: "10px",
              }}
            >
              <h3
                style={{
                  fontSize: "13px",
                  fontWeight: "600",
                  textTransform: "uppercase",
                  letterSpacing: "0.08em",
                  color: "var(--muted)",
                  margin: 0,
                }}
              >
                Live Logs
              </h3>
              <span style={{ fontSize: "11px", color: "var(--muted)" }}>
                Showing {visibleLogs.length} of {MOCK_LOGS.length}
              </span>
            </div>
            <div
              style={{
                background: "var(--bg)",
                borderRadius: "10px",
                border: "1px solid var(--border)",
                overflow: "hidden",
              }}
            >
              {visibleLogs.map((log) => (
                <div
                  key={log.id}
                  style={{
                    display: "flex",
                    alignItems: "center",
                    gap: "10px",
                    padding: "9px 12px",
                    borderBottom: "1px solid var(--border)",
                    fontSize: "12px",
                    fontFamily:
                      "ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace",
                  }}
                >
                  <span style={{ color: "var(--muted)", whiteSpace: "nowrap" }}>
                    {log.timestamp}
                  </span>
                  <span
                    style={{
                      padding: "1px 6px",
                      borderRadius: "4px",
                      background: LEVEL_COLORS[log.level],
                      color: "#fff",
                      fontSize: "10px",
                      fontWeight: "600",
                      textTransform: "uppercase",
                      whiteSpace: "nowrap",
                    }}
                  >
                    {log.action}
                  </span>
                  <span
                    style={{
                      color: "var(--foreground)",
                      overflow: "hidden",
                      textOverflow: "ellipsis",
                      whiteSpace: "nowrap",
                    }}
                  >
                    {log.message}
                  </span>
                </div>
              ))}
              {MOCK_LOGS.length > 4 && (
                <button
                  onClick={() => setExpandedLogs((prev) => !prev)}
                  style={{
                    width: "100%",
                    padding: "8px",
                    background: "transparent",
                    border: "none",
                    borderTop: "1px solid var(--border)",
                    color: "var(--accent)",
                    fontSize: "12px",
                    cursor: "pointer",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    gap: "4px",
                  }}
                >
                  {expandedLogs
                    ? "Show less"
                    : `Show all ${MOCK_LOGS.length} logs`}
                  <span style={{ fontSize: "10px" }}>
                    {expandedLogs ? "▴" : "▾"}
                  </span>
                </button>
              )}
            </div>
          </section>

          {/* Error trace */}
          {agent.status === "error" && agent.errorTrace && (
            <section>
              <div
                style={{
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "center",
                  marginBottom: "10px",
                }}
              >
                <h3
                  style={{
                    fontSize: "13px",
                    fontWeight: "600",
                    textTransform: "uppercase",
                    letterSpacing: "0.08em",
                    color: "var(--danger)",
                    margin: 0,
                  }}
                >
                  Error Trace
                </h3>
                <button
                  onClick={() => setExpandedError((prev) => !prev)}
                  style={{
                    background: "transparent",
                    border: "none",
                    color: "var(--muted)",
                    fontSize: "12px",
                    cursor: "pointer",
                    padding: "2px 6px",
                  }}
                >
                  {expandedError ? "Collapse" : "Expand"}
                </button>
              </div>
              <div
                style={{
                  position: "relative",
                  background: "var(--bg)",
                  borderRadius: "10px",
                  border: "1px solid var(--danger)",
                  overflow: "hidden",
                }}
              >
                {(expandedError
                  ? agent.errorTrace
                  : agent.errorTrace.slice(0, 120)) && (
                  <pre
                    style={{
                      padding: "12px",
                      margin: 0,
                      fontSize: "11px",
                      fontFamily:
                        "ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace",
                      color: "var(--danger)",
                      whiteSpace: "pre-wrap",
                      wordBreak: "break-word",
                    }}
                  >
                    {expandedError
                      ? agent.errorTrace
                      : `${agent.errorTrace.slice(0, 120)}...`}
                  </pre>
                )}
                <button
                  onClick={() => {
                    navigator.clipboard.writeText(agent.errorTrace ?? "");
                  }}
                  style={{
                    position: "absolute",
                    top: "8px",
                    right: "8px",
                    background: "var(--surface)",
                    border: "1px solid var(--border)",
                    borderRadius: "6px",
                    padding: "4px 8px",
                    fontSize: "11px",
                    color: "var(--muted)",
                    cursor: "pointer",
                  }}
                >
                  Copy
                </button>
              </div>
            </section>
          )}
        </div>
      </div>
    </>
  );
}
