"use client";

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "primary" | "secondary" | "danger";
  loading?: boolean;
}

export default function Button({ variant = "primary", loading, children, className = "", ...props }: ButtonProps) {
  const base = variant === "danger" ? "btn-danger" : variant === "secondary" ? "btn-secondary" : "btn-primary";
  return (
    <button className={`${base} ${className} ${loading ? "opacity-50 cursor-not-allowed" : ""}`} disabled={loading || props.disabled} {...props}>
      {loading ? "처리중..." : children}
    </button>
  );
}
