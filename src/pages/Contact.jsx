import { useEffect, useState } from "react";
import { Mail, Phone, MessageCircle, Copy, Check } from "lucide-react";
import { C } from "../theme";
import { CONTACT } from "../data";
import AnimatedDarkSection from "../components/AnimatedDarkSection";
import SectionLabel from "../components/SectionLabel";
import Button from "../components/Button";
import { Diamond } from "../components/Icons";
// Self-hosted Unsplash photos; see src/assets/photos/CREDITS.md
import heroContact from "../assets/photos/hero-1573165231977-3f0e27806045.webp";

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

function validate(form) {
  const errors = {};
  if (!form.name.trim()) errors.name = "Please enter your name.";
  if (!form.email.trim()) errors.email = "Please enter your email address.";
  else if (!EMAIL_RE.test(form.email.trim()))
    errors.email = "That email address doesn't look right.";
  if (!form.message.trim()) errors.message = "Please tell us a little about what you need.";
  return errors;
}

function ContactCard({ href, icon, tone, label, value, external }) {
  return (
    <a
      href={href}
      target={external ? "_blank" : undefined}
      rel={external ? "noreferrer" : undefined}
      className="foc"
      style={{
        textDecoration: "none",
        background: C.white,
        border: `1px solid ${C.paperDim}`,
        borderRadius: 16,
        padding: 22,
        display: "flex",
        gap: 16,
        alignItems: "center",
      }}
    >
      <Diamond Icon={icon} tone={tone} size={44} />
      <div>
        <div
          className="font-mono"
          style={{ fontSize: 11, color: C.muted, letterSpacing: "0.1em", marginBottom: 4 }}
        >
          {label}
        </div>
        <div className="font-body" style={{ fontWeight: 600, color: C.ink }}>
          {value}
        </div>
      </div>
    </a>
  );
}

export default function Contact() {
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const [service, setService] = useState(null);
  const [errors, setErrors] = useState({});
  const [sent, setSent] = useState(null); // { subject, body } once the email app was opened
  const [copied, setCopied] = useState(false);

  // A service page can hand over a pre-written enquiry via sessionStorage.
  useEffect(() => {
    const raw = window.sessionStorage.getItem("calveloServiceLead");
    if (!raw) return;
    window.sessionStorage.removeItem("calveloServiceLead");
    try {
      const lead = JSON.parse(raw);
      if (lead?.service) setService(lead.service);
      if (lead?.message) setForm((prev) => ({ ...prev, message: lead.message }));
    } catch (error) {
      console.error("Unable to parse service lead data", error);
    }
  }, []);

  const update = (field) => (e) => {
    setForm({ ...form, [field]: e.target.value });
    if (errors[field]) setErrors({ ...errors, [field]: undefined });
  };

  const submit = (e) => {
    e.preventDefault();
    const found = validate(form);
    setErrors(found);
    if (Object.keys(found).length) {
      document.getElementById(`contact-${Object.keys(found)[0]}`)?.focus();
      return;
    }
    const subject = service ? `Enquiry: ${service}` : "Website enquiry";
    const body = `${form.message.trim()}\n\n${form.name.trim()}\n${form.email.trim()}`;
    setSent({ subject, body });
    setCopied(false);
    window.location.href = `mailto:${CONTACT.email}?subject=${encodeURIComponent(
      subject
    )}&body=${encodeURIComponent(body)}`;
  };

  const copyMessage = async () => {
    try {
      await navigator.clipboard.writeText(`Subject: ${sent.subject}\n\n${sent.body}`);
      setCopied(true);
    } catch {
      setCopied(false);
    }
  };

  const inputStyle = (hasError) => ({
    width: "100%",
    padding: "12px 14px",
    borderRadius: 10,
    border: `1px solid ${hasError ? "#D64545" : C.paperDim}`,
    fontFamily: "'Inter',sans-serif",
    fontSize: 14.5,
    background: C.white,
    color: C.text,
    boxSizing: "border-box",
  });
  const labelStyle = {
    fontSize: 13,
    fontWeight: 600,
    color: C.text,
    display: "block",
    marginBottom: 6,
  };
  const errorStyle = { color: "#B42318", fontSize: 12.5, marginTop: 6 };

  const field = (name, label, input) => (
    <div>
      <label htmlFor={`contact-${name}`} className="font-body" style={labelStyle}>
        {label}
      </label>
      {input}
      {errors[name] && (
        <div id={`contact-${name}-error`} className="font-body" style={errorStyle}>
          {errors[name]}
        </div>
      )}
    </div>
  );
  const a11y = (name) => ({
    id: `contact-${name}`,
    name,
    required: true,
    "aria-invalid": errors[name] ? true : undefined,
    "aria-describedby": errors[name] ? `contact-${name}-error` : undefined,
  });

  return (
    <>
      <AnimatedDarkSection images={[{ src: heroContact }]}>
        <div style={{ maxWidth: 1180, margin: "0 auto", padding: "64px 24px 56px" }}>
          <SectionLabel
            as="h1"
            dark
            eyebrow="Contact"
            title="Let's talk about what's next."
            sub="Contact Calvelo Enterprises to speak with business consultants in Harare about IT services, digital transformation, and technology solutions."
          />
        </div>
      </AnimatedDarkSection>
      <section style={{ background: C.paper }}>
        <div
          style={{
            maxWidth: 1180,
            margin: "0 auto",
            padding: "64px 24px 100px",
            "--rg-base": "1fr",
            "--rg-md": "0.9fr 1.1fr",
            "--rg-gap": "40px",
          }}
          className="rgrid"
        >
          <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
            <ContactCard
              href={`mailto:${CONTACT.email}`}
              icon={Mail}
              tone="gold"
              label="EMAIL"
              value={CONTACT.email}
            />
            <ContactCard
              href={`tel:${CONTACT.phone.replace(/\s/g, "")}`}
              icon={Phone}
              tone="teal"
              label="PHONE"
              value={CONTACT.phone}
            />
            <ContactCard
              href={CONTACT.whatsapp}
              icon={MessageCircle}
              tone="mint"
              label="WHATSAPP"
              value="Chat with us on WhatsApp"
              external
            />
          </div>
          <div
            style={{
              background: C.white,
              border: `1px solid ${C.paperDim}`,
              borderRadius: 18,
              padding: 32,
            }}
          >
            <div
              className="font-display"
              style={{ fontWeight: 700, fontSize: 19, color: C.ink, marginBottom: 20 }}
            >
              Send a message
            </div>
            <form
              onSubmit={submit}
              noValidate
              style={{ display: "flex", flexDirection: "column", gap: 14 }}
            >
              {field(
                "name",
                "Name",
                <input
                  {...a11y("name")}
                  className="foc"
                  style={inputStyle(errors.name)}
                  value={form.name}
                  onChange={update("name")}
                  placeholder="Your name"
                  autoComplete="name"
                />
              )}
              {field(
                "email",
                "Email",
                <input
                  {...a11y("email")}
                  className="foc"
                  style={inputStyle(errors.email)}
                  value={form.email}
                  onChange={update("email")}
                  placeholder="you@company.com"
                  type="email"
                  autoComplete="email"
                />
              )}
              {field(
                "message",
                "Message",
                <textarea
                  {...a11y("message")}
                  className="foc"
                  style={{ ...inputStyle(errors.message), minHeight: 120, resize: "vertical" }}
                  value={form.message}
                  onChange={update("message")}
                  placeholder="Tell us what you're working on"
                />
              )}
              <div style={{ marginTop: 6 }}>
                <Button tone="dark" type="submit">
                  Send message
                </Button>
              </div>
              <p className="font-body" style={{ margin: 0, fontSize: 12.5, color: C.muted }}>
                This opens your email app with your message ready to send.
              </p>
            </form>

            {sent && (
              <div
                role="status"
                className="font-body"
                style={{
                  marginTop: 22,
                  padding: 18,
                  borderRadius: 12,
                  background: C.paper,
                  border: `1px solid ${C.paperDim}`,
                  fontSize: 14,
                  lineHeight: 1.6,
                  color: C.text,
                }}
              >
                <div style={{ fontWeight: 600, color: C.ink, marginBottom: 6 }}>
                  Didn&apos;t see your email app open?
                </div>
                Copy your message and send it to{" "}
                <a href={`mailto:${CONTACT.email}`} style={{ color: C.tealDeep, fontWeight: 600 }}>
                  {CONTACT.email}
                </a>
                , or reach us on{" "}
                <a
                  href={CONTACT.whatsapp}
                  target="_blank"
                  rel="noreferrer"
                  style={{ color: C.tealDeep, fontWeight: 600 }}
                >
                  WhatsApp
                </a>
                .
                <div style={{ marginTop: 12 }}>
                  <Button
                    tone="outlineInk"
                    size="sm"
                    icon={copied ? Check : Copy}
                    onClick={copyMessage}
                  >
                    {copied ? "Copied" : "Copy message"}
                  </Button>
                </div>
              </div>
            )}
          </div>
        </div>
      </section>
    </>
  );
}
