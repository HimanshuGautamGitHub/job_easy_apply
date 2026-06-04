import type { Application } from "@/app/applications/page";

const STATUS_COLORS: Record<
  string,
  { bg: string; text: string; border: string }
> = {
  applied: {
    bg: "rgba(59,130,246,0.12)",
    text: "var(--primary, #2563eb)",
    border: "rgba(59,130,246,0.25)",
  },
  shortlisted: {
    bg: "rgba(22,163,74,0.12)",
    text: "var(--success, #16a34a)",
    border: "rgba(22,163,74,0.25)",
  },
  rejected: {
    bg: "rgba(220,38,38,0.12)",
    text: "var(--danger, #dc2626)",
    border: "rgba(220,38,38,0.25)",
  },
  under_review: {
    bg: "rgba(245,158,11,0.12)",
    text: "#b45309",
    border: "rgba(245,158,11,0.25)",
  },
  awaiting_response: {
    bg: "rgba(107,114,128,0.12)",
    text: "var(--muted, #6b7280)",
    border: "rgba(107,114,128,0.25)",
  },
};

const STATUS_LABELS: Record<string, string> = {
  applied: "Applied",
  shortlisted: "Shortlisted",
  rejected: "Rejected",
  under_review: "Under Review",
  awaiting_response: "Awaiting Response",
};

interface ApplicationTableProps {
  applications: Application[];
  onRowClick: (app: Application) => void;
  count?: number;
  total?: number;
}

export default function ApplicationTable({
  applications,
  onRowClick,
  count,
  total,
}: ApplicationTableProps) {
  const displayed = count ?? applications.length;
  const overall = total ?? applications.length;

  return (
    <div
      style={{
        background: "var(--surface)",
        border: "1px solid var(--border)",
        borderRadius: "12px",
        overflow: "hidden",
      }}
    >
      <div style={{ overflowX: "auto" }}>
        <table
          style={{
            width: "100%",
            borderCollapse: "collapse",
            fontSize: "14px",
          }}
        >
          <thead>
            <tr
              style={{
                background: "var(--bg)",
                borderBottom: "1px solid var(--border)",
              }}
            >
              {[
                "Company",
                "Role",
                "Portal",
                "Applied On",
                "Match Score",
                "Status",
                "Actions",
              ].map((col) => (
                <th
                  key={col}
                  style={{
                    padding: "12px 16px",
                    textAlign: "left",
                    fontWeight: "600",
                    color: "var(--muted)",
                    fontSize: "12px",
                    textTransform: "uppercase",
                    letterSpacing: "0.05em",
                    whiteSpace: "nowrap",
                  }}
                >
                  {col}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {applications.length === 0 ? (
              <tr>
                <td
                  colSpan={7}
                  style={{
                    padding: "48px 16px",
                    textAlign: "center",
                    color: "var(--muted)",
                  }}
                >
                  No applications match your filters.
                </td>
              </tr>
            ) : (
              applications.map((app) => {
                const colors =
                  STATUS_COLORS[app.status] || STATUS_COLORS.applied;
                const label = STATUS_LABELS[app.status] || app.status;
                return (
                  <tr
                    key={app.id}
                    onClick={() => onRowClick(app)}
                    style={{
                      borderBottom: "1px solid var(--border)",
                      cursor: "pointer",
                      transition: "background 0.15s",
                    }}
                    onMouseEnter={(e) =>
                      (e.currentTarget.style.background =
                        "var(--hover, rgba(0,0,0,0.02))")
                    }
                    onMouseLeave={(e) =>
                      (e.currentTarget.style.background = "transparent")
                    }
                  >
                    <td style={{ padding: "12px 16px", fontWeight: "500" }}>
                      {app.job.company}
                    </td>
                    <td style={{ padding: "12px 16px", color: "var(--muted)" }}>
                      {app.job.title}
                    </td>
                    <td style={{ padding: "12px 16px", color: "var(--muted)" }}>
                      {app.portal}
                    </td>
                    <td
                      style={{
                        padding: "12px 16px",
                        color: "var(--muted)",
                        whiteSpace: "nowrap",
                      }}
                    >
                      {new Date(app.appliedOn).toLocaleDateString("en-US", {
                        month: "short",
                        day: "numeric",
                        year: "numeric",
                      })}
                    </td>
                    <td style={{ padding: "12px 16px" }}>
                      <div
                        style={{
                          display: "flex",
                          alignItems: "center",
                          gap: "8px",
                        }}
                      >
                        <div
                          style={{
                            width: "48px",
                            height: "6px",
                            borderRadius: "3px",
                            background: "var(--border)",
                            overflow: "hidden",
                          }}
                        >
                          <div
                            style={{
                              width: `${app.matchScore}%`,
                              height: "100%",
                              borderRadius: "3px",
                              background:
                                app.matchScore >= 80
                                  ? "var(--success)"
                                  : app.matchScore >= 60
                                    ? "#f59e0b"
                                    : "var(--danger)",
                            }}
                          />
                        </div>
                        <span
                          style={{
                            fontWeight: "600",
                            fontSize: "13px",
                            color:
                              app.matchScore >= 80
                                ? "var(--success)"
                                : app.matchScore >= 60
                                  ? "#b45309"
                                  : "var(--danger)",
                          }}
                        >
                          {app.matchScore}%
                        </span>
                      </div>
                    </td>
                    <td style={{ padding: "12px 16px" }}>
                      <span
                        style={{
                          display: "inline-block",
                          padding: "3px 10px",
                          borderRadius: "20px",
                          fontSize: "12px",
                          fontWeight: "600",
                          background: colors.bg,
                          color: colors.text,
                          border: `1px solid ${colors.border}`,
                          textTransform: "capitalize",
                        }}
                      >
                        {label}
                      </span>
                    </td>
                    <td style={{ padding: "12px 16px" }}>
                      <button
                        onClick={(e) => {
                          e.stopPropagation();
                          onRowClick(app);
                        }}
                        style={{
                          padding: "5px 12px",
                          borderRadius: "6px",
                          border: "1px solid var(--border)",
                          background: "transparent",
                          color: "var(--foreground)",
                          cursor: "pointer",
                          fontSize: "12px",
                          fontWeight: "500",
                        }}
                      >
                        View
                      </button>
                    </td>
                  </tr>
                );
              })
            )}
          </tbody>
        </table>
      </div>
      <div
        style={{
          padding: "10px 16px",
          borderTop: "1px solid var(--border)",
          color: "var(--muted)",
          fontSize: "13px",
        }}
      >
        Showing {displayed} of {overall} applications
      </div>
    </div>
  );
}
