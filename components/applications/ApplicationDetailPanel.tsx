import type { Application } from "@/app/applications/page";

const STATUS_LABELS: Record<string, string> = {
  applied: "Applied",
  shortlisted: "Shortlisted",
  rejected: "Rejected",
  under_review: "Under Review",
  awaiting_response: "Awaiting Response",
};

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

interface ApplicationDetailPanelProps {
  application: Application;
  onClose: () => void;
}

export default function ApplicationDetailPanel({
  application,
  onClose,
}: ApplicationDetailPanelProps) {
  const bd = application.matchBreakdown;
  const metrics = [
    { label: "Experience", pct: bd.experience },
    { label: "Skills", pct: bd.skills },
    { label: "Education", pct: bd.education },
    { label: "Location", pct: bd.location },
  ];

  const statusLabel = STATUS_LABELS[application.status] || application.status;
  const statusColors =
    STATUS_COLORS[application.status] || STATUS_COLORS.applied;

  return (
    <div
      style={{
        position: "fixed",
        inset: 0,
        zIndex: 50,
        display: "flex",
        justifyContent: "flex-end",
      }}
    >
      {/* Backdrop */}
      <div
        onClick={onClose}
        style={{
          position: "absolute",
          inset: 0,
          background: "rgba(15,23,42,0.45)",
        }}
      />

      {/* Panel */}
      <div
        style={{
          position: "relative",
          width: "min(520px, 100%)",
          maxHeight: "100vh",
          overflowY: "auto",
          background: "var(--surface)",
          borderLeft: "1px solid var(--border)",
          boxShadow: "-8px 0 30px rgba(0,0,0,0.15)",
          animation: "slideIn 0.2s ease-out",
        }}
      >
        <div style={{ padding: "24px" }}>
          {/* Header */}
          <div
            style={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: "flex-start",
              marginBottom: "20px",
            }}
          >
            <div>
              <h2
                style={{
                  fontSize: "20px",
                  fontWeight: "700",
                  margin: 0,
                  marginBottom: "4px",
                }}
              >
                {application.job.title}
              </h2>
              <p style={{ color: "var(--muted)", fontSize: "14px", margin: 0 }}>
                {application.job.company} · {application.job.location}
              </p>
              <p
                style={{
                  color: "var(--muted)",
                  fontSize: "13px",
                  margin: "4px 0 0",
                }}
              >
                Applied via {application.portal} on{" "}
                {new Date(application.appliedOn).toLocaleDateString("en-US", {
                  month: "short",
                  day: "numeric",
                  year: "numeric",
                })}
              </p>
            </div>
            <button
              onClick={onClose}
              style={{
                background: "transparent",
                border: "1px solid var(--border)",
                borderRadius: "8px",
                padding: "6px 10px",
                cursor: "pointer",
                color: "var(--muted)",
                fontSize: "13px",
                fontWeight: "500",
              }}
            >
              ✕
            </button>
          </div>

          {/* Status & Match Score */}
          <div
            style={{
              display: "flex",
              gap: "12px",
              alignItems: "center",
              marginBottom: "24px",
              flexWrap: "wrap",
            }}
          >
            <span
              style={{
                display: "inline-block",
                padding: "4px 12px",
                borderRadius: "20px",
                fontSize: "13px",
                fontWeight: "600",
                background: statusColors.bg,
                color: statusColors.text,
                border: `1px solid ${statusColors.border}`,
                textTransform: "capitalize",
              }}
            >
              {statusLabel}
            </span>
            <span
              style={{
                fontSize: "13px",
                fontWeight: "600",
                color:
                  application.matchScore >= 80
                    ? "var(--success)"
                    : application.matchScore >= 60
                      ? "#b45309"
                      : "var(--danger)",
              }}
            >
              {application.matchScore}% match
            </span>
          </div>

          {/* Match Score Breakdown */}
          <div
            style={{
              background: "var(--bg)",
              border: "1px solid var(--border)",
              borderRadius: "10px",
              padding: "16px",
              marginBottom: "20px",
            }}
          >
            <h3
              style={{
                fontSize: "14px",
                fontWeight: "600",
                margin: "0 0 12px",
                color: "var(--foreground)",
              }}
            >
              Match Score Breakdown
            </h3>
            <div
              style={{ display: "flex", flexDirection: "column", gap: "10px" }}
            >
              {metrics.map((m) => {
                const barColor =
                  m.pct >= 80
                    ? "var(--success)"
                    : m.pct >= 60
                      ? "#f59e0b"
                      : "var(--danger)";
                return (
                  <div
                    key={m.label}
                    style={{
                      display: "flex",
                      alignItems: "center",
                      gap: "10px",
                    }}
                  >
                    <span
                      style={{
                        fontSize: "12px",
                        color: "var(--muted)",
                        width: "80px",
                        textTransform: "capitalize",
                      }}
                    >
                      {m.label}
                    </span>
                    <div
                      style={{
                        flex: 1,
                        height: "8px",
                        borderRadius: "4px",
                        background: "var(--border)",
                        overflow: "hidden",
                      }}
                    >
                      <div
                        style={{
                          width: `${m.pct}%`,
                          height: "100%",
                          borderRadius: "4px",
                          background: barColor,
                          transition: "width 0.3s ease",
                        }}
                      />
                    </div>
                    <span
                      style={{
                        fontSize: "12px",
                        fontWeight: "600",
                        color: "var(--foreground)",
                        width: "36px",
                        textAlign: "right",
                      }}
                    >
                      {m.pct}%
                    </span>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Resume & Cover Letter */}
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "1fr 1fr",
              gap: "12px",
              marginBottom: "20px",
            }}
          >
            <div
              style={{
                background: "var(--bg)",
                border: "1px solid var(--border)",
                borderRadius: "10px",
                padding: "14px",
              }}
            >
              <h3
                style={{
                  fontSize: "13px",
                  fontWeight: "600",
                  margin: "0 0 6px",
                  color: "var(--foreground)",
                }}
              >
                Resume
              </h3>
              <a
                href={application.resumeUrl}
                style={{
                  fontSize: "12px",
                  color: "var(--primary, #2563eb)",
                  textDecoration: "none",
                  wordBreak: "break-all",
                }}
              >
                {application.resumeUrl}
              </a>
            </div>
            <div
              style={{
                background: "var(--bg)",
                border: "1px solid var(--border)",
                borderRadius: "10px",
                padding: "14px",
              }}
            >
              <h3
                style={{
                  fontSize: "13px",
                  fontWeight: "600",
                  margin: "0 0 6px",
                  color: "var(--foreground)",
                }}
              >
                Cover Letter
              </h3>
              <p
                style={{
                  fontSize: "12px",
                  color: "var(--muted)",
                  margin: 0,
                  maxHeight: "80px",
                  overflow: "hidden",
                  textOverflow: "ellipsis",
                  display: "-webkit-box",
                  WebkitLineClamp: 3,
                  WebkitBoxOrient: "vertical",
                }}
              >
                {application.coverLetter || "Not provided"}
              </p>
            </div>
          </div>

          {/* Q&A Log */}
          {application.qaLog.length > 0 && (
            <div
              style={{
                background: "var(--bg)",
                border: "1px solid var(--border)",
                borderRadius: "10px",
                padding: "16px",
                marginBottom: "20px",
              }}
            >
              <h3
                style={{
                  fontSize: "14px",
                  fontWeight: "600",
                  margin: "0 0 10px",
                  color: "var(--foreground)",
                }}
              >
                Q&amp;A Log
              </h3>
              <div
                style={{ display: "flex", flexDirection: "column", gap: "8px" }}
              >
                {application.qaLog.map((qa, idx) => (
                  <div
                    key={idx}
                    style={{
                      background: "var(--surface)",
                      border: "1px solid var(--border)",
                      borderRadius: "8px",
                      padding: "10px",
                    }}
                  >
                    <p
                      style={{
                        fontSize: "12px",
                        fontWeight: "600",
                        color: "var(--foreground)",
                        margin: "0 0 2px",
                      }}
                    >
                      Q: {qa.question}
                    </p>
                    <p
                      style={{
                        fontSize: "12px",
                        color: "var(--muted)",
                        margin: 0,
                      }}
                    >
                      A: {qa.answer}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Timeline */}
          <div
            style={{
              background: "var(--bg)",
              border: "1px solid var(--border)",
              borderRadius: "10px",
              padding: "16px",
              marginBottom: "20px",
            }}
          >
            <h3
              style={{
                fontSize: "14px",
                fontWeight: "600",
                margin: "0 0 10px",
                color: "var(--foreground)",
              }}
            >
              Timeline
            </h3>
            <div
              style={{
                display: "flex",
                alignItems: "center",
                gap: "0",
                overflowX: "auto",
                paddingBottom: "4px",
              }}
            >
              {application.timeline.map((event, idx) => (
                <div
                  key={idx}
                  style={{
                    display: "flex",
                    alignItems: "center",
                    gap: "10px",
                    flex: "1 1 auto",
                    minWidth: "100px",
                  }}
                >
                  <div
                    style={{
                      display: "flex",
                      flexDirection: "column",
                      alignItems: "center",
                      gap: "4px",
                      width: "100%",
                    }}
                  >
                    <div
                      style={{
                        width: "10px",
                        height: "10px",
                        borderRadius: "50%",
                        background: "var(--primary, #2563eb)",
                        flexShrink: 0,
                      }}
                    />
                    {idx < application.timeline.length - 1 && (
                      <div
                        style={{
                          flex: 1,
                          height: "2px",
                          background: "var(--border)",
                          width: "100%",
                          marginTop: "2px",
                        }}
                      />
                    )}
                    <span
                      style={{
                        fontSize: "11px",
                        fontWeight: "600",
                        color: "var(--foreground)",
                        textAlign: "center",
                        lineHeight: 1.2,
                      }}
                    >
                      {event.label}
                    </span>
                    <span
                      style={{
                        fontSize: "10px",
                        color: "var(--muted)",
                        whiteSpace: "nowrap",
                      }}
                    >
                      {new Date(event.date).toLocaleDateString("en-US", {
                        month: "short",
                        day: "numeric",
                      })}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Notes */}
          <div
            style={{
              background: "var(--bg)",
              border: "1px solid var(--border)",
              borderRadius: "10px",
              padding: "16px",
            }}
          >
            <h3
              style={{
                fontSize: "14px",
                fontWeight: "600",
                margin: "0 0 8px",
                color: "var(--foreground)",
              }}
            >
              Notes
            </h3>
            {application.notes ? (
              <p
                style={{
                  fontSize: "13px",
                  color: "var(--foreground)",
                  margin: 0,
                }}
              >
                {application.notes}
              </p>
            ) : (
              <p style={{ fontSize: "13px", color: "var(--muted)", margin: 0 }}>
                No notes for this application.
              </p>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
