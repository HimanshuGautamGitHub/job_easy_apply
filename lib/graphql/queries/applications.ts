import { gql } from '@apollo/client';

export const GET_APPLICATIONS = gql`
  query GetApplications($input: GetApplicationsInput, $userId: String!) {
    getApplications(input: $input, userId: $userId) {
      applications {
        id
        status
        matchScore
        createdAt
        submittedAt
        summary
        interruptCount
        resumeUrl
        coverLetterUrl
        job {
          id
          title
          company
          location
          portal
          url
          salary
          matchScore
        }
      }
      total
      offset
      limit
    }
  }
`;

export const GET_AGENT_INTERRUPTS = gql`
  query GetAgentInterrupts($userId: String!) {
    getAgentInterrupts(userId: $userId) {
      id
      applicationId
      question
      answer
      status
      createdAt
      application
    }
  }
`;

export const EXPORT_APPLICATIONS_CSV = gql`
  query ExportApplicationsCSV($userId: String!) {
    exportApplicationsCSV(userId: $userId)
  }
`;
