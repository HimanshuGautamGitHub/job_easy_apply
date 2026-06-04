# Dashboard Implementation Guide

## Overview

The AutoApply AI dashboard has been built with the following features:

1. **6 Agent Status Cards** with real-time metrics
2. **KPI Dashboard** showing key metrics across the top
3. **Job Feed** with filtering and "Apply Now" functionality
4. **Activity Feed** showing recent agent actions
5. **Responsive Design** matching the DESIGN-HANDOFF.md specifications
6. **Real-time Updates** infrastructure (Socket.io client ready)

## File Structure

```
apps/web/
├── app/
│   ├── dashboard/
│   │   └── page.tsx              # Main dashboard page
│   └── globals.css                # Global styles with design tokens
├── components/
│   └── dashboard/
│       ├── KPICard.tsx            # Metric display card
│       ├── AgentCard.tsx          # Agent status card
│       ├── JobCard.tsx            # Job listing card
│       └── ActivityFeed.tsx       # Activity stream component
└── lib/
    ├── types/
    │   └── dashboard.ts           # TypeScript types
    ├── hooks/
    │   └── useDashboardData.ts    # Data fetching hook
    ├── graphql/
    │   ├── client.ts              # GraphQL client
    │   └── queries.ts             # GraphQL queries
    └── socket/
        └── client.ts              # Socket.io client setup
```

## Agent Cards

The 6 agents are implemented with full metrics:

1. **Job Scout** - Jobs found, avg match score
2. **Resume Enricher** - Resumes generated, avg rating
3. **Job Applier** - Applications submitted, success rate
4. **Summarizer** - Summaries generated
5. **Skip-List Guardian** - Jobs skipped
6. **Credential Vault** - Portals connected

Each agent card shows:
- Status badge (Running/Paused/Idle)
- Description
- Primary/secondary metrics
- Last activity

## Job Feed

The job feed includes:
- Match score badge (color-coded by score)
- Company, location, salary
- Portal badge
- "Apply Now" button
- Filter controls:
  - Location search
  - Work mode dropdown (Remote/Hybrid/Onsite)
  - Min match score filter

## Real-time Updates (TODO)

The Socket.io client is set up in `/lib/socket/client.ts`. To enable real-time updates:

### Backend Implementation Needed

1. **Socket.io Server Setup** (in `apps/api`):
```typescript
import { Server } from 'socket.io';

const io = new Server(httpServer, {
  cors: {
    origin: process.env.FRONTEND_URL || 'http://localhost:3000',
    credentials: true,
  },
});

io.on('connection', (socket) => {
  console.log('Client connected:', socket.id);

  socket.on('disconnect', () => {
    console.log('Client disconnected:', socket.id);
  });
});
```

2. **Emit Events from Agents**:
```typescript
// When agent status changes
io.emit('dashboard:update', {
  type: 'agent',
  data: { agentType: 'scout', status: 'running', metrics: {...} }
});

// When new job is discovered
io.emit('dashboard:update', {
  type: 'job',
  data: { job: {...} }
});

// When application status changes
io.emit('dashboard:update', {
  type: 'application',
  data: { applicationId: '...', status: 'submitted' }
});
```

### Frontend Connection

The hook `useDashboardData.ts` is currently using mock data with a 10-second polling interval. To enable real-time updates:

1. Import the socket client in the hook
2. Set up event listeners in `useEffect`
3. Update state when events are received

Example:
```typescript
import { getSocket, onDashboardUpdate, offDashboardUpdate } from '@/lib/socket/client';

useEffect(() => {
  const handleUpdate = (event: DashboardUpdateEvent) => {
    if (event.type === 'agent') {
      // Update agents state
    } else if (event.type === 'job') {
      // Update jobs state
    }
  };

  onDashboardUpdate(handleUpdate);

  return () => {
    offDashboardUpdate(handleUpdate);
  };
}, []);
```

## GraphQL Integration (TODO)

Replace mock data in `useDashboardData.ts` with real GraphQL queries:

```typescript
import { graphqlQuery } from '@/lib/graphql/client';
import { GET_JOBS_QUERY, GET_AGENTS_QUERY } from '@/lib/graphql/queries';

const fetchData = async () => {
  try {
    const [jobsResponse, agentsResponse] = await Promise.all([
      graphqlQuery(GET_JOBS_QUERY, { minMatchScore: 70 }),
      graphqlQuery(GET_AGENTS_QUERY),
    ]);

    // Parse and set state
    setJobs(JSON.parse(jobsResponse.jobs));
    setAgents(processAgentsData(JSON.parse(agentsResponse.agentVersions)));
  } catch (error) {
    console.error('Failed to fetch dashboard data:', error);
  }
};
```

## Design Tokens

All design tokens are defined in `globals.css`:

```css
:root {
  --bg: oklch(98% 0 0);
  --surface: oklch(100% 0 0);
  --foreground: oklch(18% 0 0);
  --muted: oklch(48% 0 0);
  --border: oklch(92% 0 0);
  --accent: oklch(68% 0.21 250);
  --success: oklch(65% 0.18 150);
  --warn: oklch(70% 0.15 60);
  --danger: oklch(60% 0.20 25);
}
```

## Responsive Breakpoints

The dashboard is responsive with these breakpoints:
- Desktop (1024px+): 5 KPIs, 3 agents per row
- Tablet (640px-1023px): 3 KPIs, 2 agents per row
- Mobile (<640px): 2 KPIs, 1 agent per row

## Next Steps

1. **Backend Integration**:
   - Implement Socket.io server in `apps/api`
   - Wire agent events to Socket.io emits
   - Create GraphQL resolvers for dashboard queries

2. **Testing**:
   - Add E2E tests with Playwright
   - Test real-time updates
   - Test responsive design on all breakpoints

3. **Features**:
   - Implement "Pause All" button functionality
   - Add agent detail modals
   - Implement job application flow
   - Add pagination to job feed
   - Add sorting options

4. **Performance**:
   - Implement pagination for large job lists
   - Add debouncing to filter inputs
   - Optimize re-renders with React.memo
   - Add loading skeletons

## Development

```bash
# Start development server
cd apps/web
npm run dev

# Visit dashboard at:
# http://localhost:3000/dashboard
```

## Environment Variables

Add to `.env.local`:

```bash
NEXT_PUBLIC_GRAPHQL_ENDPOINT=http://localhost:3001/graphql
NEXT_PUBLIC_SOCKET_URL=http://localhost:3001
```
