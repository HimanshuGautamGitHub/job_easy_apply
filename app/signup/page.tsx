"use client";

import { useState, useEffect } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useMutation } from "@apollo/client/react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import toast from "react-hot-toast";
import { registerSchema, type RegisterInput } from "@/lib/validations/auth";
import { REGISTER_MUTATION } from "@/lib/graphql/mutations/auth";
import { useAuthStore } from "@/lib/stores/auth.store";
import { AuthLayout } from "@/components/auth/AuthLayout";
import { AuthCard } from "@/components/auth/AuthCard";
import { AuthInput } from "@/components/auth/AuthInput";
import { AuthButton } from "@/components/auth/AuthButton";

export default function SignupPage() {
  const router = useRouter();
  const setAuth = useAuthStore((state) => state.setAuth);
  const isAuthenticated = useAuthStore((state) => state.isAuthenticated);
  const [errorMessage, setErrorMessage] = useState<string>("");

  // Redirect if already authenticated
  useEffect(() => {
    if (isAuthenticated) {
      router.push("/dashboard");
    }
  }, [isAuthenticated, router]);

  const {
    register,
    handleSubmit,
    watch,
    formState: { errors, isSubmitting },
  } = useForm<RegisterInput>({
    resolver: zodResolver(registerSchema),
    mode: "onChange",
  });

  const [registerUser, { loading }] = useMutation(REGISTER_MUTATION);

  const password = watch("password");
  const confirmPassword = watch("confirmPassword");
  const [confirmPasswordTouched, setConfirmPasswordTouched] = useState(false);

  useEffect(() => {
    if (confirmPassword && confirmPassword.length > 0) {
      setConfirmPasswordTouched(true);
    }
  }, [confirmPassword]);

  const onSubmit = async (data: RegisterInput) => {
    try {
      setErrorMessage("");
      const result = await registerUser({
        variables: {
          input: {
            email: data.email,
            password: data.password,
            name: data.name,
            phone: data.phone,
            whatsappNumber: data.whatsappNumber,
          },
        },
      });

      const registerResult = (
        result.data as Record<
          string,
          { accessToken: string; userId: string; email: string; name: string }
        >
      ).register;
      const { accessToken, userId, email, name } = registerResult;

      setAuth(
        {
          id: userId,
          email,
          name,
        },
        accessToken,
      );

      toast.success("Account created successfully! Redirecting...");

      // Wait for zustand persist to save to localStorage/cookies
      setTimeout(() => {
        window.location.href = "/dashboard";
      }, 1500);
    } catch (error: unknown) {
      const errorMsg = error instanceof Error
        ? error.message
        : "Registration failed. Please try again.";
      setErrorMessage(errorMsg);
      toast.error(errorMsg);
    }
  };

  return (
    <AuthLayout>
      <AuthCard>
        <div style={{ textAlign: 'center', marginBottom: '32px' }}>
          <h1
            style={{
              fontFamily: "'Söhne', 'Avenir Next', -apple-system, BlinkMacSystemFont, system-ui, sans-serif",
              fontWeight: 600,
              lineHeight: 1.2,
              letterSpacing: '-0.01em',
              fontSize: 'clamp(32px, 5vw, 40px)',
              color: 'oklch(20% 0.02 240)',
              marginBottom: '12px',
            }}
          >
            Create Account
          </h1>
          <p
            style={{
              color: 'oklch(50% 0.018 240)',
              fontSize: '16px',
              lineHeight: 1.5,
            }}
          >
            Join AutoApply AI. Let AI find your next job.
          </p>
        </div>

        {errorMessage && (
          <div
            style={{
              marginBottom: '24px',
              padding: '12px',
              background: 'oklch(95% 0.05 10 / 0.2)',
              border: '1px solid oklch(80% 0.1 10 / 0.3)',
              borderRadius: '8px',
            }}
          >
            <p style={{ fontSize: '14px', color: 'oklch(50% 0.15 10)' }}>
              {errorMessage}
            </p>
          </div>
        )}

        <form onSubmit={handleSubmit(onSubmit)}>
          <AuthInput
            id="name"
            label="Full Name"
            type="text"
            placeholder="Jane Doe"
            error={errors.name?.message}
            {...register("name")}
          />

          <AuthInput
            id="email"
            label="Email Address"
            type="email"
            placeholder="you@example.com"
            error={errors.email?.message}
            {...register("email")}
          />

          <AuthInput
            id="password"
            label="Password"
            type="password"
            placeholder="Create a password"
            error={errors.password?.message}
            showPasswordToggle
            {...register("password")}
          />

          <AuthInput
            id="confirmPassword"
            label="Confirm Password"
            type="password"
            placeholder="Confirm your password"
            error={errors.confirmPassword?.message}
            showPasswordToggle
            {...register("confirmPassword")}
          />

          <AuthInput
            id="phone"
            label="Phone"
            type="tel"
            placeholder="+1 (555) 000-0000"
            optional
            {...register("phone")}
          />

          <AuthInput
            id="whatsappNumber"
            label="WhatsApp Number"
            type="tel"
            placeholder="+1 (555) 000-0000"
            optional
            {...register("whatsappNumber")}
          />

          <AuthButton
            type="submit"
            loading={isSubmitting || loading}
            loadingText="Creating account..."
          >
            Sign Up
          </AuthButton>
        </form>

        <div style={{ textAlign: 'center', marginTop: '24px' }}>
          <p style={{ fontSize: '14px', color: 'oklch(50% 0.018 240)' }}>
            Already have an account?{" "}
            <Link
              href="/login"
              style={{
                color: 'oklch(68% 0.21 250)',
                fontWeight: 500,
                textDecoration: 'none',
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.textDecoration = 'underline';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.textDecoration = 'none';
              }}
            >
              Log In
            </Link>
          </p>
        </div>
      </AuthCard>
    </AuthLayout>
  );
}
