import { C, toneAt, TONE_GRADIENTS } from "../theme";
import { Diamond, NodeList } from "./Icons";

function Tag({ children, color = C.tealDeep }) {
  return (
    <span
      className="font-body"
      style={{
        fontSize: 12,
        fontWeight: 600,
        color,
        border: `1px solid ${C.paperDim}`,
        background: C.white,
        borderRadius: 999,
        padding: "4px 10px",
        whiteSpace: "nowrap",
      }}
    >
      {children}
    </span>
  );
}

function Results({ results, tone, large }) {
  const [accent] = TONE_GRADIENTS[tone] || TONE_GRADIENTS.teal;
  return (
    <div
      style={{
        display: "grid",
        gridTemplateColumns: "repeat(auto-fit, minmax(120px, 1fr))",
        gap: 12,
      }}
    >
      {results.map((r, i) => (
        <div
          key={i}
          style={{
            borderTop: `3px solid ${accent}`,
            paddingTop: 10,
          }}
        >
          <div
            className="font-display"
            style={{ fontSize: large ? 30 : 24, fontWeight: 700, color: C.ink, lineHeight: 1.1 }}
          >
            {r.value}
          </div>
          <div
            className="font-body"
            style={{ fontSize: 12.5, color: C.muted, lineHeight: 1.45, marginTop: 4 }}
          >
            {r.label}
          </div>
        </div>
      ))}
    </div>
  );
}

/** Compact card for the homepage teaser. */
export function CaseStudySummary({ study, index, onClick }) {
  const tone = toneAt(index, 3);
  return (
    <button
      type="button"
      onClick={onClick}
      className="foc font-body"
      style={{
        textAlign: "left",
        font: "inherit",
        border: `1px solid ${C.paperDim}`,
        borderRadius: 16,
        padding: 26,
        background: C.paper,
        cursor: "pointer",
        display: "flex",
        flexDirection: "column",
        gap: 16,
        transition: "box-shadow .3s ease, transform .3s ease",
      }}
      onMouseEnter={(e) => {
        e.currentTarget.style.boxShadow = "0 8px 16px rgba(0,0,0,0.06)";
        e.currentTarget.style.transform = "translateY(-3px)";
      }}
      onMouseLeave={(e) => {
        e.currentTarget.style.boxShadow = "none";
        e.currentTarget.style.transform = "translateY(0)";
      }}
    >
      <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
        <Diamond Icon={study.icon} tone={tone} size={40} />
        <Tag>{study.industry}</Tag>
      </div>
      <div
        className="font-display"
        style={{ fontWeight: 700, fontSize: 18, color: C.ink, lineHeight: 1.3 }}
      >
        {study.title}
      </div>
      <div style={{ fontSize: 13.5, color: C.muted }}>{study.client}</div>
      <div style={{ marginTop: "auto" }}>
        <Results results={study.results.slice(0, 2)} tone={tone} />
      </div>
    </button>
  );
}

/** Full case study for the Case Studies page. */
export function CaseStudyDetail({ study, index }) {
  const tone = toneAt(index, 3);
  const heading = { fontSize: 12, fontWeight: 600, letterSpacing: 1.2, color: C.tealDeep };
  return (
    <article
      id={study.id}
      className="font-body"
      style={{
        background: C.white,
        border: `1px solid ${C.paperDim}`,
        borderRadius: 20,
        padding: "clamp(22px, 4vw, 40px)",
        scrollMarginTop: 100,
      }}
    >
      <div style={{ display: "flex", alignItems: "center", gap: 16, flexWrap: "wrap" }}>
        <Diamond Icon={study.icon} tone={tone} size={48} />
        <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
          <Tag>{study.industry}</Tag>
          {study.services.map((s) => (
            <Tag key={s} color={C.muted}>
              {s}
            </Tag>
          ))}
        </div>
      </div>
      <h2
        className="font-display"
        style={{
          fontSize: "clamp(22px, 3vw, 30px)",
          fontWeight: 700,
          color: C.ink,
          lineHeight: 1.2,
          margin: "22px 0 6px",
        }}
      >
        {study.title}
      </h2>
      <div style={{ fontSize: 14, color: C.muted }}>{study.client}</div>

      <div
        className="rgrid"
        style={{
          "--rg-base": "1fr",
          "--rg-md": "1fr 1fr",
          "--rg-gap": "32px",
          marginTop: 30,
        }}
      >
        <div>
          <div style={heading}>THE CHALLENGE</div>
          <p style={{ color: C.text, fontSize: 15, lineHeight: 1.7, margin: "10px 0 0" }}>
            {study.challenge}
          </p>
        </div>
        <div>
          <div style={{ ...heading, marginBottom: 12 }}>WHAT WE DID</div>
          <div style={{ fontSize: 14.5, color: C.text, lineHeight: 1.55 }}>
            <NodeList items={study.approach} tone={tone} />
          </div>
        </div>
      </div>

      <div
        style={{
          marginTop: 32,
          padding: "22px 22px 24px",
          background: C.paper,
          borderRadius: 14,
        }}
      >
        <div style={{ ...heading, marginBottom: 14 }}>THE RESULTS</div>
        <Results results={study.results} tone={tone} large />
      </div>

      {study.quote && (
        <blockquote
          style={{
            margin: "28px 0 0",
            paddingLeft: 18,
            borderLeft: `3px solid ${C.gold}`,
          }}
        >
          <p
            style={{ margin: 0, fontSize: 16, lineHeight: 1.65, color: C.ink, fontStyle: "italic" }}
          >
            “{study.quote}”
          </p>
          {study.quoteBy && (
            <footer style={{ marginTop: 8, fontSize: 13, color: C.muted }}>{study.quoteBy}</footer>
          )}
        </blockquote>
      )}
    </article>
  );
}
