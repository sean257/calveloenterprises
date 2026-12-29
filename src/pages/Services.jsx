import { C, toneAt } from "../theme";
import { SERVICES } from "../data";
import AnimatedDarkSection from "../components/AnimatedDarkSection";
import SectionLabel from "../components/SectionLabel";
import Button from "../components/Button";
import BookCallButton from "../components/BookCallButton";
import { Diamond, NodeList } from "../components/Icons";
// Self-hosted Unsplash photos; see src/assets/photos/CREDITS.md
import heroServices from "../assets/photos/hero-1556761175-b413da4baf72.webp";

export default function Services({ setPage }) {
  const navigate = (id) => {
    setPage(id);
    window.scrollTo(0, 0);
  };

  // Map services to their dedicated pages
  const servicePageMap = {
    0: "business-development", // Business Development & Consulting
    1: "digital-transformation", // Digital Transformation
    3: "ai-training", // AI & Applied Training
    5: "cyber-security", // Cyber Security
  };

  return (
    <>
      <AnimatedDarkSection images={[{ src: heroServices }]}>
        <div style={{ maxWidth: 1180, margin: "0 auto", padding: "64px 24px 56px" }}>
          <SectionLabel
            as="h1"
            dark
            eyebrow="Services"
            title="Business strategy and technology, under one roof."
            sub="Explore business consulting services in Zimbabwe and IT services in Harare, from software development and cloud solutions to cybersecurity, AI, and digital transformation."
          />
        </div>
      </AnimatedDarkSection>
      <section style={{ background: C.paper }}>
        <div style={{ maxWidth: 1180, margin: "0 auto", padding: "64px 24px 90px" }}>
          <div
            style={{
              "--rg-base": "1fr",
              "--rg-md": "repeat(2,1fr)",
              "--rg-lg": "repeat(3,1fr)",
              "--rg-gap": "20px",
            }}
            className="rgrid"
          >
            {SERVICES.map((s, i) => (
              <div
                key={i}
                style={{
                  background: C.white,
                  border: `1px solid ${C.paperDim}`,
                  borderRadius: 18,
                  padding: 28,
                  cursor: servicePageMap[i] ? "pointer" : "default",
                  transition: "all 0.3s ease",
                }}
                onClick={() => servicePageMap[i] && navigate(servicePageMap[i])}
                onMouseEnter={(e) => {
                  if (servicePageMap[i]) {
                    e.currentTarget.style.boxShadow = `0 12px 24px rgba(0,0,0,0.08)`;
                    e.currentTarget.style.transform = "translateY(-4px)";
                  }
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.boxShadow = "none";
                  e.currentTarget.style.transform = "translateY(0)";
                }}
              >
                <Diamond Icon={s.icon} tone={toneAt(i)} size={50} />
                <div
                  className="font-display"
                  style={{ fontWeight: 700, fontSize: 18, color: C.ink, margin: "18px 0 14px" }}
                >
                  {s.title}
                </div>
                <NodeList items={s.items} tone={toneAt(i)} />
                {servicePageMap[i] && (
                  <>
                    <Button
                      tone="gold"
                      size="sm"
                      onClick={() => navigate(servicePageMap[i])}
                      style={{ marginTop: 16, width: "100%" }}
                    >
                      {i === 5 ? "View all cyber security services & packages" : "Learn More"}
                    </Button>
                    <BookCallButton size="sm" style={{ marginTop: 12, width: "100%" }} />
                  </>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
