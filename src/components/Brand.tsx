import Link from "next/link";

export default function Brand({ footer = false }: { footer?: boolean }) {
  return (
    <Link
      className={footer ? "brand brand-footer" : "brand"}
      href="/"
      aria-label="labhust — về trang chủ"
    >
      <span className="brand-symbol" aria-hidden="true">
        <svg viewBox="0 0 32 32" fill="none">
          <path
            d="M12 5h8M14 5v8L7.5 24a2 2 0 0 0 1.7 3h13.6a2 2 0 0 0 1.7-3L18 13V5"
            stroke="currentColor"
            strokeWidth="1.8"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path d="M10.5 21h11" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
        </svg>
      </span>
      <span>
        lab<strong>hust</strong>
      </span>
    </Link>
  );
}
