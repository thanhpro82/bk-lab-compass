type ArrowIconProps = {
  direction?: "up-right" | "right" | "down-right" | "left";
  className?: string;
};

export default function ArrowIcon({
  direction = "up-right",
  className = "",
}: ArrowIconProps) {
  return (
    <svg
      className={`arrow-icon ${className}`.trim()}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      focusable="false"
    >
      {direction === "right" ? (
        <path d="M4 12h16m-6-6 6 6-6 6" />
      ) : direction === "left" ? (
        <path d="M20 12H4m6-6-6 6 6 6" />
      ) : direction === "down-right" ? (
        <path d="m5 5 14 14M9 19h10V9" />
      ) : (
        <path d="M5 19 19 5M8 5h11v11" />
      )}
    </svg>
  );
}
