import { gql } from '@apollo/client';

export const ANSWER_INTERRUPT = gql`
  mutation AnswerInterrupt($input: AnswerInterruptInput!) {
    answerInterrupt(input: $input) {
      success
      message
      interrupt {
        id
        applicationId
        question
        answer
        status
        createdAt
        application
      }
    }
  }
`;

export const SKIP_APPLICATION = gql`
  mutation SkipApplication($applicationId: String!) {
    skipApplication(applicationId: $applicationId) {
      success
      message
      status
      applicationId
      application
    }
  }
`;
