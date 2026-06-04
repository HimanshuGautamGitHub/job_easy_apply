"use client";

import { useState } from "react";
import Link from "next/link";

interface PendingQuestion {
  id: string;
  applicationId: string;
  portal: string;
  jobTitle: string;
  company: string;
  question: string;
  suggestedAnswer: string | null;
  pausedAt: string;
  status: string;
}

const MOCK_QUESTIONS: PendingQuestion[] = [
  {
    id: "pq-1",
    applicationId: "app-001",
    portal: "LinkedIn",
    jobTitle: "Senior Product Engineer",
    company: "TechCorp India",
    question:
      "How many years of experience do you have with distributed systems and microservices architecture?",
    suggestedAnswer:
      "I have 6+ years of experience designing and operating distributed microservices systems at scale, including event-driven architectures using Kafka and service mesh patterns.",
    pausedAt: new Date(Date.now() - 1000 * 60 * 12).toISOString(),
    status: "interrupted",
  },
  {
    id: "pq-2",
    applicationId: "app-002",
    portal: "Naukri",
    jobTitle: "Full Stack Developer",
    company: "Cloudnine Infotech",
    question: "What is your expected CTC and notice period?",
    suggestedAnswer:
      "Expected CTC: ₹22–26 LPA. Notice period: 30 days (negotiable to immediate).",
    pausedAt: new Date(Date.now() - 1000 * 60 * 47).toISOString(),
    status: "interrupted",
  },
  {
    id: "pq-3",
    applicationId: "app-003",
    portal: "LinkedIn",
    jobTitle: "Backend Engineer",
    company: "Finova Pay",
    question:
      "Are you comfortable working in a hybrid model (3 days office, 2 days remote) from Bengaluru?",
    suggestedAnswer:
      "Yes, I am available for a hybrid work model from Bengaluru.",
    pausedAt: new Date(Date.now() - 1000 * 60 * 3).toISOString(),
    status: "interrupted",
  },
];

function formatSLA(pausedAt: string): string {
  const diffMs = Date.now() - new Date(pausedAt).getTime();
  const mins = Math.floor(diffMs / 60000);
  if (mins < 60) return `${mins}m ago`;
  const hrs = Math.floor(mins / 60);
  const remMins = mins % 60;
  return `${hrs}h ${remMins}m ago`;
}

function slaColor(mins: number): string {
  if (mins < 10) return "var(--success)";
  if (mins < 30) return "var(--warn)";
  return "var(--danger)";
}

export default function QAInbox() {
  const [questions, setQuestions] = useState<PendingQuestion[]>(MOCK_QUESTIONS);
  const [answers, setAnswers] = useState<Record<string, string>>({});
  const [suggestedOverrides, setSuggestedOverrides] = useState<
    Record<string, string>
  >({});
  const [saving, setSaving] = useState<Record<string, boolean>>({});

  const pendingCount = questions.length;

  const handleSuggestedChange = (id: string, value: string) => {
    setSuggestedOverrides((prev) => ({ ...prev, [id]: value }));
  };

  const handleAnswerChange = (id: string, value: string) => {
    setAnswers((prev) => ({ ...prev, [id]: value }));
  };

  const handleSaveAndResume = async (q: PendingQuestion) => {
    setSaving((prev) => ({ ...prev, [q.id]: true }));
    const finalAnswer =
      suggestedOverrides[q.id] ?? q.suggestedAnswer ?? answers[q.id] ?? "";

    setTimeout(() => {
      setQuestions((prev) => prev.filter((x) => x.id !== q.id));
      setSaving((prev) => ({ ...prev, [q.id]: false }));
      console.log(
        `[GraphQL] answerQuestion(applicationId: "${q.applicationId}", answer: "${finalAnswer}")`,
      );
    }, 600);
  };

  const handleSkip = (q: PendingQuestion) => {
    setQuestions((prev) => prev.filter((x) => x.id !== q.id));
    console.log(
      `[GraphQL] skipApplication(applicationId: "${q.applicationId}")`,
    );
  };

  return (
    <div className="app-layout">
      <aside className="sidebar">
        <div className="logo-area">
          <svg
            width="24"
            height="24"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            style={{ color: "var(--accent)" }}
          >
            <path d="M12 2v20M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6" />
          </svg>
          <span className="logo-text">AutoApply</span>
        </div>

        <nav className="flex-col gap-2">
          <Link href="/dashboard" className="nav-item">
            <svg
              width="20"
              height="20"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <rect x="3" y="3" width="7" height="9" />
              <rect x="14" y="3" width="7" height="5" />
              <rect x="14" y="12" width="7" height="9" />
              <rect x="3" y="16" width="7" height="5" />
            </svg>
            <span className="label">Dashboard</span>
          </Link>
          <Link href="/applications" className="nav-item">
            <svg
              width="20"
              height="20"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14" />
              <polyline points="22 4 12 14.01 9 11.01" />
            </svg>
            <span className="label">Applications</span>
          </Link>
          <Link href="/qa-inbox" className="nav-item active">
            <svg
              width="20"
              height="20"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" />
            </svg>
            <span className="label">Q&amp;A Inbox</span>
          </Link>
          <Link href="/profile" className="nav-item">
            <svg
              width="20"
              height="20"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" />
              <circle cx="12" cy="7" r="4" />
            </svg>
            <span className="label">Profile &amp; Settings</span>
          </Link>
        </nav>
      </aside>

      <main className="main-content">
        <header className="flex justify-between items-center mb-6">
          <h1 style={{ fontSize: "28px", fontWeight: 700 }}>Q&amp;A Inbox</h1>
          {pendingCount > 0 && (
            <span
              className="badge badge-danger"
              style={{ fontSize: "13px", padding: "6px 14px" }}
            >
              {pendingCount} pending
            </span>
          )}
        </header>

        {pendingCount > 0 && (
          <div
            style={{
              background:
                "color-mix(in oklch, var(--warn) 12%, var(--surface))",
              border: "1px solid var(--warn)",
              borderRadius: "10px",
              padding: "14px 20px",
              marginBottom: "24px",
              display: "flex",
              alignItems: "center",
              gap: "12px",
            }}
          >
            <svg
              width="20"
              height="20"
              viewBox="0 0 24 24"
              fill="none"
              stroke="var(--warn)"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              style={{ flexShrink: 0 }}
            >
              <circle cx="12" cy="12" r="10" />
              <line x1="12" y1="8" x2="12" y2="12" />
              <line x1="12" y1="16" x2="12.01" y2="16" />
            </svg>
            <span style={{ fontSize: "15px", fontWeight: 500 }}>
              Agent paused — {pendingCount} question
              {pendingCount > 1 ? "s" : ""} need your answer
            </span>
          </div>
        )}

        {questions.length === 0 ? (
          <div
            style={{
              background: "var(--surface)",
              border: "1px solid var(--border)",
              borderRadius: "12px",
              padding: "64px 24px",
              textAlign: "center",
            }}
          >
            <svg
              width="48"
              height="48"
              viewBox="0 0 24 24"
              fill="none"
              stroke="var(--muted)"
              strokeWidth="1.5"
              strokeLinecap="round"
              strokeLinejoin="round"
              style={{ marginBottom: "16px", opacity: 0.6 }}
            >
              <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14" />
              <polyline points="22 4 12 14.01 9 11.01" />
            </svg>
            <p className="color-muted" style={{ fontSize: "16px" }}>
              All caught up! No pending questions right now.
            </p>
          </div>
        ) : (
          <div className="flex-col gap-4">
            {questions.map((q) => {
              const pausedMins = Math.floor(
                (Date.now() - new Date(q.pausedAt).getTime()) / 60000,
              );
              const color = slaColor(pausedMins);
              const effectiveSuggested =
                suggestedOverrides[q.id] ?? q.suggestedAnswer ?? "";
              const effectiveAnswer = answers[q.id] ?? "";

              return (
                <div
                  key={q.id}
                  style={{
                    background: "var(--surface)",
                    border: "1px solid var(--border)",
                    borderRadius: "12px",
                    padding: "24px",
                    display: "flex",
                    flexDirection: "column",
                    gap: "16px",
                  }}
                >
                  <div
                    className="flex"
                    style={{
                      justifyContent: "space-between",
                      alignItems: "flex-start",
                      gap: "12px",
                      flexWrap: "wrap",
                    }}
                  >
                    <div className="flex-col gap-1">
                      <div
                        className="flex"
                        style={{
                          gap: "8px",
                          alignItems: "center",
                          flexWrap: "wrap",
                        }}
                      >
                        <span
                          className="badge badge-accent"
                          style={{ fontSize: "12px" }}
                        >
                          {q.portal}
                        </span>
                        <span
                          style={{ fontSize: "14px", color: "var(--muted)" }}
                        >
                          at
                        </span>
                        <span
                          style={{
                            fontSize: "14px",
                            fontWeight: 600,
                            color: "var(--foreground)",
                          }}
                        >
                          {q.company}
                        </span>
                      </div>
                      <span
                        style={{
                          fontSize: "15px",
                          fontWeight: 600,
                          color: "var(--foreground)",
                        }}
                      >
                        {q.jobTitle}
                      </span>
                    </div>

                    <div
                      className="flex"
                      style={{
                        gap: "6px",
                        alignItems: "center",
                        flexShrink: 0,
                      }}
                    >
                      <svg
                        width="14"
                        height="14"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke={color}
                        strokeWidth="2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      >
                        <circle cx="12" cy="12" r="10" />
                        <polyline points="12 6 12 12 16 14" />
                      </svg>
                      <span
                        style={{
                          fontSize: "12px",
                          color,
                          fontWeight: 600,
                          whiteSpace: "nowrap",
                        }}
                      >
                        Paused {formatSLA(q.pausedAt)}
                      </span>
                    </div>
                  </div>

                  <div
                    style={{
                      background: "var(--bg)",
                      border: "1px solid var(--border)",
                      borderRadius: "8px",
                      padding: "14px 16px",
                    }}
                  >
                    <div
                      style={{
                        fontSize: "11px",
                        fontWeight: 600,
                        color: "var(--muted)",
                        textTransform: "uppercase",
                        letterSpacing: "0.06em",
                        marginBottom: "6px",
                      }}
                    >
                      Question from form
                    </div>
                    <p
                      style={{
                        fontSize: "15px",
                        color: "var(--foreground)",
                        lineHeight: 1.5,
                      }}
                    >
                      {q.question}
                    </p>
                  </div>

                  {q.suggestedAnswer !== null && (
                    <div className="flex-col gap-2">
                      <div
                        style={{
                          fontSize: "11px",
                          fontWeight: 600,
                          color: "var(--muted)",
                          textTransform: "uppercase",
                          letterSpacing: "0.06em",
                        }}
                      >
                        AI Suggested Answer{" "}
                        <span
                          style={{
                            fontWeight: 400,
                            textTransform: "none",
                            letterSpacing: 0,
                            fontSize: "11px",
                          }}
                        >
                          (editable)
                        </span>
                      </div>
                      <textarea
                        value={effectiveSuggested}
                        onChange={(e) =>
                          handleSuggestedChange(q.id, e.target.value)
                        }
                        rows={3}
                        style={{
                          width: "100%",
                          background:
                            "color-mix(in oklch, var(--accent) 5%, var(--surface))",
                          border: "1px solid var(--border)",
                          borderRadius: "8px",
                          padding: "12px 14px",
                          fontSize: "14px",
                          color: "var(--foreground)",
                          fontFamily: "var(--font-body)",
                          resize: "vertical",
                          outline: "none",
                          lineHeight: 1.5,
                        }}
                      />
                    </div>
                  )}

                  <div className="flex-col gap-2">
                    <label
                      htmlFor={`answer-${q.id}`}
                      style={{
                        fontSize: "11px",
                        fontWeight: 600,
                        color: "var(--muted)",
                        textTransform: "uppercase",
                        letterSpacing: "0.06em",
                      }}
                    >
                      Your Answer
                    </label>
                    <textarea
                      id={`answer-${q.id}`}
                      value={effectiveAnswer}
                      onChange={(e) => handleAnswerChange(q.id, e.target.value)}
                      placeholder="Type your answer here…"
                      rows={3}
                      style={{
                        width: "100%",
                        background: "var(--surface)",
                        border: "1px solid var(--border)",
                        borderRadius: "8px",
                        padding: "12px 14px",
                        fontSize: "14px",
                        color: "var(--foreground)",
                        fontFamily: "var(--font-body)",
                        resize: "vertical",
                        outline: "none",
                        lineHeight: 1.5,
                      }}
                    />
                  </div>

                  <div
                    className="flex"
                    style={{ gap: "12px", flexWrap: "wrap", marginTop: "4px" }}
                  >
                    <button
                      className="btn-primary"
                      onClick={() => handleSaveAndResume(q)}
                      disabled={saving[q.id]}
                      style={{
                        opacity: saving[q.id] ? 0.7 : 1,
                        cursor: saving[q.id] ? "not-allowed" : "pointer",
                      }}
                    >
                      {saving[q.id] ? "Saving…" : "Save &amp; Resume Agent"}
                    </button>

                    <button
                      className="btn-secondary"
                      onClick={() => handleSkip(q)}
                      style={{
                        color: "var(--danger)",
                        borderColor:
                          "color-mix(in oklch, var(--danger) 40%, var(--border))",
                      }}
                    >
                      Skip this Application
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </main>
    </div>
  );
}
