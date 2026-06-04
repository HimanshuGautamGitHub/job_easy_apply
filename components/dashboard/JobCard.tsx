import { Job } from '@/lib/types/dashboard';

interface JobCardProps {
  job: Job;
  onApply?: (jobId: string) => void;
}

export function JobCard({ job, onApply }: JobCardProps) {
  const matchScoreColor =
    job.matchScore >= 90 ? 'var(--success)' :
    job.matchScore >= 80 ? 'var(--accent)' :
    'var(--muted)';

  return (
    <div
      style={{
        background: 'var(--surface)',
        border: '1px solid var(--border)',
        borderRadius: '12px',
        padding: '20px',
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'flex-start',
        gap: '20px',
        transition: 'transform 0.2s, box-shadow 0.2s',
        cursor: 'pointer',
      }}
      className="job-card"
    >
      <div style={{ flex: 1 }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '8px' }}>
          <h3 style={{ fontSize: '18px', fontWeight: '600', margin: 0 }}>{job.title}</h3>
          <span
            style={{
              fontSize: '14px',
              fontWeight: '600',
              color: matchScoreColor,
              padding: '4px 10px',
              borderRadius: '6px',
              background: `color-mix(in oklch, ${matchScoreColor} 15%, transparent)`,
            }}
          >
            {job.matchScore}% match
          </span>
        </div>
        <div style={{ display: 'flex', alignItems: 'center', gap: '16px', marginBottom: '12px' }}>
          <span style={{ fontSize: '15px', fontWeight: '500' }}>{job.company}</span>
          <span style={{ fontSize: '14px', color: 'var(--muted)' }}>•</span>
          <span style={{ fontSize: '14px', color: 'var(--muted)' }}>{job.location}</span>
          {job.salary && (
            <>
              <span style={{ fontSize: '14px', color: 'var(--muted)' }}>•</span>
              <span style={{ fontSize: '14px', color: 'var(--muted)' }}>{job.salary}</span>
            </>
          )}
        </div>
        <div style={{ display: 'flex', gap: '8px' }}>
          <span
            className="badge badge-neutral"
            style={{ textTransform: 'capitalize' }}
          >
            {job.portal}
          </span>
        </div>
      </div>
      <button
        className="btn-primary"
        onClick={(e) => {
          e.stopPropagation();
          onApply?.(job.id);
        }}
        style={{
          whiteSpace: 'nowrap',
          alignSelf: 'center',
        }}
      >
        Apply Now
      </button>
    </div>
  );
}
