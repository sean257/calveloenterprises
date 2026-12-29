import { useEffect } from "react";
import { C } from "../theme";
import { VISIBLE_CASE_STUDIES } from "../caseStudies";
import AnimatedDarkSection from "../components/AnimatedDarkSection";
import SectionLabel from "../components/SectionLabel";
import Button from "../components/Button";
import { CaseStudyDetail } from "../components/CaseStudyCard";
// Self-hosted Unsplash photos; see src/assets/photos/CREDITS.md
import heroCaseStudies from "../assets/photos/hero-1542744173-8e7e53415bb0.webp";

export default function CaseStudies({ setPage }) {
  // Support links straight to one case study, e.g. /case-studies#construction-procurement
  useEffect(() => {
    const id = window.location.hash.slice(1);
    if (id) document.getElementById(id)?.scrollIntoView();
    else window.scrollTo(0, 0);
  }, []);

  return (
    <>
      <AnimatedDarkSection images={[{ src: heroCaseStudies, position: "70% center" }]}>
        <div style={{ maxWidth: 1180, margin: "0 auto", padding: "64px 24px 56px" }}>
          <SectionLabel
            as="h1"
            dark
            eyebrow="Case studies"
            title="Real problems, practical solutions."
            sub="A selection of recent work. Client names are kept confidential, but the challenges and results are real."
          />
        </div>
      </AnimatedDarkSection>
      <section style={{ background: C.paper }}>
        <div
          style={{
            maxWidth: 980,
            margin: "0 auto",
            padding: "64px 24px 90px",
            display: "flex",
            flexDirection: "column",
            gap: 28,
          }}
        >
          {VISIBLE_CASE_STUDIES.map((study, i) => (
            <CaseStudyDetail key={study.id} study={study} index={i} />
          ))}
          <div
            style={{
              marginTop: 12,
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              flexWrap: "wrap",
              gap: 16,
            }}
          >
            <p
              className="font-display"
              style={{ margin: 0, fontSize: 20, fontWeight: 600, color: C.ink }}
            >
              Facing a similar challenge?
            </p>
            <Button
              tone="dark"
              onClick={() => {
                setPage("contact");
                window.scrollTo(0, 0);
              }}
            >
              Tell us about it
            </Button>
          </div>
        </div>
      </section>
    </>
  );
}
