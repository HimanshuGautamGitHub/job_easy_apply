import { gql } from '@apollo/client';

export const GET_DASHBOARD_STATS = gql`
  query GetDashboardStats($userId: String!) {
    getDashboardStats(userId: $userId) {
      jobsScouted
      applied
      awaiting
      skipped
      avgMatch
    }
  }
`;

export const GET_AGENT_STATUSES = gql`
  query GetAgentStatuses {
    getAgentStatuses {
      id
      agentId
      name
      status
      description
      lastAction
      updatedAt
    }
  }
`;

export const GET_ACTIVITY_FEED = gql`
  query GetActivityFeed($userId: String!, $limit: Int = 10) {
    getActivityFeed(userId: $userId, limit: $limit) {
      id
      agentId
      action
      details
      timestamp
    }
  }
`;
