import Link from "next/link";
import { siteConfig } from "../lib/siteConfig";

export default function Header() {
  return (
    <header
      style={{
        borderBottom: "1px solid var(--soft-border)",
        backgroundColor: "var(--sanctuary-cream)",
      }}
    >
      <div
        style={{
          maxWidth: "1100px",
          margin: "0 auto",
          padding: "0 24px",
          height: "64px",
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
        }}
      >
        <Link
          href="/"
          style={{
            fontFamily: "var(--font-cormorant), serif",
            fontSize: "22px",
            fontWeight: 600,
            color: "var(--covenant-green)",
            textDecoration: "none",
            letterSpacing: "0.04em",
          }}
        >
          {siteConfig.name}
        </Link>

        <nav
          style={{
            display: "flex",
            alignItems: "center",
            gap: "32px",
          }}
        >
          <Link href="/founding-witness" style={navLinkStyle}>
            Founding Witness
          </Link>
          <Link href="/support" style={navLinkStyle}>
            Support
          </Link>
        </nav>
      </div>
    </header>
  );
}

const navLinkStyle: React.CSSProperties = {
  fontFamily: "var(--font-inter), sans-serif",
  fontSize: "13px",
  fontWeight: 500,
  color: "var(--stone-text)",
  textDecoration: "none",
  letterSpacing: "0.02em",
};
