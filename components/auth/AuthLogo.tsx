import Link from "next/link";

export function AuthLogo() {
  return (
    <Link
      href="/"
      className="flex items-center justify-center gap-2 mb-8"
    >
      <svg
        width="32"
        height="32"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        className="text-accent"
      >
        <path d="M12 2v20M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6" />
      </svg>
      <span className="font-display font-semibold text-xl text-foreground">
        AutoApply AI
      </span>
    </Link>
  );
}
