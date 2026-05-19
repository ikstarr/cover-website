import type { Metadata } from "next";
import Header from "../components/Header";
import Footer from "../components/Footer";
import SacredLoop from "../components/SacredLoop";
import FoundingWitnessPanel from "../components/FoundingWitnessPanel";
import PhoneMockup from "../components/PhoneMockup";
import { siteConfig } from "../lib/siteConfig";

export const metadata: Metadata = {
  title: siteConfig.name,
  description: siteConfig.description,
};

export default function HomePage() {
  return (
    <div style={{ display: "flex", flexDirection: "column", minHeight: "100vh" }}>
      <Header />

      <main style={{ flex: 1 }}>

        {/* Hero */}
        <section style={{ padding: "88px 24px 80px" }}>
          <div
            style={{
              maxWidth: "1100px",
              margin: "0 auto",
              display: "flex",
              alignItems: "flex-start",
              gap: "64px",
              flexWrap: "wrap",
            }}
          >
            {/* Left: copy and CTAs */}
            <div style={{ flex: "1 1 360px", minWidth: 0 }}>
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
                A Prayer Community
              </p>

              <h1
                style={{
                  fontFamily: "var(--font-cormorant), serif",
                  fontSize: "clamp(36px, 5.5vw, 62px)",
                  fontWeight: 400,
                  color: "var(--covenant-green-dark)",
                  lineHeight: 1.1,
                  marginBottom: "24px",
                  letterSpacing: "-0.01em",
                }}
              >
                When you need prayer, do not carry it alone.
              </h1>

              <p
                style={{
                  fontFamily: "var(--font-inter), sans-serif",
                  fontSize: "16px",
                  color: "var(--stone-text)",
                  lineHeight: 1.8,
                  marginBottom: "32px",
                  maxWidth: "480px",
                }}
              >
                COVER lets you submit a prayer request, cover another person in focused prayer, stand with requests over time, and record testimony when the answer comes.
              </p>

              {/* Primary CTAs */}
              <div style={{ display: "flex", gap: "12px", flexWrap: "wrap", marginBottom: "24px" }}>
                <a
                  href="/founding-witness"
                  style={{
                    display: "inline-block",
                    backgroundColor: "var(--antique-gold)",
                    color: "var(--warm-white)",
                    fontFamily: "var(--font-inter), sans-serif",
                    fontSize: "13px",
                    fontWeight: 600,
                    letterSpacing: "0.04em",
                    textDecoration: "none",
                    padding: "14px 28px",
                    borderRadius: "4px",
                  }}
                >
                  Join the Founding Witness list
                </a>

                <a
                  href="#how-it-works"
                  style={{
                    display: "inline-block",
                    backgroundColor: "transparent",
                    color: "var(--covenant-green)",
                    fontFamily: "var(--font-inter), sans-serif",
                    fontSize: "13px",
                    fontWeight: 500,
                    letterSpacing: "0.02em",
                    textDecoration: "none",
                    padding: "13px 27px",
                    borderRadius: "4px",
                    border: "1px solid var(--covenant-green)",
                  }}
                >
                  Learn how COVER works
                </a>
              </div>

              {/* Rev Benton attribution */}
              <p
                style={{
                  fontFamily: "var(--font-inter), sans-serif",
                  fontSize: "12px",
                  fontStyle: "italic",
                  color: "var(--stone-text)",
                  lineHeight: 1.65,
                  maxWidth: "420px",
                  marginBottom: "28px",
                }}
              >
                Created by Rev Benton for those who believe prayer should be sacred, intentional, and protected from the noise of social media.
              </p>

              {/* App store links -- de-emphasised until live */}
              <div
                style={{
                  display: "flex",
                  gap: "10px",
                  flexWrap: "wrap",
                  borderTop: "1px solid var(--soft-border)",
                  paddingTop: "16px",
                }}
              >
                <span
                  style={{
                    fontFamily: "var(--font-inter), sans-serif",
                    fontSize: "11px",
                    color: "var(--stone-text)",
                    opacity: 0.6,
                    alignSelf: "center",
                  }}
                >
                  Coming soon:
                </span>
                <span
                  style={{
                    fontFamily: "var(--font-inter), sans-serif",
                    fontSize: "11px",
                    color: "var(--stone-text)",
                    opacity: 0.5,
                    padding: "6px 14px",
                    border: "1px solid var(--soft-border-dark)",
                    borderRadius: "4px",
                  }}
                >
                  App Store
                </span>
                <span
                  style={{
                    fontFamily: "var(--font-inter), sans-serif",
                    fontSize: "11px",
                    color: "var(--stone-text)",
                    opacity: 0.5,
                    padding: "6px 14px",
                    border: "1px solid var(--soft-border-dark)",
                    borderRadius: "4px",
                  }}
                >
                  Google Play
                </span>
              </div>
            </div>

            {/* Right: phone mockup */}
            <PhoneMockup />
          </div>
        </section>

        {/* What COVER is */}
        <section
          style={{
            backgroundColor: "var(--soft-sage)",
            padding: "80px 24px",
          }}
        >
          <div
            style={{
              maxWidth: "1100px",
              margin: "0 auto",
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(260px, 1fr))",
              gap: "48px",
            }}
          >
            <div>
              <div
                style={{
                  width: "32px",
                  height: "2px",
                  backgroundColor: "var(--antique-gold)",
                  marginBottom: "20px",
                }}
              />
              <h3
                style={{
                  fontFamily: "var(--font-cormorant), serif",
                  fontSize: "24px",
                  fontWeight: 500,
                  color: "var(--covenant-green)",
                  marginBottom: "12px",
                }}
              >
                Private by design
              </h3>
              <p
                style={{
                  fontFamily: "var(--font-inter), sans-serif",
                  fontSize: "14px",
                  color: "var(--stone-text)",
                  lineHeight: 1.7,
                }}
              >
                You choose whether your request is shared with the community or kept entirely between you and God. No follower counts. No engagement scores.
              </p>
            </div>

            <div>
              <div
                style={{
                  width: "32px",
                  height: "2px",
                  backgroundColor: "var(--antique-gold)",
                  marginBottom: "20px",
                }}
              />
              <h3
                style={{
                  fontFamily: "var(--font-cormorant), serif",
                  fontSize: "24px",
                  fontWeight: 500,
                  color: "var(--covenant-green)",
                  marginBottom: "12px",
                }}
              >
                Content is reviewed
              </h3>
              <p
                style={{
                  fontFamily: "var(--font-inter), sans-serif",
                  fontSize: "14px",
                  color: "var(--stone-text)",
                  lineHeight: 1.7,
                }}
              >
                All prayer requests pass through a moderation layer before they appear to others. This keeps the space safe and focused on genuine intercession.
              </p>
            </div>

            <div>
              <div
                style={{
                  width: "32px",
                  height: "2px",
                  backgroundColor: "var(--antique-gold)",
                  marginBottom: "20px",
                }}
              />
              <h3
                style={{
                  fontFamily: "var(--font-cormorant), serif",
                  fontSize: "24px",
                  fontWeight: 500,
                  color: "var(--covenant-green)",
                  marginBottom: "12px",
                }}
              >
                Explore privately first
              </h3>
              <p
                style={{
                  fontFamily: "var(--font-inter), sans-serif",
                  fontSize: "14px",
                  color: "var(--stone-text)",
                  lineHeight: 1.7,
                }}
              >
                You can explore COVER privately. An account is required to share requests with the community and receive coverage from others.
              </p>
            </div>
          </div>
        </section>

        <SacredLoop />

        {/* Not social media */}
        <section
          style={{
            padding: "80px 24px",
            maxWidth: "1100px",
            margin: "0 auto",
          }}
        >
          <div
            style={{
              maxWidth: "600px",
              borderLeft: "2px solid var(--antique-gold)",
              paddingLeft: "32px",
            }}
          >
            <p
              style={{
                fontFamily: "var(--font-cormorant), serif",
                fontSize: "clamp(20px, 3vw, 28px)",
                fontWeight: 400,
                fontStyle: "italic",
                color: "var(--covenant-green-dark)",
                lineHeight: 1.5,
                marginBottom: "20px",
              }}
            >
              This is not a social network. There are no likes, no comments, no followers.
            </p>
            <p
              style={{
                fontFamily: "var(--font-inter), sans-serif",
                fontSize: "14px",
                color: "var(--stone-text)",
                lineHeight: 1.7,
              }}
            >
              COVER is built around one question: will you cover someone in prayer today? Everything else is secondary to that act.
            </p>
          </div>
        </section>

        <FoundingWitnessPanel />
      </main>

      <Footer />
    </div>
  );
}
