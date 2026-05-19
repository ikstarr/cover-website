import type { Metadata } from "next";
import Header from "../../components/Header";
import Footer from "../../components/Footer";
import { siteConfig } from "../../lib/siteConfig";

export const metadata: Metadata = {
  title: "Terms of Use",
  description: "The terms that govern your use of COVER.",
};

export default function TermsPage() {
  return (
    <div style={{ display: "flex", flexDirection: "column", minHeight: "100vh" }}>
      <Header />

      <main style={{ flex: 1, padding: "72px 24px 96px" }}>
        <div style={{ maxWidth: "720px", margin: "0 auto" }}>
          <p style={eyebrowStyle}>Terms of Use</p>

          <h1 style={h1Style}>Terms of Use</h1>

          <p style={metaStyle}>
            Effective date: {siteConfig.legal.effectiveDate} &nbsp;|&nbsp; Jurisdiction: {siteConfig.legal.jurisdiction}
          </p>

          <div style={dividerStyle} />

          <p style={bodyStyle}>
            By downloading or using COVER, you agree to these terms. If you do not agree, do not use the app.
          </p>

          <h2 style={h2Style}>What COVER is</h2>

          <p style={bodyStyle}>
            COVER is a prayer community app. It is a space for submitting prayer requests, covering the requests of others, and sharing testimonies of answered prayer. COVER is not a counselling service, a pastoral care service, a medical service, or a crisis intervention service.
          </p>

          <div
            style={{
              backgroundColor: "#FFF4F3",
              border: "1px solid #F5C6C3",
              borderRadius: "4px",
              padding: "20px 24px",
              marginBottom: "24px",
            }}
          >
            <p
              style={{
                fontFamily: "var(--font-inter), sans-serif",
                fontSize: "14px",
                fontWeight: 600,
                color: "#6E140A",
                marginBottom: "6px",
              }}
            >
              Not for emergencies
            </p>
            <p
              style={{
                fontFamily: "var(--font-inter), sans-serif",
                fontSize: "14px",
                color: "#6E140A",
                lineHeight: 1.65,
                margin: 0,
              }}
            >
              COVER is not monitored in real time. If you or someone you know is in immediate danger, call emergency services. If you are experiencing a mental health crisis, contact a crisis line in your country.
            </p>
          </div>

          <h2 style={h2Style}>Your account</h2>

          <p style={bodyStyle}>
            You must be 13 years of age or older to create an account. You are responsible for maintaining the security of your account. We use email-based one-time codes for authentication; we do not store passwords.
          </p>

          <h2 style={h2Style}>Content you submit</h2>

          <p style={bodyStyle}>
            You retain ownership of any prayer requests or testimonies you submit. By submitting content, you grant us a limited licence to store, display, and moderate that content for the purpose of operating COVER.
          </p>

          <p style={bodyStyle}>
            All content submitted to COVER is subject to moderation. We may decline to publish, or remove, any content that does not meet our community standards. This includes content that contains hate speech, harassment, explicit material, or content that misuses the platform.
          </p>

          <p style={bodyStyle}>
            Do not submit content that contains the personal information of another person without their consent. Do not submit content that is abusive, threatening, or designed to mislead.
          </p>

          <h2 style={h2Style}>Founding Witness</h2>

          <p style={bodyStyle}>
            Founding Witness codes are granted by invitation. Each code may be redeemed once. Founding Witness status is tied to the account that redeems the code. It is not transferable. If a code was obtained through a purchase made with {siteConfig.ministry.name}, that transaction is governed by their terms and refund policy, not by these terms.
          </p>

          <p style={bodyStyle}>
            We reserve the right to revoke Founding Witness status from any account that violates these terms.
          </p>

          <h2 style={h2Style}>No payments</h2>

          <p style={bodyStyle}>
            At the time these terms take effect, COVER does not charge users for access. The app is free to download and use. No payment information is collected by COVER.
          </p>

          <h2 style={h2Style}>No warranties</h2>

          <p style={bodyStyle}>
            COVER is provided "as is" without warranties of any kind, express or implied. We do not guarantee that the app will be available at all times, free of errors, or suitable for any particular purpose. Your use of COVER is at your own risk.
          </p>

          <h2 style={h2Style}>Limitation of liability</h2>

          <p style={bodyStyle}>
            To the extent permitted by applicable law, we will not be liable for any indirect, incidental, special, or consequential damages arising out of your use of COVER. Our total liability to you for any claim arising from these terms will not exceed the amount you paid to use COVER (which is zero, unless a paid tier is introduced).
          </p>

          <h2 style={h2Style}>Termination</h2>

          <p style={bodyStyle}>
            You may delete your account at any time by contacting us. We reserve the right to suspend or terminate any account that violates these terms, without notice.
          </p>

          <h2 style={h2Style}>Changes to these terms</h2>

          <p style={bodyStyle}>
            We may update these terms from time to time. If we make material changes, we will update the effective date and provide notice through the app. Continued use of COVER after changes take effect constitutes your acceptance of the updated terms.
          </p>

          <h2 style={h2Style}>Governing law</h2>

          <p style={bodyStyle}>
            These terms are governed by the laws of {siteConfig.legal.jurisdiction}, without regard to conflict of law provisions.
          </p>

          <h2 style={h2Style}>Contact</h2>

          <p style={bodyStyle}>
            Questions about these terms may be directed to{" "}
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
