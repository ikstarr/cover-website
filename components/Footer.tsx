import Link from "next/link";
import { siteConfig } from "../lib/siteConfig";

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer
      style={{
        borderTop: "1px solid var(--soft-border)",
        backgroundColor: "var(--sanctuary-cream)",
        marginTop: "auto",
      }}
    >
      <div
        style={{
          maxWidth: "1100px",
          margin: "0 auto",
          padding: "40px 24px",
          display: "flex",
          flexDirection: "column",
          gap: "20px",
        }}
      >
        <div
          style={{
            display: "flex",
            flexWrap: "wrap",
            gap: "24px",
            alignItems: "center",
            justifyContent: "space-between",
          }}
        >
          <span
            style={{
              fontFamily: "var(--font-cormorant), serif",
              fontSize: "18px",
              fontWeight: 600,
              color: "var(--covenant-green)",
              letterSpacing: "0.04em",
            }}
          >
            {siteConfig.name}
          </span>

          <nav
            style={{
              display: "flex",
              flexWrap: "wrap",
              gap: "20px",
            }}
          >
            <Link href="/founding-witness" style={footerLinkStyle}>
              Founding Witness
            </Link>
            <Link href="/privacy" style={footerLinkStyle}>
              Privacy
            </Link>
            <Link href="/terms" style={footerLinkStyle}>
              Terms of Use
            </Link>
            <Link href="/support" style={footerLinkStyle}>
              Support
            </Link>
          </nav>
        </div>

        <p
          style={{
            fontFamily: "var(--font-inter), sans-serif",
            fontSize: "12px",
            color: "var(--stone-text)",
            lineHeight: 1.6,
          }}
        >
          &copy; {year} {siteConfig.name}. All rights reserved.{" "}
          <a href={`mailto:${siteConfig.supportEmail}`} style={{ color: "var(--stone-text)", textDecoration: "underline" }}>
            {siteConfig.supportEmail}
          </a>
        </p>
      </div>
    </footer>
  );
}

const footerLinkStyle: React.CSSProperties = {
  fontFamily: "var(--font-inter), sans-serif",
  fontSize: "12px",
  fontWeight: 500,
  color: "var(--stone-text)",
  textDecoration: "none",
  letterSpacing: "0.02em",
};
