import { gql } from '@apollo/client';

export const PARSE_RESUME = gql`
  mutation ParseResume($input: ParseResumeInput!) {
    parseResume(input: $input)
  }
`;

export const CREATE_PROFILE = gql`
  mutation CreateProfile($input: CreateProfileInput!) {
    createProfile(input: $input)
  }
`;

export const CREATE_PREFERENCES = gql`
  mutation CreatePreferences($input: CreatePreferencesInput!) {
    createPreferences(input: $input)
  }
`;
