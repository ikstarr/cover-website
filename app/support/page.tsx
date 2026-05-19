import type { Metadata } from "next";
import Header from "../../components/Header";
import Footer from "../../components/Footer";
import { siteConfig } from "../../lib/siteConfig";

export const metadata: Metadata = {
  title: "Support",
  description: "Get help with COVER.",
};

const faqs = [
  {
    q: "How do I submit a prayer request?",
    a: "Open the Ask tab. Choose a category, set your urgency and privacy preferences, and write your request. Tap Submit. Your request will be reviewed before it appears in the community feed.",
  },
  {
    q: "What does it mean to cover a prayer?",
    a: "Covering means holding another person's prayer request in intentional, focused prayer for a set duration (12, 30, or 60 seconds). When you cover a request, the person who submitted it is not notified by name. They see only that their request has been covered.",
  },
  {
    q: "Is my prayer request visible to everyone?",
    a: "Only if you choose. When you submit a request, you can mark it private. Private requests are stored on your device and are not shared with the community.",
  },
  {
    q: "What is a Standing commitment?",
    a: "After covering a prayer, you can choose to stand with that request, meaning you commit to returning and praying for it again. Active standing commitments appear in your Standing tab.",
  },
  {
    q: "What is a Testimony?",
    a: "A testimony is an account of what you witnessed when a prayer was answered. Testimonies are submitted from the Testify tab on your own requests. You choose whether your testimony appears on the community Testimony Wall.",
  },
  {
    q: "What is Founding Witness?",
    a: `Founding Witnesses are the first ${siteConfig.foundingWitnessLimit} members of the COVER community. If you have a code, redeem it in the Witness tab. See the Founding Witness page for more detail.`,
  },
  {
    q: "My request was not approved. Why?",
    a: "All requests pass through a moderation layer to keep the community focused on genuine intercession. Requests that do not meet community standards may be declined. If you believe your request was declined in error, contact us.",
  },
  {
    q: "How do I delete my account?",
    a: `Contact us at ${siteConfig.supportEmail} with the subject line "Delete my account" and the email address associated with your account. We will process your request and confirm when it is complete.`,
  },
  {
    q: "The app is not working. What should I do?",
    a: "Try closing and reopening the app. If the problem persists, check that your device is connected to the internet. If you are still experiencing issues, contact us with a description of what you were doing and what you expected to happen.",
  },
];

export default function SupportPage() {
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
            Support
          </p>

          <h1
            style={{
              fontFamily: "var(--font-cormorant), serif",
              fontSize: "clamp(32px, 5vw, 48px)",
              fontWeight: 400,
              color: "var(--covenant-green-dark)",
              lineHeight: 1.2,
              marginBottom: "16px",
            }}
          >
            How can we help?
          </h1>

          <p
            style={{
              fontFamily: "var(--font-inter), sans-serif",
              fontSize: "15px",
              color: "var(--stone-text)",
              lineHeight: 1.7,
              marginBottom: "16px",
            }}
          >
            If you have a question not answered below, send us an email at{" "}
            <a
              href={`mailto:${siteConfig.supportEmail}`}
              style={{ color: "var(--covenant-green)", textDecoration: "underline" }}
            >
              {siteConfig.supportEmail}
            </a>
            . We aim to respond within two business days.
          </p>

          <div
            style={{
              width: "40px",
              height: "2px",
              backgroundColor: "var(--antique-gold)",
              marginBottom: "48px",
            }}
          />

          <div style={{ display: "flex", flexDirection: "column", gap: "0px" }}>
            {faqs.map((item, i) => (
              <div
                key={i}
                style={{
                  borderTop: "1px solid var(--soft-border)",
                  padding: "28px 0",
                }}
              >
                <p
                  style={{
                    fontFamily: "var(--font-cormorant), serif",
                    fontSize: "20px",
                    fontWeight: 500,
                    color: "var(--covenant-green-dark)",
                    lineHeight: 1.35,
                    marginBottom: "12px",
                  }}
                >
                  {item.q}
                </p>
                <p
                  style={{
                    fontFamily: "var(--font-inter), sans-serif",
                    fontSize: "14px",
                    color: "var(--stone-text)",
                    lineHeight: 1.75,
                  }}
                >
                  {item.a}
                </p>
              </div>
            ))}
            <div style={{ borderTop: "1px solid var(--soft-border)" }} />
          </div>

          <div
            style={{
              backgroundColor: "var(--soft-sage)",
              border: "1px solid var(--soft-border)",
              borderRadius: "4px",
              padding: "32px",
              marginTop: "56px",
              textAlign: "center",
            }}
          >
            <p
              style={{
                fontFamily: "var(--font-cormorant), serif",
                fontSize: "22px",
                fontWeight: 400,
                color: "var(--covenant-green)",
                marginBottom: "12px",
              }}
            >
              Still need help?
            </p>
            <p
              style={{
                fontFamily: "var(--font-inter), sans-serif",
                fontSize: "14px",
                color: "var(--stone-text)",
                lineHeight: 1.65,
                marginBottom: "20px",
              }}
            >
              Write to us and we will get back to you.
            </p>
            <a
              href={`mailto:${siteConfig.supportEmail}`}
              style={{
                display: "inline-block",
                backgroundColor: "var(--covenant-green)",
                color: "var(--warm-white)",
                fontFamily: "var(--font-inter), sans-serif",
                fontSize: "13px",
                fontWeight: 500,
                letterSpacing: "0.04em",
                textDecoration: "none",
                padding: "13px 28px",
                borderRadius: "4px",
              }}
            >
              {siteConfig.supportEmail}
            </a>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
