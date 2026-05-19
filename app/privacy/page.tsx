import type { Metadata } from "next";
import Header from "../../components/Header";
import Footer from "../../components/Footer";
import { siteConfig } from "../../lib/siteConfig";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: "How COVER collects, uses, and protects your information.",
};

export default function PrivacyPage() {
  return (
    <div style={{ display: "flex", flexDirection: "column", minHeight: "100vh" }}>
      <Header />

      <main style={{ flex: 1, padding: "72px 24px 96px" }}>
        <div style={{ maxWidth: "720px", margin: "0 auto" }}>
          <p style={eyebrowStyle}>Privacy Policy</p>

          <h1 style={h1Style}>How we handle your information</h1>

          <p style={metaStyle}>
            Effective date: {siteConfig.legal.effectiveDate}
          </p>

          <div style={dividerStyle} />

          <p style={bodyStyle}>
            COVER is a prayer community app. We take the privacy of the requests entrusted to this app seriously. This policy explains what we collect, why we collect it, and what we do not do with it.
          </p>

          <h2 style={h2Style}>What we collect</h2>

          <p style={bodyStyle}>
            <strong style={{ fontWeight: 600, color: "var(--stone-text-dark)" }}>Account information.</strong> If you create an account, we collect your email address and a display name of your choosing. We use email-based one-time codes to verify your identity. We do not store passwords.
          </p>

          <p style={bodyStyle}>
            <strong style={{ fontWeight: 600, color: "var(--stone-text-dark)" }}>Prayer requests and testimonies.</strong> If you submit a prayer request or a testimony, that content is stored on our servers. You choose whether it is visible to the community or private. Content you mark private is not shared with other users.
          </p>

          <p style={bodyStyle}>
            <strong style={{ fontWeight: 600, color: "var(--stone-text-dark)" }}>Usage events.</strong> When you are signed in, we record anonymous events to understand how the app is used: which tabs are opened, whether a prayer cover was completed, whether a testimony was submitted. We do not record the text of any prayer request or testimony in these events.
          </p>

          <p style={bodyStyle}>
            <strong style={{ fontWeight: 600, color: "var(--stone-text-dark)" }}>Device information.</strong> We record the platform (iOS or Android) and app version associated with each event. We do not collect device identifiers, advertising IDs, or location data.
          </p>

          <h2 style={h2Style}>What we do not collect</h2>

          <ul style={listStyle}>
            {[
              "The text of prayer requests in usage events",
              "The text of testimonies in usage events",
              "Location data of any kind",
              "Device hardware identifiers or advertising IDs",
              "Network or carrier information",
              "Information from users in local mode (no account)",
            ].map((item) => (
              <li key={item} style={listItemStyle}>
                {item}
              </li>
            ))}
          </ul>

          <h2 style={h2Style}>How we use your information</h2>

          <p style={bodyStyle}>
            We use your email address to authenticate you and to send account-related communications. We do not send marketing emails. We use usage events to understand whether the core functions of the app are working and being used. This data is not shared with third parties and is not used to build advertising profiles.
          </p>

          <h2 style={h2Style}>Content moderation</h2>

          <p style={bodyStyle}>
            Prayer requests are reviewed by an automated moderation layer before they appear to others. This review is performed using a third-party AI service (OpenAI). The text of a request is sent to that service for review and is not retained by the service beyond the scope of that request, subject to OpenAI's data processing terms. Requests are never used to train AI models under our data processing agreement.
          </p>

          <p style={bodyStyle}>
            Our team may also review flagged content manually as part of the moderation process.
          </p>

          <h2 style={h2Style}>Data storage</h2>

          <p style={bodyStyle}>
            Your data is stored using Supabase, a managed database service hosted in the United States. By using COVER, you consent to your data being processed in the United States.
          </p>

          <h2 style={h2Style}>Data sharing</h2>

          <p style={bodyStyle}>
            We do not sell your personal information. We do not share it with third parties for advertising purposes. We share data only with service providers that help us operate the app (database hosting, content moderation), and only to the extent necessary for those services.
          </p>

          <h2 style={h2Style}>Your rights</h2>

          <p style={bodyStyle}>
            You may request access to the data we hold about you, ask us to correct inaccurate data, or request that your account and associated data be deleted. To make any of these requests, contact us at{" "}
            <a
              href={`mailto:${siteConfig.supportEmail}`}
              style={{ color: "var(--covenant-green)", textDecoration: "underline" }}
            >
              {siteConfig.supportEmail}
            </a>
            .
          </p>

          <p style={bodyStyle}>
            If you are located in the European Economic Area or the United Kingdom, you may have additional rights under applicable data protection law. To exercise these rights, contact us using the address at the bottom of this policy. We will respond to verified requests within 30 days.
          </p>

          <h2 style={h2Style}>Children</h2>

          <p style={bodyStyle}>
            COVER is not directed at children under the age of 13. We do not knowingly collect personal information from anyone under 13. If you believe a child under 13 has provided us with personal information, please contact us.
          </p>

          <h2 style={h2Style}>Changes to this policy</h2>

          <p style={bodyStyle}>
            If we make material changes to this policy, we will update the effective date above and provide notice through the app. Your continued use of COVER after changes take effect constitutes acceptance of the updated policy.
          </p>

          <h2 style={h2Style}>Contact</h2>

          <p style={bodyStyle}>
            Questions about this policy may be directed to{" "}
            <a
              href={`mailto:${siteConfig.supportEmail}`}
              style={{ color: "var(--covenant-green)", textDecoration: "underline" }}
            >
              {siteConfig.supportEmail}
            </a>
            . We are based in {siteConfig.legal.jurisdiction}.
          </p>
        </div>
      </main>

      <Footer />
    </div>
  );
}

const eyebrowStyle: React.CSSProperties = {
  fontFamily: "var(--font-inter), sans-serif",
  fontSize: "10px",
  fontWeight: 600,
  letterSpacing: "0.18em",
  color: "var(--antique-gold)",
  textTransform: "uppercase",
  marginBottom: "20px",
};

const h1Style: React.CSSProperties = {
  fontFamily: "var(--font-cormorant), serif",
  fontSize: "clamp(32px, 5vw, 48px)",
  fontWeight: 400,
  color: "var(--covenant-green-dark)",
  lineHeight: 1.2,
  marginBottom: "16px",
};

const metaStyle: React.CSSProperties = {
  fontFamily: "var(--font-inter), sans-serif",
  fontSize: "12px",
  color: "var(--stone-text)",
  marginBottom: "32px",
};

const dividerStyle: React.CSSProperties = {
  width: "40px",
  height: "2px",
  backgroundColor: "var(--antique-gold)",
  marginBottom: "36px",
};

const bodyStyle: React.CSSProperties = {
  fontFamily: "var(--font-inter), sans-serif",
  fontSize: "15px",
  color: "var(--stone-text)",
  lineHeight: 1.8,
  marginBottom: "20px",
};

const h2Style: React.CSSProperties = {
  fontFamily: "var(--font-cormorant), serif",
  fontSize: "24px",
  fontWeight: 500,
  color: "var(--covenant-green-dark)",
  lineHeight: 1.3,
  marginTop: "48px",
  marginBottom: "14px",
};

const listStyle: React.CSSProperties = {
  listStyle: "none",
  padding: 0,
  margin: "0 0 20px 0",
};

const listItemStyle: React.CSSProperties = {
  fontFamily: "var(--font-inter), sans-serif",
  fontSize: "14px",
  color: "var(--stone-text)",
  lineHeight: 1.7,
  paddingLeft: "16px",
  marginBottom: "6px",
  borderLeft: "2px solid var(--soft-border-dark)",
  paddingTop: "2px",
  paddingBottom: "2px",
};
