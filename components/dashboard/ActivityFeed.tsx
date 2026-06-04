import Link from 'next/link';
import { ActivityEvent } from '@/lib/types/dashboard';

interface ActivityFeedProps {
  events: ActivityEvent[];
}

export function ActivityFeed({ events }: ActivityFeedProps) {
  const badgeVariants = {
    success: 'badge-success',
    warning: 'badge-warn',
    info: 'badge-accent',
    error: 'badge-danger',
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
      {events.map((event) => (
        <div
          key={event.id}
          style={{
            display: 'flex',
            gap: '12px',
            padding: '12px',
            borderRadius: '8px',
            background: 'var(--bg)',
            border: '1px solid var(--border)',
          }}
        >
          <div
            style={{
              color: 'var(--muted)',
              fontSize: '13px',
              minWidth: '60px',
              fontVariantNumeric: 'tabular-nums',
            }}
          >
            {event.time}
          </div>
          <div style={{ flex: 1 }}>
            <span className={`badge ${badgeVariants[event.type]}`} style={{ marginRight: '8px' }}>
              {event.agentName}
            </span>
            <span dangerouslySetInnerHTML={{ __html: event.message }} />
            {event.link && (
              <>
                {' '}
                <Link href={event.link} style={{ color: 'var(--accent)', fontWeight: '500' }}>
                  Answer now
                </Link>
              </>
            )}
          </div>
        </div>
      ))}
    </div>
  );
}
