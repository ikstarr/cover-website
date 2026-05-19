const steps = [
  {
    label: "Ask",
    description: "Bring a prayer request. Share as much or as little as you choose.",
  },
  {
    label: "Cover",
    description: "Hold another person's request in intentional, focused prayer.",
  },
  {
    label: "Stand",
    description: "Make a commitment to return and pray for a request again.",
  },
  {
    label: "Testify",
    description: "Share what you have witnessed when a prayer is answered.",
  },
  {
    label: "Witness",
    description: "Founding members who shaped this community from the beginning.",
  },
];

export default function SacredLoop() {
  return (
    <section
      id="how-it-works"
      style={{
        borderTop: "1px solid var(--soft-border)",
        borderBottom: "1px solid var(--soft-border)",
        padding: "72px 24px",
        backgroundColor: "var(--warm-white)",
      }}
    >
      <div style={{ maxWidth: "1100px", margin: "0 auto" }}>
        <p
          style={{
            fontFamily: "var(--font-inter), sans-serif",
            fontSize: "10px",
            fontWeight: 600,
            letterSpacing: "0.18em",
            color: "var(--antique-gold)",
            textTransform: "uppercase",
            marginBottom: "16px",
          }}
        >
          The Five-Part Loop
        </p>
        <h2
          style={{
            fontFamily: "var(--font-cormorant), serif",
            fontSize: "clamp(28px, 4vw, 40px)",
            fontWeight: 400,
            color: "var(--covenant-green-dark)",
            lineHeight: 1.25,
            marginBottom: "48px",
            maxWidth: "560px",
          }}
        >
          A complete cycle of intercession and testimony.
        </h2>

        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(180px, 1fr))",
            gap: "1px",
            backgroundColor: "var(--soft-border)",
            border: "1px solid var(--soft-border)",
            borderRadius: "4px",
            overflow: "hidden",
          }}
        >
          {steps.map((step, i) => (
            <div
              key={step.label}
              style={{
                backgroundColor: "var(--warm-white)",
                padding: "32px 24px",
              }}
            >
              <p
                style={{
                  fontFamily: "var(--font-inter), sans-serif",
                  fontSize: "10px",
                  fontWeight: 600,
                  letterSpacing: "0.14em",
                  color: "var(--antique-gold)",
                  textTransform: "uppercase",
                  marginBottom: "8px",
                }}
              >
                {String(i + 1).padStart(2, "0")}
              </p>
              <p
                style={{
                  fontFamily: "var(--font-cormorant), serif",
                  fontSize: "22px",
                  fontWeight: 500,
                  color: "var(--covenant-green)",
                  marginBottom: "10px",
                  lineHeight: 1.2,
                }}
              >
                {step.label}
              </p>
              <p
                style={{
                  fontFamily: "var(--font-inter), sans-serif",
                  fontSize: "13px",
                  color: "var(--stone-text)",
                  lineHeight: 1.65,
                }}
              >
                {step.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
