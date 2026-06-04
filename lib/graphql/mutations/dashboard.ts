import { gql } from '@apollo/client';

export const PAUSE_ALL_AGENTS = gql`
  mutation PauseAllAgents {
    pauseAllAgents
  }
`;

export const PAUSE_AGENT = gql`
  mutation PauseAgent($input: AgentActionInput!) {
    pauseAgent(input: $input)
  }
`;

export const RESUME_AGENT = gql`
  mutation ResumeAgent($input: AgentActionInput!) {
    resumeAgent(input: $input)
  }
`;
