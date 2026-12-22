import Link from "next/link";

interface BrandLogoProps {
  href?: string;
  size?: "sm" | "md" | "lg";
  className?: string;
}

export function BrandLogo({
  href = "/",
  size = "md",
  className = "",
}: BrandLogoProps) {
  const iconSizes = {
    sm: "h-6 w-6",
    md: "h-7 w-7",
    lg: "h-8 w-8",
  };

  const textSizes = {
    sm: "text-base",
    md: "text-lg",
    lg: "text-xl",
  };

  return (
    <Link
      href={href}
      className={`inline-flex items-center gap-2.5 select-none group ${className}`}
    >
      <svg
        viewBox="0 0 40 44"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className={`${iconSizes[size]} shrink-0`}
        aria-hidden="true"
      >
        <path
          d="M20 2L4 9V21C4 31.2 10.8 39.8 20 42C29.2 39.8 36 31.2 36 21V9L20 2Z"
          stroke="#10B981"
          strokeWidth="2.5"
          strokeLinejoin="round"
          fill="rgba(16, 185, 129, 0.08)"
        />
        <path
          d="M12 18H16L19 14"
          stroke="#10B981"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M28 24H24L21 28"
          stroke="#34D399"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <circle cx="20" cy="13" r="2.2" fill="#10B981" />
        <circle cx="20" cy="21" r="2.5" stroke="#34D399" strokeWidth="2" />
        <circle cx="20" cy="29" r="2.2" fill="#10B981" />
      </svg>
      <span
        className={`${textSizes[size]} font-bold tracking-tight text-white group-hover:text-emerald-300 transition-colors`}
      >
        Site<span className="text-emerald-400">Sentry</span>
      </span>
    </Link>
  );
}
