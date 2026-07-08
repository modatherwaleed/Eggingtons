export default function SquiggleDivider({ className = "" }: { className?: string }) {
  return (
    <svg
      className={`h-3 w-24 text-burnt ${className}`}
      viewBox="0 0 96 12"
      fill="none"
      aria-hidden="true"
    >
      <path
        d="M0 6 C8 0, 16 12, 24 6 S40 0, 48 6 S64 12, 72 6 S88 0, 96 6"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        fill="none"
      />
    </svg>
  );
}
