'use client';

import { useState, useEffect } from 'react';
import { useLazyQuery, useMutation } from '@apollo/client/react';
import { Sidebar } from '@/components/layout/Sidebar';
import { AuthGuard } from '@/components/auth/AuthGuard';
import {
  GET_APPLICATIONS,
  GET_AGENT_INTERRUPTS,
  EXPORT_APPLICATIONS_CSV,
} from '@/lib/graphql/queries/applications';
import {
  ANSWER_INTERRUPT,
  SKIP_APPLICATION,
} from '@/lib/graphql/mutations/applications';
import type {
  GetApplicationsResponse,
  GetAgentInterruptsResponse,
  AnswerInterruptResponse,
  SkipApplicationResponse,
  ExportApplicationsCSVResponse,
  Application,
  AgentInterrupt,
} from '@/lib/graphql/types';

// Helper to get userId from localStorage (temporary until proper auth)
const getUserId = (): string => {
  if (typeof window === 'undefined') return '';
  return localStorage.getItem('userId') || '';
};

// Helper to format timestamp
const formatTimestamp = (timestamp: string): string => {
  const date = new Date(timestamp);
  const now = new Date();
  const diffMs = now.getTime() - date.getTime();
  const diffMins = Math.floor(diffMs / 60000);
  const diffHours = Math.floor(diffMs / 3600000);
  const diffDays = Math.floor(diffMs / 86400000);

  if (diffMins < 1) return 'just now';
  if (diffMins < 60) return `${diffMins}m ago`;
  if (diffHours < 24) return `${diffHours}h ago`;
  return `${diffDays}d ago`;
};

export default function ApplicationsPage() {
  return (
    <AuthGuard>
      <ApplicationsPageContent />
    </AuthGuard>
  );
}

function ApplicationsPageContent() {
  const [answers, setAnswers] = useState<Record<string, string>>({});
  const [applications, setApplications] = useState<Application[]>([]);
  const [interrupts, setInterrupts] = useState<AgentInterrupt[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  // GraphQL queries
  const [fetchApplications, { loading: loadingApps }] =
    useLazyQuery<GetApplicationsResponse>(GET_APPLICATIONS);
  const [fetchInterrupts, { loading: loadingInterrupts }] =
    useLazyQuery<GetAgentInterruptsResponse>(GET_AGENT_INTERRUPTS);
  const [exportCSV, { loading: exportingCSV }] =
    useLazyQuery<ExportApplicationsCSVResponse>(EXPORT_APPLICATIONS_CSV);

  // GraphQL mutations
  const [answerInterruptMutation, { loading: answeringInterrupt }] =
    useMutation<AnswerInterruptResponse>(ANSWER_INTERRUPT);
  const [skipApplicationMutation, { loading: skippingApplication }] =
    useMutation<SkipApplicationResponse>(SKIP_APPLICATION);

  // Fetch data on mount
  useEffect(() => {
    const loadData = async () => {
      const userId = getUserId();
      if (!userId) {
        setError('Please log in to view applications');
        setLoading(false);
        return;
      }

      try {
        setLoading(true);
        setError(null);

        // Fetch applications and interrupts in parallel
        const [appsResult, interruptsResult] = await Promise.all([
          fetchApplications({
            variables: { userId, input: { limit: 100, offset: 0 } },
          }),
          fetchInterrupts({ variables: { userId } }),
        ]);

        if (appsResult.data?.getApplications) {
          setApplications(appsResult.data.getApplications.applications);
        }

        if (interruptsResult.data?.getAgentInterrupts) {
          setInterrupts(interruptsResult.data.getAgentInterrupts);
          // Pre-populate answers with existing answers
          const existingAnswers: Record<string, string> = {};
          interruptsResult.data.getAgentInterrupts.forEach((interrupt) => {
            if (interrupt.answer) {
              existingAnswers[interrupt.id] = interrupt.answer;
            }
          });
          setAnswers(existingAnswers);
        }
      } catch (err) {
        setError(
          err instanceof Error ? err.message : 'Failed to load data'
        );
      } finally {
        setLoading(false);
      }
    };

    loadData();
  }, [fetchApplications, fetchInterrupts]);

  // Handle answer and resume
  const handleAnswerInterrupt = async (interruptId: string) => {
    const answer = answers[interruptId];
    if (!answer?.trim()) {
      alert('Please provide an answer');
      return;
    }

    try {
      const result = await answerInterruptMutation({
        variables: {
          input: {
            interruptId,
            answer: answer.trim(),
          },
        },
      });

      if (result.data?.answerInterrupt.success) {
        // Remove interrupt from list
        setInterrupts((prev) => prev.filter((i) => i.id !== interruptId));
        alert('Answer saved! Agent will resume the application.');
      } else {
        alert(
          result.data?.answerInterrupt.message || 'Failed to save answer'
        );
      }
    } catch (err) {
      alert(err instanceof Error ? err.message : 'Failed to save answer');
    }
  };

  // Handle skip job
  const handleSkipJob = async (interruptId: string) => {
    const interrupt = interrupts.find((i) => i.id === interruptId);
    if (!interrupt) return;

    if (!confirm('Are you sure you want to skip this job?')) {
      return;
    }

    try {
      const result = await skipApplicationMutation({
        variables: {
          applicationId: interrupt.applicationId,
        },
      });

      if (result.data?.skipApplication.success) {
        // Remove interrupt from list
        setInterrupts((prev) => prev.filter((i) => i.id !== interruptId));
        // Update application status in the list
        setApplications((prev) =>
          prev.map((app) =>
            app.id === interrupt.applicationId
              ? { ...app, status: 'skipped' }
              : app
          )
        );
        alert('Job skipped successfully');
      } else {
        alert(
          result.data?.skipApplication.message || 'Failed to skip job'
        );
      }
    } catch (err) {
      alert(err instanceof Error ? err.message : 'Failed to skip job');
    }
  };

  // Handle CSV export
  const handleExportCSV = async () => {
    const userId = getUserId();
    if (!userId) return;

    try {
      const result = await exportCSV({ variables: { userId } });
      if (result.data?.exportApplicationsCSV) {
        // Create a download link
        const csvContent = result.data.exportApplicationsCSV;
        const blob = new Blob([csvContent], { type: 'text/csv' });
        const url = window.URL.createObjectURL(blob);
        const link = document.createElement('a');
        link.href = url;
        link.download = `applications-${new Date().toISOString()}.csv`;
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
        window.URL.revokeObjectURL(url);
      }
    } catch (err) {
      alert(err instanceof Error ? err.message : 'Failed to export CSV');
    }
  };

  const getStatusColor = (status: string) => {
    switch (status.toLowerCase()) {
      case 'applied':
      case 'submitted':
        return '#16a34a';
      case 'paused':
      case 'interrupted':
        return '#ca8a04';
      case 'scouted':
      case 'pending':
        return '#6b7280';
      case 'shortlisted':
        return '#6366f1';
      case 'skipped':
      case 'rejected':
        return '#ef4444';
      default:
        return '#6b7280';
    }
  };

  const getStatusBackground = (status: string) => {
    switch (status.toLowerCase()) {
      case 'applied':
      case 'submitted':
        return 'color-mix(in oklch, #16a34a 10%, transparent)';
      case 'paused':
      case 'interrupted':
        return 'color-mix(in oklch, #ca8a04 10%, transparent)';
      case 'scouted':
      case 'pending':
        return 'color-mix(in oklch, #6b7280 10%, transparent)';
      case 'shortlisted':
        return 'color-mix(in oklch, #6366f1 10%, transparent)';
      case 'skipped':
      case 'rejected':
        return 'color-mix(in oklch, #ef4444 10%, transparent)';
      default:
        return 'color-mix(in oklch, #6b7280 10%, transparent)';
    }
  };

  // Loading state
  if (loading || loadingApps || loadingInterrupts) {
    return (
      <div
        style={{
          display: 'flex',
          height: '100vh',
          background: '#f9fafb',
          fontFamily: 'Inter, system-ui, -apple-system, sans-serif',
        }}
      >
        <Sidebar />
        <main
          style={{
            flex: 1,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
          }}
        >
          <div style={{ textAlign: 'center' }}>
            <div
              style={{
                fontSize: '16px',
                color: '#6b7280',
                marginBottom: '8px',
              }}
            >
              Loading applications...
            </div>
          </div>
        </main>
      </div>
    );
  }

  // Error state
  if (error) {
    return (
      <div
        style={{
          display: 'flex',
          height: '100vh',
          background: '#f9fafb',
          fontFamily: 'Inter, system-ui, -apple-system, sans-serif',
        }}
      >
        <Sidebar />
        <main
          style={{
            flex: 1,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
          }}
        >
          <div style={{ textAlign: 'center' }}>
            <div
              style={{
                fontSize: '16px',
                color: '#ef4444',
                marginBottom: '8px',
              }}
            >
              Error: {error}
            </div>
            <button
              onClick={() => window.location.reload()}
              style={{
                marginTop: '16px',
                padding: '8px 16px',
                borderRadius: '8px',
                border: '1px solid #e5e7eb',
                background: '#6366f1',
                color: '#ffffff',
                cursor: 'pointer',
                fontSize: '14px',
              }}
            >
              Retry
            </button>
          </div>
        </main>
      </div>
    );
  }

  return (
    <div
      style={{
        display: 'flex',
        height: '100vh',
        background: '#f9fafb',
        fontFamily: 'Inter, system-ui, -apple-system, sans-serif',
      }}
    >
      <Sidebar />

      <main
        style={{
          flex: 1,
          overflow: 'auto',
          padding: '32px',
        }}
      >
        {/* Split Layout */}
        <div
          style={{
            display: 'flex',
            gap: '24px',
            height: 'calc(100vh - 100px)',
          }}
        >
          {/* LEFT PANEL - Application Tracker Table */}
          <div
            style={{
              flex: 2,
              display: 'flex',
              flexDirection: 'column',
              background: '#ffffff',
              border: '1px solid #e5e7eb',
              borderRadius: '12px',
              overflow: 'hidden',
            }}
          >
            {/* Header */}
            <div
              style={{
                padding: '16px 20px',
                borderBottom: '1px solid #e5e7eb',
                background: '#f9fafb',
                fontWeight: 600,
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
              }}
            >
              <div>Application Tracker</div>
              <button
                onClick={handleExportCSV}
                disabled={exportingCSV}
                style={{
                  padding: '6px 12px',
                  fontSize: '13px',
                  borderRadius: '8px',
                  border: '1px solid #e5e7eb',
                  background: 'transparent',
                  cursor: exportingCSV ? 'not-allowed' : 'pointer',
                  color: '#111827',
                  opacity: exportingCSV ? 0.6 : 1,
                }}
              >
                {exportingCSV ? 'Exporting...' : 'Export CSV'}
              </button>
            </div>

            {/* Table */}
            <div style={{ flex: 1, overflowY: 'auto', padding: 0 }}>
              <table style={{ width: '100%', borderCollapse: 'collapse' }}>
                <thead>
                  <tr>
                    <th
                      style={{
                        padding: '12px 16px',
                        borderBottom: '1px solid #e5e7eb',
                        color: '#6b7280',
                        fontWeight: 500,
                        textAlign: 'left',
                        position: 'sticky',
                        top: 0,
                        background: '#ffffff',
                        fontSize: '14px',
                      }}
                    >
                      Company & Role
                    </th>
                    <th
                      style={{
                        padding: '12px 16px',
                        borderBottom: '1px solid #e5e7eb',
                        color: '#6b7280',
                        fontWeight: 500,
                        textAlign: 'left',
                        position: 'sticky',
                        top: 0,
                        background: '#ffffff',
                        fontSize: '14px',
                      }}
                    >
                      Portal
                    </th>
                    <th
                      style={{
                        padding: '12px 16px',
                        borderBottom: '1px solid #e5e7eb',
                        color: '#6b7280',
                        fontWeight: 500,
                        textAlign: 'left',
                        position: 'sticky',
                        top: 0,
                        background: '#ffffff',
                        fontSize: '14px',
                      }}
                    >
                      Match
                    </th>
                    <th
                      style={{
                        padding: '12px 16px',
                        borderBottom: '1px solid #e5e7eb',
                        color: '#6b7280',
                        fontWeight: 500,
                        textAlign: 'left',
                        position: 'sticky',
                        top: 0,
                        background: '#ffffff',
                        fontSize: '14px',
                      }}
                    >
                      Status
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {applications.length === 0 ? (
                    <tr>
                      <td
                        colSpan={4}
                        style={{
                          padding: '32px',
                          textAlign: 'center',
                          color: '#6b7280',
                        }}
                      >
                        No applications yet. The AI agent will start applying
                        once jobs are discovered.
                      </td>
                    </tr>
                  ) : (
                    applications.map((app) => (
                      <tr
                        key={app.id}
                        style={{
                          cursor: 'pointer',
                        }}
                        onMouseEnter={(e) => {
                          e.currentTarget.style.background = '#f9fafb';
                        }}
                        onMouseLeave={(e) => {
                          e.currentTarget.style.background = 'transparent';
                        }}
                      >
                        <td
                          style={{
                            padding: '16px',
                            borderBottom: '1px solid #e5e7eb',
                            fontSize: '14px',
                          }}
                        >
                          <strong>{app.job.company}</strong>
                          <br />
                          <span style={{ color: '#6b7280' }}>
                            {app.job.title}
                          </span>
                        </td>
                        <td
                          style={{
                            padding: '16px',
                            borderBottom: '1px solid #e5e7eb',
                            fontSize: '14px',
                          }}
                        >
                          {app.job.portal}
                        </td>
                        <td
                          style={{
                            padding: '16px',
                            borderBottom: '1px solid #e5e7eb',
                            fontSize: '14px',
                          }}
                        >
                          <span
                            style={{
                              display: 'inline-block',
                              padding: '4px 10px',
                              borderRadius: '6px',
                              background:
                                app.matchScore >= 90
                                  ? 'color-mix(in oklch, #16a34a 10%, transparent)'
                                  : app.matchScore >= 80
                                    ? 'color-mix(in oklch, #16a34a 10%, transparent)'
                                    : 'color-mix(in oklch, #6366f1 10%, transparent)',
                              color:
                                app.matchScore >= 90
                                  ? '#16a34a'
                                  : app.matchScore >= 80
                                    ? '#16a34a'
                                    : '#6366f1',
                              fontSize: '13px',
                              fontWeight: 500,
                            }}
                          >
                            {app.matchScore}%
                          </span>
                        </td>
                        <td
                          style={{
                            padding: '16px',
                            borderBottom: '1px solid #e5e7eb',
                            fontSize: '14px',
                          }}
                        >
                          <span
                            style={{
                              display: 'inline-block',
                              padding: '4px 10px',
                              borderRadius: '6px',
                              background: getStatusBackground(app.status),
                              color: getStatusColor(app.status),
                              fontSize: '13px',
                              fontWeight: 500,
                              textTransform: 'capitalize',
                            }}
                          >
                            {app.status}
                          </span>
                        </td>
                      </tr>
                    ))
                  )}
                </tbody>
              </table>
            </div>
          </div>

          {/* RIGHT PANEL - Agent Interrupts */}
          <div
            style={{
              flex: 1,
              background: '#ffffff',
              border: '1px solid #e5e7eb',
              borderRadius: '12px',
              display: 'flex',
              flexDirection: 'column',
              overflow: 'hidden',
            }}
          >
            {/* Header */}
            <div
              style={{
                padding: '16px 20px',
                borderBottom: '1px solid #e5e7eb',
                background: '#f9fafb',
                fontWeight: 600,
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
              }}
            >
              <div>Agent Interrupts</div>
              <span
                style={{
                  display: 'inline-block',
                  padding: '4px 10px',
                  borderRadius: '6px',
                  background: 'color-mix(in oklch, #ca8a04 10%, transparent)',
                  color: '#ca8a04',
                  fontSize: '13px',
                  fontWeight: 500,
                }}
              >
                {interrupts.length} Pending
              </span>
            </div>

            {/* Content */}
            <div style={{ flex: 1, overflowY: 'auto', padding: '20px' }}>
              {interrupts.length === 0 ? (
                <div
                  style={{
                    textAlign: 'center',
                    padding: '32px',
                    color: '#6b7280',
                  }}
                >
                  No pending questions. The agent is working smoothly!
                </div>
              ) : (
                interrupts.map((interrupt) => {
                  const appData =
                    typeof interrupt.application === 'object' &&
                    interrupt.application !== null
                      ? (interrupt.application as {
                          company?: string;
                          role?: string;
                          portal?: string;
                        })
                      : null;

                  return (
                    <div
                      key={interrupt.id}
                      style={{
                        background: '#f9fafb',
                        border: '1px solid #e5e7eb',
                        borderRadius: '8px',
                        padding: '16px',
                        marginBottom: '16px',
                      }}
                    >
                      <div
                        style={{
                          fontWeight: 600,
                          marginBottom: '4px',
                          display: 'flex',
                          justifyContent: 'space-between',
                        }}
                      >
                        <span>
                          {appData?.company || 'Unknown Company'}
                        </span>
                        <span
                          style={{
                            fontSize: '12px',
                            fontWeight: 'normal',
                            color: '#6b7280',
                          }}
                        >
                          {formatTimestamp(interrupt.createdAt)}
                        </span>
                      </div>
                      <div style={{ fontSize: '13px', color: '#6b7280' }}>
                        {appData?.role || 'Unknown Role'} •{' '}
                        {appData?.portal || 'Unknown Portal'}
                      </div>
                      <div
                        style={{
                          fontSize: '15px',
                          margin: '12px 0',
                          color: '#111827',
                        }}
                      >
                        "{interrupt.question}"
                      </div>
                      <input
                        type="text"
                        value={answers[interrupt.id] || ''}
                        onChange={(e) =>
                          setAnswers({
                            ...answers,
                            [interrupt.id]: e.target.value,
                          })
                        }
                        placeholder="Type your answer..."
                        style={{
                          width: '100%',
                          padding: '10px 12px',
                          border: '1px solid #e5e7eb',
                          borderRadius: '8px',
                          fontFamily: 'inherit',
                          marginBottom: '12px',
                          fontSize: '14px',
                        }}
                      />
                      {interrupt.answer && (
                        <div
                          style={{
                            fontSize: '11px',
                            color: '#6b7280',
                            marginBottom: '12px',
                          }}
                        >
                          Previous answer saved
                        </div>
                      )}
                      <div style={{ display: 'flex', gap: '8px' }}>
                        <button
                          onClick={() => handleAnswerInterrupt(interrupt.id)}
                          disabled={
                            answeringInterrupt || !answers[interrupt.id]?.trim()
                          }
                          style={{
                            flex: 1,
                            padding: '8px',
                            borderRadius: '8px',
                            border: 'none',
                            background:
                              answeringInterrupt || !answers[interrupt.id]?.trim()
                                ? '#9ca3af'
                                : '#6366f1',
                            color: '#ffffff',
                            cursor:
                              answeringInterrupt || !answers[interrupt.id]?.trim()
                                ? 'not-allowed'
                                : 'pointer',
                            fontSize: '14px',
                            fontWeight: 500,
                          }}
                        >
                          {answeringInterrupt
                            ? 'Saving...'
                            : 'Save & Resume'}
                        </button>
                        <button
                          onClick={() => handleSkipJob(interrupt.id)}
                          disabled={skippingApplication}
                          style={{
                            padding: '8px 16px',
                            borderRadius: '8px',
                            border: '1px solid #e5e7eb',
                            background: 'transparent',
                            color: '#111827',
                            cursor: skippingApplication
                              ? 'not-allowed'
                              : 'pointer',
                            fontSize: '14px',
                            opacity: skippingApplication ? 0.6 : 1,
                          }}
                        >
                          {skippingApplication ? 'Skipping...' : 'Skip Job'}
                        </button>
                      </div>
                    </div>
                  );
                })
              )}
            </div>
          </div>
        </div>

        <style jsx>{`
          @media (max-width: 1023px) {
            main > div {
              flex-direction: column !important;
              height: auto !important;
            }
            main > div > div {
              flex: none !important;
              min-height: 400px !important;
            }
          }
        `}</style>
      </main>
    </div>
  );
}
