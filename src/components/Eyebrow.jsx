import { C } from "../theme";

// `dark`: true on dark backgrounds (bright teal), false on light ones (deep teal for contrast).
export default function Eyebrow({ children, dark = false }) {
  return (
    <div
      className="font-mono"
      style={{
        color: dark ? C.teal : C.tealDeep,
        fontSize: 12,
        letterSpacing: "0.14em",
        fontWeight: 600,
        textTransform: "uppercase",
        marginBottom: 14,
      }}
    >
      {children}
    </div>
  );
}
