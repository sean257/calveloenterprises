import { C } from "../theme";
// logo.webp is logo.png resized to 3x its 34px display size. Re-export it if the master changes.
import logo from "../assets/logo.webp";

export default function Logo({ dark = true, onClick }) {
  return (
    <button
      onClick={onClick}
      className="foc"
      style={{
        display: "flex",
        alignItems: "center",
        gap: 10,
        background: "none",
        border: "none",
        cursor: "pointer",
      }}
      aria-label="Calvelo Enterprises home"
    >
      <img
        src={logo}
        alt=""
        width={34}
        height={34}
        style={{ width: 34, height: 34, objectFit: "contain", flexShrink: 0 }}
      />
      <div style={{ textAlign: "left", lineHeight: 1.05 }}>
        <div
          className="font-display"
          style={{
            fontWeight: 700,
            fontSize: 17,
            color: dark ? C.white : C.ink,
            letterSpacing: "0.01em",
          }}
        >
          CALVELO
        </div>
        <div
          className="font-mono"
          style={{ fontSize: 9, letterSpacing: "0.22em", color: dark ? C.mutedOnDark : C.muted }}
        >
          ENTERPRISES
        </div>
      </div>
    </button>
  );
}
