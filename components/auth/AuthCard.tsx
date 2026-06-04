interface AuthCardProps {
  children: React.ReactNode;
}

export function AuthCard({ children }: AuthCardProps) {
  return (
    <div className="w-full" style={{ maxWidth: '440px' }}>
      <div
        style={{
          background: 'oklch(100% 0 0)',
          border: '1px solid oklch(90% 0.006 240)',
          borderRadius: '16px',
          padding: '40px',
          boxShadow: '0 20px 40px rgba(0,0,0,0.05)',
        }}
      >
        {children}
      </div>
    </div>
  );
}
