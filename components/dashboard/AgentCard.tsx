import { AgentStatus } from "@/lib/types/dashboard";

interface AgentCardProps {
  agent: AgentStatus;
  onClick?: () => void;
}

export function AgentCard({ agent, onClick }: AgentCardProps) {
  const statusColors = {
    running: "badge-success",
    paused: "badge-warn",
    idle: "badge-neutral",
    error: "badge-danger",
  };

  const borderColor =
    agent.status === "paused"
      ? "var(--warn)"
      : agent.status === "error"
        ? "var(--danger)"
        : "var(--border)";

  return (
    <div
      className="agent-card"
      onClick={onClick}
      role="button"
      tabIndex={0}
      onKeyDown={(e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          onClick?.();
        }
      }}
      style={{
        background: "var(--surface)",
        border: "1px solid",
        borderColor,
        borderRadius: "12px",
        padding: "20px",
        cursor: "pointer",
        transition: "transform 0.2s, box-shadow 0.2s",
      }}
    >
      <div
        className="agent-header"
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "flex-start",
          marginBottom: "12px",
        }}
      >
        <h3 style={{ fontSize: "16px", fontWeight: "600" }}>{agent.name}</h3>
        <span
          className={`badge ${statusColors[agent.status] ?? "badge-neutral"}`}
        >
          {agent.status.charAt(0).toUpperCase() + agent.status.slice(1)}
        </span>
      </div>
      <p
        style={{
          fontSize: "14px",
          color: "var(--muted)",
          marginBottom: "12px",
        }}
      >
        {agent.description}
      </p>
      <div
        style={{
          fontSize: "13px",
          color: "var(--muted)",
          marginBottom: "12px",
        }}
      >
        {agent.metrics.label}:{" "}
        <span style={{ fontWeight: "600", color: "var(--foreground)" }}>
          {agent.metrics.primary}
        </span>
        {agent.metrics.secondary != null && (
          <>
            {" / "}
            <span style={{ fontWeight: "600", color: "var(--foreground)" }}>
              {agent.metrics.secondary}
            </span>
          </>
        )}
      </div>
      <div style={{ fontSize: "12px", color: "var(--muted)" }}>
        Last: {agent.lastActivity}
      </div>
    </div>
  );
}
