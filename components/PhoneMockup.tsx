const actions = [
  { num: "01", label: "Ask",     note: "Submit a prayer request" },
  { num: "02", label: "Cover",   note: "Pray over another's request" },
  { num: "03", label: "Stand",   note: "Commit to pray again" },
  { num: "04", label: "Testify", note: "Record what you witnessed" },
  { num: "05", label: "Witness", note: "Founding members" },
];

export default function PhoneMockup() {
  return (
    <div
      aria-hidden="true"
      style={{
        width: "230px",
        flexShrink: 0,
        alignSelf: "flex-start",
        marginTop: "8px",
      }}
    >
      {/* Phone shell */}
      <div
        style={{
          width: "230px",
          borderRadius: "40px",
          border: "2px solid var(--covenant-green)",
          backgroundColor: "var(--sanctuary-cream)",
          overflow: "hidden",
          boxShadow: "0 12px 40px rgba(0, 103, 79, 0.10)",
          position: "relative",
        }}
      >
        {/* Status bar + notch area */}
        <div
          style={{
            height: "44px",
            backgroundColor: "var(--sanctuary-cream)",
            display: "flex",
            alignItems: "flex-end",
            justifyContent: "center",
            paddingBottom: "8px",
          }}
        >
          <div
            style={{
              width: "72px",
              height: "18px",
              borderRadius: "10px",
              backgroundColor: "var(--covenant-green)",
              opacity: 0.12,
            }}
          />
        </div>

        {/* Screen header */}
        <div
          style={{
            padding: "16px 20px 12px",
            borderBottom: "1px solid var(--soft-border)",
          }}
        >
          <p
            style={{
              fontFamily: "var(--font-cormorant), serif",
              fontSize: "17px",
              fontWeight: 600,
              color: "var(--covenant-green)",
              letterSpacing: "0.04em",
              margin: 0,
            }}
          >
            COVER
          </p>
        </div>

        {/* Action rows */}
        <div style={{ padding: "8px 0 12px" }}>
          {actions.map((action, i) => (
            <div
              key={action.label}
              style={{
                display: "flex",
                alignItems: "center",
                padding: "11px 20px",
                borderBottom:
                  i < actions.length - 1
                    ? "1px solid var(--soft-border)"
                    : "none",
                gap: "12px",
              }}
            >
              <span
                style={{
                  fontFamily: "var(--font-inter), sans-serif",
                  fontSize: "9px",
                  fontWeight: 600,
                  letterSpacing: "0.1em",
                  color: "var(--antique-gold)",
                  minWidth: "20px",
                }}
              >
                {action.num}
              </span>
              <div>
                <p
                  style={{
                    fontFamily: "var(--font-cormorant), serif",
                    fontSize: "15px",
                    fontWeight: 500,
                    color: "var(--covenant-green-dark)",
                    margin: "0 0 1px",
                    lineHeight: 1.2,
                  }}
                >
                  {action.label}
                </p>
                <p
                  style={{
                    fontFamily: "var(--font-inter), sans-serif",
                    fontSize: "9px",
                    color: "var(--stone-text)",
                    margin: 0,
                    lineHeight: 1.4,
                  }}
                >
                  {action.note}
                </p>
              </div>
            </div>
          ))}
        </div>

        {/* Home indicator */}
        <div
          style={{
            height: "28px",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
          }}
        >
          <div
            style={{
              width: "48px",
              height: "4px",
              borderRadius: "2px",
              backgroundColor: "var(--covenant-green)",
              opacity: 0.18,
            }}
          />
        </div>
      </div>
    </div>
  );
}
