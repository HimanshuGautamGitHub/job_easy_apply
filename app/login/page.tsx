"use client";

import { useState, useEffect } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useMutation } from "@apollo/client/react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import toast from "react-hot-toast";
import { loginSchema, type LoginInput } from "@/lib/validations/auth";
import { LOGIN_MUTATION } from "@/lib/graphql/mutations/auth";
import { useAuthStore } from "@/lib/stores/auth.store";
import { AuthLayout } from "@/components/auth/AuthLayout";
import { AuthCard } from "@/components/auth/AuthCard";
import { AuthInput } from "@/components/auth/AuthInput";
import { AuthButton } from "@/components/auth/AuthButton";

export default function LoginPage() {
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
    formState: { errors, isSubmitting },
  } = useForm<LoginInput>({
    resolver: zodResolver(loginSchema),
  });

  const [login, { loading }] = useMutation(LOGIN_MUTATION);

  const onSubmit = async (data: LoginInput) => {
    try {
      setErrorMessage("");
      const result = await login({
        variables: {
          input: {
            email: data.email,
            password: data.password,
          },
        },
      });

      const loginResult = (
        result.data as Record<
          string,
          { accessToken: string; userId: string; email: string; name: string }
        >
      ).login;
      const { accessToken, userId, email, name } = loginResult;

      setAuth(
        {
          id: userId,
          email,
          name,
        },
        accessToken,
      );

      toast.success(`Welcome back, ${name}! Redirecting...`);

      // Wait for zustand persist to save to localStorage/cookies
      setTimeout(() => {
        window.location.href = "/dashboard";
      }, 1500);
    } catch (error: unknown) {
      const errorMsg = error instanceof Error
        ? error.message
        : "Login failed. Please check your credentials.";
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
            Welcome back
          </h1>
          <p
            style={{
              color: 'oklch(50% 0.018 240)',
              fontSize: '16px',
              lineHeight: 1.5,
            }}
          >
            Log in to AutoApply AI to find your next opportunity.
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
            placeholder="Enter your password"
            error={errors.password?.message}
            showPasswordToggle
            {...register("password")}
          />

          <div style={{ textAlign: 'right', marginTop: '8px' }}>
            <Link
              href="/forgot-password"
              style={{
                fontSize: '14px',
                color: 'oklch(68% 0.21 250)',
                textDecoration: 'none',
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.textDecoration = 'underline';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.textDecoration = 'none';
              }}
            >
              Forgot password?
            </Link>
          </div>

          <AuthButton
            type="submit"
            loading={isSubmitting || loading}
            loadingText="Logging in..."
          >
            Log In
          </AuthButton>
        </form>

        <div style={{ textAlign: 'center', marginTop: '32px' }}>
          <p style={{ fontSize: '14px', color: 'oklch(50% 0.018 240)' }}>
            Don't have an account?{" "}
            <Link
              href="/signup"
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
              Sign Up
            </Link>
          </p>
        </div>
      </AuthCard>
    </AuthLayout>
  );
}
