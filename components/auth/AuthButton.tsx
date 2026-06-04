import { ButtonHTMLAttributes } from "react";

interface AuthButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  loading?: boolean;
  loadingText?: string;
}

export function AuthButton({
  children,
  loading,
  loadingText = "Loading...",
  disabled,
  className = "",
  ...props
}: AuthButtonProps) {
  return (
    <button
      disabled={disabled || loading}
      style={{
        width: '100%',
        padding: '12px 24px',
        fontSize: '16px',
        marginTop: '24px',
        fontFamily: '-apple-system, BlinkMacSystemFont, "SF Pro Text", system-ui, sans-serif',
        border: 'none',
        cursor: disabled || loading ? 'not-allowed' : 'pointer',
        borderRadius: '12px',
        fontWeight: 500,
        background: 'oklch(68% 0.21 250)',
        color: 'white',
        opacity: disabled || loading ? 0.5 : 1,
        transition: 'all 0.2s ease',
        display: 'inline-flex',
        alignItems: 'center',
        justifyContent: 'center',
      }}
      onMouseEnter={(e) => {
        if (!disabled && !loading) {
          e.currentTarget.style.filter = 'brightness(1.1)';
        }
      }}
      onMouseLeave={(e) => {
        e.currentTarget.style.filter = 'brightness(1)';
      }}
      className={className}
      {...props}
    >
      {loading ? loadingText : children}
    </button>
  );
}
