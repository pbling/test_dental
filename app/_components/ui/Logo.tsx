interface LogoProps {
  light?: boolean;
  className?: string;
}

export default function LogoMark({ light = false, className = "" }: LogoProps) {
  return (
    <svg
      viewBox="0 0 32 32"
      fill="none"
      className={className}
      aria-hidden="true"
    >
      <circle
        cx="16"
        cy="16"
        r="15"
        stroke={light ? "currentColor" : "var(--primary)"}
        strokeWidth="1.3"
        opacity={light ? 0.5 : 1}
      />
      <path
        d="M11 12.5c0-2.2 1.7-3.7 3.8-3.9.9-.1 1.6.2 2.2.5.5.3 1.2.3 1.7 0 .6-.3 1.3-.6 2.2-.5 2.1.2 3.8 1.7 3.8 3.9 0 3.1-1.3 6.6-2.4 9-.5 1.1-2 1.2-2.5.1l-1.2-2.7c-.4-.8-1.5-.8-1.9 0l-1.2 2.7c-.5 1.1-2 1-2.5-.1-1.1-2.4-2.4-5.9-2.4-9z"
        stroke={light ? "currentColor" : "var(--primary)"}
        strokeWidth="1.3"
        strokeLinejoin="round"
      />
    </svg>
  );
}
