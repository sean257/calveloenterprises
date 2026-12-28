import { ArrowRight } from "lucide-react";
import { C } from "../theme";

export default function Button({
  children,
  tone = "gold",
  onClick,
  icon: Icon = ArrowRight,
  size = "md",
  style = {},
  href,
  target,
  rel,
  type,
}) {
  const base = {
    display: "inline-flex",
    alignItems: "center",
    gap: 8,
    fontWeight: 600,
    borderRadius: 999,
    cursor: "pointer",
    border: "none",
    fontFamily: "'Inter',sans-serif",
  };
  const pad =
    size === "lg" ? { padding: "14px 26px", fontSize: 15 } : { padding: "11px 20px", fontSize: 14 };
  const styles =
    tone === "gold"
      ? { background: C.gold, color: C.ink }
      : tone === "outline"
        ? { background: "transparent", color: C.white, border: `1px solid rgba(255,255,255,0.35)` }
        : tone === "outlineInk"
          ? { background: "transparent", color: C.ink, border: `1px solid rgba(10,27,51,0.25)` }
          : { background: C.ink, color: C.white };
  const Component = href ? "a" : "button";
  return (
    <Component
      onClick={onClick}
      href={href}
      target={target}
      rel={rel}
      type={href ? undefined : type || "button"}
      className="foc"
      style={{
        ...base,
        ...pad,
        ...styles,
        textDecoration: href ? "none" : undefined,
        transition: "transform .15s ease, opacity .15s ease",
        ...style,
      }}
      onMouseEnter={(e) => (e.currentTarget.style.transform = "translateY(-2px)")}
      onMouseLeave={(e) => (e.currentTarget.style.transform = "translateY(0)")}
    >
      {children} <Icon size={16} aria-hidden="true" />
    </Component>
  );
}
