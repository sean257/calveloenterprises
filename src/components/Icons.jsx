import { useId } from "react";
import { C, hexToRgba, TONE_GRADIENTS } from "../theme";

/*
 * IconTile: the site's icon style. A deep navy tile with a glowing gradient
 * rim, a top sheen, and the icon drawn with a gradient stroke in its tone.
 * Tiles of 40px and up get a small colour "spark" in the corner. When the
 * card around a tile is hovered, it lifts and glows (see .icon-tile in
 * index.css).
 */
export function IconTile({ Icon, tone = "teal", size = 56, spark = size >= 40 }) {
  const gradId = `ig${useId().replace(/[^a-zA-Z0-9]/g, "")}`;
  const [from, to] = TONE_GRADIENTS[tone] || TONE_GRADIENTS.teal;
  const radius = Math.round(size * 0.3);
  const rim = size >= 40 ? 1.5 : 1;
  return (
    <div
      className={size >= 40 ? "icon-tile icon-tile--lift" : "icon-tile"}
      aria-hidden="true"
      style={{
        width: size,
        height: size,
        position: "relative",
        flexShrink: 0,
        "--tile-glow": hexToRgba(from, 0.5),
        "--tile-glow-strong": hexToRgba(from, 0.75),
      }}
    >
      <div
        className="icon-tile__rim"
        style={{
          position: "absolute",
          inset: 0,
          borderRadius: radius,
          padding: rim,
          background: `linear-gradient(145deg, ${from}, ${hexToRgba(to, 0.15)} 55%, ${hexToRgba(from, 0.55)})`,
        }}
      >
        <div
          style={{
            width: "100%",
            height: "100%",
            borderRadius: radius - rim,
            position: "relative",
            overflow: "hidden",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            background: `radial-gradient(120% 90% at 20% 0%, ${hexToRgba(from, 0.3)}, transparent 60%), linear-gradient(160deg, ${C.navy}, ${C.ink})`,
          }}
        >
          <div
            style={{
              position: "absolute",
              inset: 0,
              background: "linear-gradient(180deg, rgba(255,255,255,0.16), transparent 45%)",
            }}
          />
          <svg width="0" height="0" style={{ position: "absolute" }}>
            <defs>
              <linearGradient
                id={gradId}
                gradientUnits="userSpaceOnUse"
                x1="0"
                y1="0"
                x2="24"
                y2="24"
              >
                <stop offset="0%" stopColor={from} />
                <stop offset="100%" stopColor={to} />
              </linearGradient>
            </defs>
          </svg>
          <Icon
            size={Math.round(size * 0.48)}
            stroke={`url(#${gradId})`}
            strokeWidth={size >= 40 ? 1.9 : 2.2}
            style={{ position: "relative", filter: `drop-shadow(0 0 6px ${hexToRgba(from, 0.6)})` }}
          />
        </div>
      </div>
      {spark && (
        <span
          className="icon-tile__spark"
          style={{
            position: "absolute",
            top: -3,
            right: -3,
            width: Math.max(7, Math.round(size * 0.15)),
            height: Math.max(7, Math.round(size * 0.15)),
            borderRadius: "50%",
            background: to,
            boxShadow: `0 0 0 2px ${C.white}, 0 0 10px ${to}`,
          }}
        />
      )}
    </div>
  );
}

// Kept as names the pages already use; both now draw an IconTile.
export function Diamond(props) {
  return <IconTile {...props} size={Math.round((props.size ?? 56) * 1.15)} />;
}

export function Chip({ size = 40, ...props }) {
  return <IconTile size={size} {...props} />;
}

export function NodeList({ items, tone = "teal" }) {
  const [dot] = TONE_GRADIENTS[tone] || TONE_GRADIENTS.teal;
  return (
    <ul style={{ listStyle: "none", padding: 0, margin: 0 }}>
      {items.map((it, i) => {
        const last = i === items.length - 1;
        return (
          <li key={i} style={{ display: "flex", gap: 12, paddingBottom: last ? 0 : 12 }}>
            <div
              style={{
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                width: 10,
                flexShrink: 0,
              }}
            >
              <span
                style={{
                  width: 6,
                  height: 6,
                  borderRadius: "50%",
                  marginTop: 6,
                  flexShrink: 0,
                  background: dot,
                  boxShadow: `0 0 6px ${hexToRgba(dot, 0.9)}`,
                }}
              />
              {!last && (
                <span
                  style={{
                    flex: 1,
                    width: 1,
                    marginTop: 4,
                    background: `linear-gradient(${dot}, transparent)`,
                    opacity: 0.6,
                  }}
                />
              )}
            </div>
            <span
              className="font-body"
              style={{ fontSize: 13.5, color: C.muted, lineHeight: 1.55 }}
            >
              {it}
            </span>
          </li>
        );
      })}
    </ul>
  );
}
