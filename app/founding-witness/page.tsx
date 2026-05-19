import type { Metadata } from "next";
import Header from "../../components/Header";
import Footer from "../../components/Footer";
import { siteConfig } from "../../lib/siteConfig";

export const metadata: Metadata = {
  title: "Founding Witness",
  description: `Founding Witness is a permanent founding recognition for the first ${siteConfig.foundingWitnessLimit} members of the COVER community.`,
};

export default function FoundingWitnessPage() {
  return (
    <div style={{ display: "flex", flexDirection: "column", minHeight: "100vh" }}>
      <Header />

      <main style={{ flex: 1, padding: "72px 24px 96px" }}>
        <div style={{ maxWidth: "720px", margin: "0 auto" }}>
          <p
            style={{
              fontFamily: "var(--font-inter), sans-serif",
              fontSize: "10px",
              fontWeight: 600,
              letterSpacing: "0.18em",
              color: "var(--antique-gold)",
              textTransform: "uppercase",
              marginBottom: "20px",
            }}
          >
            Founding Witness
          </p>

          <h1
            style={{
              fontFamily: "var(--font-cormorant), serif",
              fontSize: "clamp(34px, 5vw, 52px)",
              fontWeight: 400,
              color: "var(--covenant-green-dark)",
              lineHeight: 1.15,
              marginBottom: "32px",
            }}
          >
            A founding recognition for those who helped establish the first circle.
          </h1>

          <div style={dividerStyle} />

          <p style={bodyStyle}>
            COVER was built around a conviction: the practice of intercession deserves its own dedicated space. Not a feature inside a larger platform. A place built for prayer, from the beginning, by Rev Benton.
          </p>

          <p style={bodyStyle}>
            Founding Witnesses are the {siteConfig.foundingWitnessLimit} people who joined this community before it was open to the public. Their recognition is permanent. It is not a leaderboard. It is not a rank. It is simply a record of who was part of the foundation.
          </p>

          {/* Positioning callout */}
          <div
            style={{
              backgroundColor: "var(--soft-sage)",
              border: "1px solid var(--soft-border)",
              borderLeft: "3px solid var(--antique-gold)",
              borderRadius: "4px",
              padding: "24px 28px",
              marginTop: "32px",
              marginBottom: "40px",
            }}
          >
            <p
              style={{
                fontFamily: "var(--font-cormorant), serif",
                fontSize: "18px",
                fontStyle: "italic",
                color: "var(--covenant-green)",
                lineHeight: 1.5,
                marginBottom: "8px",
              }}
            >
              Founding Witness is not required to use COVER.
            </p>
            <p
              style={{
                fontFamily: "var(--font-inter), sans-serif",
                fontSize: "13px",
                color: "var(--stone-text)",
                lineHeight: 1.65,
              }}
            >
              Every part of the app is available without it. Founding Witness is recognition, not a gate.
            </p>
          </div>

          <h2 style={h2Style}>What Founding Witnesses receive</h2>

          <ul style={listStyle}>
            {[
              "Permanent Founding Witness badge inside the app",
              "Recognition in the Witness tab, visible to the community",
              "Early access to features before public release",
              "A voice in how the community develops",
            ].map((item) => (
              <li key={item} style={listItemStyle}>
                <span style={{ color: "var(--antique-gold)", marginRight: "10px", fontSize: "12px" }}>
                  &bull;
                </span>
                {item}
              </li>
            ))}
          </ul>

          <p
            style={{
              fontFamily: "var(--font-inter), sans-serif",
              fontSize: "13px",
              color: "var(--stone-text)",
              lineHeight: 1.65,
              marginBottom: "40px",
              fontStyle: "italic",
            }}
          >
            Additional recognition for Founding Witnesses may be offered as the community grows. No specific future benefit is guaranteed beyond what is listed here.
          </p>

          <h2 style={h2Style}>How to become a Founding Witness</h2>

          <p style={bodyStyle}>
            Founding Witness codes are distributed through the ministry that created COVER. If you have received a code, open the COVER app and navigate to the Witness tab to redeem it.
          </p>

          <p style={bodyStyle}>
            Codes are personal. Each code may be redeemed once. Founding Witness status is not transferable.
          </p>

          <h2 style={h2Style}>Questions</h2>
          <p style={bodyStyle}>
            If you have a question about your code or your Founding Witness status, contact us at{" "}
            <a
              href={`mailto:${siteConfig.supportEmail}`}
              style={{ color: "var(--covenant-green)", textDecoration: "underline" }}
            >
              {siteConfig.supportEmail}
            </a>
            .
          </p>
        </div>
      </main>

      <Footer />
    </div>
  );
}

const dividerStyle: React.CSSProperties = {
  width: "40px",
  height: "2px",
  backgroundColor: "var(--antique-gold)",
  marginBottom: "32px",
};

const bodyStyle: React.CSSProperties = {
  fontFamily: "var(--font-inter), sans-serif",
  fontSize: "16px",
  color: "var(--stone-text)",
  lineHeight: 1.8,
  marginBottom: "20px",
};

const h2Style: React.CSSProperties = {
  fontFamily: "var(--font-cormorant), serif",
  fontSize: "26px",
  fontWeight: 500,
  color: "var(--covenant-green-dark)",
  lineHeight: 1.3,
  marginTop: "48px",
  marginBottom: "16px",
};

const listStyle: React.CSSProperties = {
  listStyle: "none",
  padding: 0,
  margin: "0 0 20px 0",
};

const listItemStyle: React.CSSProperties = {
  fontFamily: "var(--font-inter), sans-serif",
  fontSize: "15px",
  color: "var(--stone-text)",
  lineHeight: 1.7,
  marginBottom: "8px",
  display: "flex",
  alignItems: "baseline",
};
