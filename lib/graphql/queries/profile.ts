export const GET_USER_PROFILE = `
  query GetUserProfile {
    getUserProfile {
      id
      name
      email
      headline
      expectedCTC
      noticePeriod
      skills
      locations
      profile {
        id
        experience
        resumeUrl
        resumeText
        summary
        education
        skills
        userId
        createdAt
        updatedAt
      }
      platformCredentials {
        id
        platform
        sessionActive
        updatedAt
      }
      skipRules {
        id
        company
        fuzzyMatch
      }
      preferences {
        id
        locations
        jobTypes
        workModes
        minSalary
        maxSalary
        industries
        enabledPortals
        dailyApplicationCap
      }
    }
  }
`;
