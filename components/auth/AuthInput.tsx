import { forwardRef, useState } from "react";

interface AuthInputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label: string;
  error?: string;
  optional?: boolean;
  showPasswordToggle?: boolean;
}

export const AuthInput = forwardRef<HTMLInputElement, AuthInputProps>(
  ({ label, error, id, optional, showPasswordToggle, type: propType, ...props }, ref) => {
    const [showPassword, setShowPassword] = useState(false);
    const inputType = showPasswordToggle && showPassword ? "text" : propType;

    return (
      <div style={{ marginBottom: '20px' }}>
        <label
          htmlFor={id}
          style={{
            display: 'block',
            fontWeight: 500,
            marginBottom: '8px',
            fontSize: '14px',
            color: 'oklch(20% 0.02 240)',
          }}
        >
          {label}
          {optional && (
            <span
              style={{
                color: 'oklch(50% 0.018 240)',
                fontSize: '12px',
                fontWeight: 400,
                marginLeft: '4px',
              }}
            >
              (Optional)
            </span>
          )}
        </label>
        <div style={{ position: 'relative' }}>
          <input
            id={id}
            ref={ref}
            type={inputType}
            style={{
              width: '100%',
              padding: showPasswordToggle ? '12px 44px 12px 16px' : '12px 16px',
              borderRadius: '8px',
              border: error ? '1px solid oklch(60% 0.20 25)' : '1px solid oklch(90% 0.006 240)',
              fontSize: '16px',
              background: 'oklch(100% 0 0)',
              color: 'oklch(20% 0.02 240)',
              transition: 'border-color 0.2s ease',
            }}
            onFocus={(e) => {
              if (!error) {
                e.currentTarget.style.borderColor = 'oklch(68% 0.21 250)';
              }
            }}
            onBlur={(e) => {
              if (!error) {
                e.currentTarget.style.borderColor = 'oklch(90% 0.006 240)';
              }
            }}
            {...props}
          />
          {showPasswordToggle && (
            <button
              type="button"
              onClick={() => setShowPassword(!showPassword)}
              style={{
                position: 'absolute',
                right: '12px',
                top: '50%',
                transform: 'translateY(-50%)',
                cursor: 'pointer',
                color: 'oklch(50% 0.018 240)',
                background: 'none',
                border: 'none',
                padding: '4px',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                transition: 'color 0.2s ease',
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.color = 'oklch(20% 0.02 240)';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.color = 'oklch(50% 0.018 240)';
              }}
              aria-label="Toggle password visibility"
            >
              {showPassword ? (
                <svg style={{ width: '20px', height: '20px' }} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"></path>
                  <circle cx="12" cy="12" r="3"></circle>
                </svg>
              ) : (
                <svg style={{ width: '20px', height: '20px' }} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M17.94 17.94A10.07 10.07 0 0 1 12 20c-7 0-11-8-11-8a18.45 18.45 0 0 1 5.06-5.94M9.9 4.24A9.12 9.12 0 0 1 12 4c7 0 11 8 11 8a18.5 18.5 0 0 1-2.16 3.19m-6.72-1.07a3 3 0 1 1-4.24-4.24"></path>
                  <line x1="1" y1="1" x2="23" y2="23"></line>
                </svg>
              )}
            </button>
          )}
        </div>
        {error && (
          <p style={{ color: 'oklch(60% 0.20 25)', fontSize: '13px', marginTop: '6px' }}>
            {error}
          </p>
        )}
      </div>
    );
  }
);

AuthInput.displayName = "AuthInput";
