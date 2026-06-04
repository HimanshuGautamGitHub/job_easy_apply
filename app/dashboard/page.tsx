'use client';

import { Sidebar } from '../../components/layout/Sidebar';
import { AuthGuard } from '../../components/auth/AuthGuard';
import { useQuery, useMutation } from '@apollo/client/react';
import {
  GET_DASHBOARD_STATS,
  GET_AGENT_STATUSES,
  GET_ACTIVITY_FEED,
} from '../../lib/graphql/queries/dashboard';
import {
  PAUSE_ALL_AGENTS,
  PAUSE_AGENT,
  RESUME_AGENT,
} from '../../lib/graphql/mutations/dashboard';
import { useAuthStore } from '../../lib/stores/auth.store';
import toast from 'react-hot-toast';

interface AgentStatus {
  id: string;
  agentId: string;
  name: string;
  status: string;
  description: string;
  lastAction: string | null;
  updatedAt: string;
}

interface ActivityFeedItem {
  id: string;
  agentId: string;
  action: string;
  details: string | null;
  timestamp: string;
}

const getStatusColor = (status: string): string => {
  switch (status.toLowerCase()) {
    case 'running':
      return '#10b981';
    case 'paused':
      return '#f59e0b';
    case 'idle':
      return '#6b7280';
    case 'error':
      return '#ef4444';
    default:
      return '#6b7280';
  }
};

const formatTime = (timestamp: string): string => {
  const date = new Date(timestamp);
  return date.toLocaleTimeString('en-US', {
    hour: '2-digit',
    minute: '2-digit',
    hour12: false,
  });
};

export default function DashboardPage() {
  const user = useAuthStore((state) => state.user);
  const userId = user?.id || '';

  const { data: statsData, loading: statsLoading } = useQuery(
    GET_DASHBOARD_STATS,
    {
      variables: { userId },
      skip: !userId,
      pollInterval: 10000,
    },
  );

  const { data: agentsData, loading: agentsLoading } =
    useQuery(GET_AGENT_STATUSES);

  const {
    data: activityData,
    loading: activityLoading,
    refetch: refetchActivity,
  } = useQuery(GET_ACTIVITY_FEED, {
    variables: { userId, limit: 10 },
    skip: !userId,
    pollInterval: 5000,
  });

  const [pauseAllAgents, { loading: pausingAll }] = useMutation(
    PAUSE_ALL_AGENTS,
    {
      onCompleted: () => {
        toast.success('All agents paused successfully');
        refetchActivity();
      },
      onError: (error) => {
        toast.error(`Failed to pause agents: ${error.message}`);
      },
      refetchQueries: [{ query: GET_AGENT_STATUSES }],
    },
  );

  const [pauseAgent] = useMutation(PAUSE_AGENT, {
    onCompleted: () => {
      toast.success('Agent paused');
      refetchActivity();
    },
    onError: (error) => {
      toast.error(`Failed to pause agent: ${error.message}`);
    },
    refetchQueries: [{ query: GET_AGENT_STATUSES }],
  });

  const [resumeAgent] = useMutation(RESUME_AGENT, {
    onCompleted: () => {
      toast.success('Agent resumed');
      refetchActivity();
    },
    onError: (error) => {
      toast.error(`Failed to resume agent: ${error.message}`);
    },
    refetchQueries: [{ query: GET_AGENT_STATUSES }],
  });

  const handlePauseAll = async () => {
    try {
      await pauseAllAgents();
    } catch (error) {
      console.error('Error pausing agents:', error);
    }
  };

  const handleAgentClick = async (agent: AgentStatus) => {
    try {
      if (agent.status.toLowerCase() === 'paused') {
        await resumeAgent({ variables: { input: { agentId: agent.agentId } } });
      } else if (agent.status.toLowerCase() === 'running') {
        await pauseAgent({ variables: { input: { agentId: agent.agentId } } });
      }
    } catch (error) {
      console.error('Error toggling agent:', error);
    }
  };

  const stats = statsData?.getDashboardStats;
  const agents: AgentStatus[] = agentsData?.getAgentStatuses || [];
  const activityFeed: ActivityFeedItem[] = activityData?.getActivityFeed || [];

  const kpiData = stats
    ? [
        {
          label: 'Jobs Scouted Today',
          value: stats.jobsScouted.toString(),
          color: '#111827',
        },
        {
          label: 'Applied',
          value: stats.applied.toString(),
          color: '#111827',
        },
        {
          label: 'Awaiting Input',
          value: stats.awaiting.toString(),
          color: '#f59e0b',
        },
        {
          label: 'Skipped',
          value: stats.skipped.toString(),
          color: '#111827',
        },
        {
          label: 'Avg Match Score',
          value: `${stats.avgMatch}%`,
          color: '#10b981',
        },
      ]
    : [];

  const isLoading = statsLoading || agentsLoading || activityLoading;
  return (
    <AuthGuard>
      <div
        style={{
          display: 'flex',
          minHeight: '100vh',
          background: '#fafafa',
        }}
    >
      <Sidebar />

      <main
        style={{
          flex: 1,
          padding: '32px',
          maxWidth: '1400px',
          margin: '0 auto',
        }}
      >
        {/* Header */}
        <header
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            marginBottom: '32px',
            flexWrap: 'wrap',
            gap: '16px',
          }}
        >
          <div>
            <h1
              style={{
                fontSize: '28px',
                fontWeight: 600,
                color: '#111827',
                margin: 0,
              }}
            >
              Agent Control Center
            </h1>
            <p
              style={{
                color: '#6b7280',
                marginTop: '4px',
                fontSize: '14px',
              }}
            >
              {isLoading ? 'Loading...' : 'Session active. All systems nominal.'}
            </p>
          </div>
          <button
            onClick={handlePauseAll}
            disabled={pausingAll || isLoading}
            style={{
              padding: '10px 20px',
              borderRadius: '8px',
              border: '1px solid #e5e7eb',
              background: pausingAll || isLoading ? '#f3f4f6' : '#ffffff',
              color: pausingAll || isLoading ? '#9ca3af' : '#111827',
              fontSize: '14px',
              fontWeight: 500,
              cursor: pausingAll || isLoading ? 'not-allowed' : 'pointer',
              transition: 'all 0.2s',
            }}
            onMouseOver={(e) => {
              if (!pausingAll && !isLoading) {
                e.currentTarget.style.background = '#f9fafb';
              }
            }}
            onMouseOut={(e) => {
              if (!pausingAll && !isLoading) {
                e.currentTarget.style.background = '#ffffff';
              }
            }}
          >
            {pausingAll ? 'Pausing...' : 'Pause All'}
          </button>
        </header>

        {/* KPI Grid */}
        {isLoading ? (
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(5, 1fr)',
              gap: '16px',
              marginBottom: '32px',
            }}
            className="kpi-grid"
          >
            {[...Array(5)].map((_, i) => (
              <div
                key={i}
                style={{
                  background: '#ffffff',
                  border: '1px solid #e5e7eb',
                  borderRadius: '12px',
                  padding: '16px',
                  minHeight: '80px',
                }}
              >
                <div
                  style={{
                    background: '#f3f4f6',
                    height: '14px',
                    width: '60%',
                    borderRadius: '4px',
                    marginBottom: '12px',
                  }}
                />
                <div
                  style={{
                    background: '#f3f4f6',
                    height: '28px',
                    width: '40%',
                    borderRadius: '4px',
                  }}
                />
              </div>
            ))}
          </div>
        ) : (
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(5, 1fr)',
              gap: '16px',
              marginBottom: '32px',
            }}
            className="kpi-grid"
          >
            {kpiData.map((kpi) => (
              <div
                key={kpi.label}
                style={{
                  background: '#ffffff',
                  border: '1px solid #e5e7eb',
                  borderRadius: '12px',
                  padding: '16px',
                }}
              >
                <div
                  style={{
                    color: '#6b7280',
                    fontSize: '14px',
                  }}
                >
                  {kpi.label}
                </div>
                <div
                  style={{
                    fontSize: '24px',
                    fontWeight: 600,
                    marginTop: '8px',
                    color: kpi.color,
                  }}
                >
                  {kpi.value}
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Live Agents */}
        <h2
          style={{
            fontSize: '20px',
            fontWeight: 600,
            color: '#111827',
            marginBottom: '16px',
          }}
        >
          Live Agents
        </h2>
        {isLoading ? (
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(3, 1fr)',
              gap: '16px',
              marginBottom: '32px',
            }}
            className="agent-grid"
          >
            {[...Array(6)].map((_, i) => (
              <div
                key={i}
                style={{
                  background: '#ffffff',
                  border: '1px solid #e5e7eb',
                  borderRadius: '12px',
                  padding: '20px',
                  minHeight: '140px',
                }}
              >
                <div
                  style={{
                    background: '#f3f4f6',
                    height: '20px',
                    width: '60%',
                    borderRadius: '4px',
                    marginBottom: '12px',
                  }}
                />
                <div
                  style={{
                    background: '#f3f4f6',
                    height: '16px',
                    width: '80%',
                    borderRadius: '4px',
                    marginBottom: '8px',
                  }}
                />
                <div
                  style={{
                    background: '#f3f4f6',
                    height: '14px',
                    width: '50%',
                    borderRadius: '4px',
                  }}
                />
              </div>
            ))}
          </div>
        ) : (
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(3, 1fr)',
              gap: '16px',
              marginBottom: '32px',
            }}
            className="agent-grid"
          >
            {agents.map((agent, index) => {
              const statusColor = getStatusColor(agent.status);
              const isPaused = agent.status.toLowerCase() === 'paused';
              return (
                <div
                  key={agent.id}
                  onClick={() => handleAgentClick(agent)}
                  style={{
                    background: '#ffffff',
                    border: isPaused
                      ? `1px solid ${statusColor}`
                      : '1px solid #e5e7eb',
                    borderRadius: '12px',
                    padding: '20px',
                    cursor: 'pointer',
                    transition: 'all 0.2s',
                  }}
                  onMouseOver={(e) => {
                    e.currentTarget.style.transform = 'translateY(-2px)';
                    e.currentTarget.style.boxShadow =
                      '0 4px 12px rgba(0,0,0,0.05)';
                  }}
                  onMouseOut={(e) => {
                    e.currentTarget.style.transform = 'translateY(0)';
                    e.currentTarget.style.boxShadow = 'none';
                  }}
                >
                  <div
                    style={{
                      display: 'flex',
                      justifyContent: 'space-between',
                      alignItems: 'flex-start',
                      marginBottom: '12px',
                    }}
                  >
                    <h3
                      style={{
                        fontSize: '16px',
                        fontWeight: 600,
                        color: '#111827',
                        margin: 0,
                      }}
                    >
                      {index + 1}. {agent.name}
                    </h3>
                    <span
                      style={{
                        padding: '4px 12px',
                        borderRadius: '12px',
                        fontSize: '12px',
                        fontWeight: 500,
                        background: `color-mix(in oklch, ${statusColor} 15%, transparent)`,
                        color: statusColor,
                      }}
                    >
                      {agent.status}
                    </span>
                  </div>
                  <p
                    style={{
                      fontSize: '14px',
                      color: '#6b7280',
                      marginBottom: '16px',
                      margin: '0 0 16px 0',
                    }}
                  >
                    {agent.description}
                  </p>
                  <div
                    style={{
                      fontSize: '12px',
                      color: '#6b7280',
                    }}
                  >
                    {agent.lastAction || 'No recent activity'}
                  </div>
                </div>
              );
            })}
          </div>
        )}

        {/* Activity Feed */}
        <h2
          style={{
            fontSize: '20px',
            fontWeight: 600,
            color: '#111827',
            marginBottom: '16px',
          }}
        >
          Activity Feed
        </h2>
        {isLoading ? (
          <div
            style={{
              display: 'flex',
              flexDirection: 'column',
              gap: '12px',
            }}
          >
            {[...Array(4)].map((_, i) => (
              <div
                key={i}
                style={{
                  display: 'flex',
                  gap: '12px',
                  padding: '12px',
                  borderRadius: '8px',
                  background: '#fafafa',
                  border: '1px solid #e5e7eb',
                  minHeight: '60px',
                }}
              >
                <div
                  style={{
                    background: '#e5e7eb',
                    height: '16px',
                    width: '60px',
                    borderRadius: '4px',
                  }}
                />
                <div style={{ flex: 1 }}>
                  <div
                    style={{
                      background: '#e5e7eb',
                      height: '16px',
                      width: '80%',
                      borderRadius: '4px',
                      marginBottom: '8px',
                    }}
                  />
                  <div
                    style={{
                      background: '#e5e7eb',
                      height: '16px',
                      width: '60%',
                      borderRadius: '4px',
                    }}
                  />
                </div>
              </div>
            ))}
          </div>
        ) : activityFeed.length === 0 ? (
          <div
            style={{
              padding: '32px',
              textAlign: 'center',
              background: '#fafafa',
              border: '1px solid #e5e7eb',
              borderRadius: '8px',
              color: '#6b7280',
            }}
          >
            No activity yet. Agents will appear here when they start working.
          </div>
        ) : (
          <div
            style={{
              display: 'flex',
              flexDirection: 'column',
              gap: '12px',
            }}
          >
            {activityFeed.map((item) => {
              const agent = agents.find((a) => a.agentId === item.agentId);
              const agentColor = agent
                ? getStatusColor(agent.status)
                : '#6b7280';
              return (
                <div
                  key={item.id}
                  style={{
                    display: 'flex',
                    gap: '12px',
                    padding: '12px',
                    borderRadius: '8px',
                    background: '#fafafa',
                    border: '1px solid #e5e7eb',
                  }}
                >
                  <div
                    style={{
                      color: '#6b7280',
                      fontSize: '13px',
                      minWidth: '60px',
                    }}
                  >
                    {formatTime(item.timestamp)}
                  </div>
                  <div
                    style={{
                      display: 'flex',
                      alignItems: 'flex-start',
                      gap: '8px',
                      fontSize: '14px',
                      color: '#111827',
                    }}
                  >
                    <span
                      style={{
                        padding: '4px 12px',
                        borderRadius: '12px',
                        fontSize: '12px',
                        fontWeight: 500,
                        background: `color-mix(in oklch, ${agentColor} 15%, transparent)`,
                        color: agentColor,
                        whiteSpace: 'nowrap',
                      }}
                    >
                      Agent {item.agentId}
                    </span>
                    <span>
                      <strong>{item.action}</strong>
                      {item.details && ` — ${item.details}`}
                    </span>
                  </div>
                </div>
              );
            })}
          </div>
        )}

        {/* Responsive styles */}
        <style jsx>{`
          @media (max-width: 1023px) {
            .kpi-grid {
              grid-template-columns: repeat(3, 1fr) !important;
            }
            .agent-grid {
              grid-template-columns: repeat(2, 1fr) !important;
            }
          }
          @media (max-width: 639px) {
            .kpi-grid {
              grid-template-columns: repeat(2, 1fr) !important;
            }
            .agent-grid {
              grid-template-columns: 1fr !important;
            }
          }
        `}</style>
      </main>
    </div>
    </AuthGuard>
  );
}
