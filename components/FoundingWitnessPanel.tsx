import Link from "next/link";
import { siteConfig } from "../lib/siteConfig";

export default function FoundingWitnessPanel() {
  return (
    <section
      style={{
        backgroundColor: "var(--covenant-green)",
        padding: "72px 24px",
      }}
    >
      <div
        style={{
          maxWidth: "1100px",
          margin: "0 auto",
          display: "grid",
          gridTemplateColumns: "1fr auto",
          gap: "40px",
          alignItems: "center",
        }}
      >
        <div>
          <p
            style={{
              fontFamily: "var(--font-inter), sans-serif",
              fontSize: "10px",
              fontWeight: 600,
              letterSpacing: "0.18em",
              color: "var(--antique-gold-light)",
              textTransform: "uppercase",
              marginBottom: "16px",
            }}
          >
            Founding Witness
          </p>
          <h2
            style={{
              fontFamily: "var(--font-cormorant), serif",
              fontSize: "clamp(26px, 3.5vw, 38px)",
              fontWeight: 400,
              color: "var(--warm-white)",
              lineHeight: 1.3,
              marginBottom: "16px",
              maxWidth: "520px",
            }}
          >
            A founding recognition for the first {siteConfig.foundingWitnessLimit} members of this circle.
          </h2>
          <p
            style={{
              fontFamily: "var(--font-inter), sans-serif",
              fontSize: "15px",
              color: "rgba(255, 255, 255, 0.75)",
              lineHeight: 1.7,
              maxWidth: "480px",
            }}
          >
            Founding Witness is not required to use COVER. It is permanent recognition for those who helped establish this community from the beginning.
          </p>
        </div>

        <div style={{ flexShrink: 0 }}>
          <Link
            href="/founding-witness"
            style={{
              display: "inline-block",
              backgroundColor: "var(--antique-gold)",
              color: "var(--warm-white)",
              fontFamily: "var(--font-inter), sans-serif",
              fontSize: "13px",
              fontWeight: 600,
              letterSpacing: "0.06em",
              textTransform: "uppercase",
              textDecoration: "none",
              padding: "14px 28px",
              borderRadius: "4px",
              whiteSpace: "nowrap",
            }}
          >
            Join the Founding Witness list
          </Link>
        </div>
      </div>
    </section>
  );
}
