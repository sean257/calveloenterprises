import { C } from "../theme";
import AnimatedDarkSection from "../components/AnimatedDarkSection";
import SectionLabel from "../components/SectionLabel";
import Button from "../components/Button";
import { CONTACT } from "../data";

export default function NotFound({ setPage }) {
  const go = (id) => {
    setPage(id);
    window.scrollTo(0, 0);
  };
  return (
    <AnimatedDarkSection>
      <div style={{ maxWidth: 1180, margin: "0 auto", padding: "96px 24px 110px" }}>
        <SectionLabel
          as="h1"
          dark
          eyebrow="404"
          title="We couldn't find that page."
          sub="The link may be old or mistyped. Try one of these instead."
        />
        <div style={{ display: "flex", gap: 12, flexWrap: "wrap", marginTop: 28 }}>
          <Button onClick={() => go("home")}>Go to the homepage</Button>
          <Button tone="outline" onClick={() => go("services")}>
            Our services
          </Button>
          <Button tone="outline" onClick={() => go("contact")}>
            Contact us
          </Button>
        </div>
        <p
          className="font-body"
          style={{ color: C.mutedOnDark, fontSize: 14, marginTop: 28, marginBottom: 0 }}
        >
          Looking for something specific? Email{" "}
          <a href={`mailto:${CONTACT.email}`} style={{ color: C.teal }}>
            {CONTACT.email}
          </a>{" "}
          and we&apos;ll point you to it.
        </p>
      </div>
    </AnimatedDarkSection>
  );
}
