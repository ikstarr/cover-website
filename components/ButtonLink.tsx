import Link from "next/link";

type Variant = "primary" | "secondary" | "ghost";

interface ButtonLinkProps {
  href: string;
  children: React.ReactNode;
  variant?: Variant;
  external?: boolean;
}

const styles: Record<Variant, React.CSSProperties> = {
  primary: {
    display: "inline-block",
    backgroundColor: "var(--covenant-green)",
    color: "var(--warm-white)",
    fontFamily: "var(--font-inter), sans-serif",
    fontSize: "14px",
    fontWeight: 500,
    letterSpacing: "0.04em",
    textDecoration: "none",
    padding: "14px 32px",
    borderRadius: "4px",
    border: "none",
    cursor: "pointer",
  },
  secondary: {
    display: "inline-block",
    backgroundColor: "transparent",
    color: "var(--covenant-green)",
    fontFamily: "var(--font-inter), sans-serif",
    fontSize: "14px",
    fontWeight: 500,
    letterSpacing: "0.04em",
    textDecoration: "none",
    padding: "13px 31px",
    borderRadius: "4px",
    border: "1px solid var(--covenant-green)",
    cursor: "pointer",
  },
  ghost: {
    display: "inline-block",
    backgroundColor: "transparent",
    color: "var(--stone-text)",
    fontFamily: "var(--font-inter), sans-serif",
    fontSize: "13px",
    fontWeight: 500,
    letterSpacing: "0.02em",
    textDecoration: "none",
    padding: "10px 20px",
    borderRadius: "4px",
    border: "1px solid var(--soft-border-dark)",
    cursor: "pointer",
  },
};

export default function ButtonLink({
  href,
  children,
  variant = "primary",
  external = false,
}: ButtonLinkProps) {
  if (external) {
    return (
      <a
        href={href}
        style={styles[variant]}
        target="_blank"
        rel="noopener noreferrer"
      >
        {children}
      </a>
    );
  }

  return (
    <Link href={href} style={styles[variant]}>
      {children}
    </Link>
  );
}
