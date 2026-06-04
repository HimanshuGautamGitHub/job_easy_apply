// GraphQL queries for dashboard

export const GET_AGENTS_QUERY = `
  query GetAgents {
    agentVersions {
      id
      agent
      version
      isActive
    }
  }
`;

export const GET_JOBS_QUERY = `
  query GetJobs($company: String, $minMatchScore: Float) {
    jobs(company: $company, minMatchScore: $minMatchScore)
  }
`;

export const GET_APPLICATIONS_QUERY = `
  query GetApplications {
    applications {
      id
      status
      matchScore
      createdAt
      submittedAt
      job {
        id
        title
        company
        location
      }
    }
  }
`;
