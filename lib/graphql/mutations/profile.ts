export const UPDATE_PROFILE = `
  mutation UpdateProfile($input: UpdateProfileInput!) {
    updateProfile(input: $input) {
      success
      message
    }
  }
`;

export const ADD_SKILL = `
  mutation AddSkill($skill: String!) {
    addSkill(skill: $skill) {
      success
      message
    }
  }
`;

export const REMOVE_SKILL = `
  mutation RemoveSkill($skill: String!) {
    removeSkill(skill: $skill) {
      success
      message
    }
  }
`;

export const ADD_LOCATION = `
  mutation AddLocation($location: String!) {
    addLocation(location: $location) {
      success
      message
    }
  }
`;

export const REMOVE_LOCATION = `
  mutation RemoveLocation($location: String!) {
    removeLocation(location: $location) {
      success
      message
    }
  }
`;

export const ADD_SKIP_RULE = `
  mutation AddSkipRule($input: AddSkipRuleInput!) {
    addSkipRule(input: $input) {
      success
      message
    }
  }
`;

export const REMOVE_SKIP_RULE = `
  mutation RemoveSkipRule($ruleId: String!) {
    removeSkipRule(ruleId: $ruleId) {
      success
      message
    }
  }
`;

export const CONNECT_PLATFORM = `
  mutation ConnectPlatform($input: ConnectPlatformInput!) {
    connectPlatform(input: $input) {
      success
      message
    }
  }
`;
