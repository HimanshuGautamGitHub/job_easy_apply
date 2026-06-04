interface KPICardProps {
  label: string;
  value: string | number;
  variant?: 'default' | 'success' | 'warn' | 'danger';
}

export function KPICard({ label, value, variant = 'default' }: KPICardProps) {
  const colorMap = {
    default: 'var(--foreground)',
    success: 'var(--success)',
    warn: 'var(--warn)',
    danger: 'var(--danger)',
  };

  return (
    <div
      className="kpi-card"
      style={{
        background: 'var(--surface)',
        border: '1px solid var(--border)',
        borderRadius: '12px',
        padding: '16px',
      }}
    >
      <div style={{ color: 'var(--muted)', fontSize: '14px' }}>{label}</div>
      <div
        className="kpi-val"
        style={{
          fontSize: '24px',
          fontWeight: '600',
          fontFamily: 'var(--font-display)',
          marginTop: '8px',
          color: colorMap[variant],
        }}
      >
        {value}
      </div>
    </div>
  );
}
