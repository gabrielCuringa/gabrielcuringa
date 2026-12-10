/**
 * The link preview card, drawn by next/og (Satori) rather than the browser: inline styles only, every
 * element with children is `display: flex`, and colours are literal values (no CSS variables).
 * It echoes the hero: the name with the logo's semicolon, the slogan, and the status pill.
 */

// DESIGN.md tokens: Deep Black, Slate Grey, Very Light Grey, Mist Grey.
const ink = "#151515";
const inkSoft = "#4a5354";
const surface = "#f3f4f4";
const muted = "#808d8e";

/** The card's size, also the generated PNG's. */
export const linkPreviewSize = { width: 1200, height: 630 };

export const LinkPreview = ({
  name,
  title,
  caption,
}: {
  name: string;
  /** The hero slogan. */
  title: string;
  /** Shown in the pill at the bottom: what he does and where. */
  caption: string;
}) => {
  return (
    <div
      style={{
        width: "100%",
        height: "100%",
        display: "flex",
        flexDirection: "column",
        justifyContent: "space-between",
        padding: "72px 80px",
        background: "#ffffff",
        fontFamily: "League Spartan",
        color: ink,
      }}
    >
      <div style={{ display: "flex", alignItems: "center", gap: 20 }}>
        <PreviewSemicolon />
        <div style={{ fontSize: 34, fontWeight: 700, letterSpacing: "-0.01em" }}>{name}</div>
      </div>

      <div
        style={{
          fontSize: 104,
          fontWeight: 700,
          lineHeight: 0.98,
          letterSpacing: "-0.035em",
          maxWidth: 980,
        }}
      >
        {title}
      </div>

      <div style={{ display: "flex" }}>
        <div
          style={{
            display: "flex",
            // More room above than below: League Spartan sits high in its line box (the Cap Centring Rule).
            padding: "14px 24px 10px",
            borderRadius: "16px 16px 16px 0",
            background: surface,
            color: inkSoft,
            fontSize: 30,
            fontWeight: 500,
          }}
        >
          {caption}
        </div>
      </div>
    </div>
  );
};

/** The logo's semicolon (see Brand's `Semicolon`): a dot over a comma with a square bottom-left corner. */
const PreviewSemicolon = () => {
  return (
    <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 7 }}>
      <div style={{ width: 13, height: 13, borderRadius: 13, background: muted }} />
      <div style={{ width: 13, height: 17, borderRadius: "13px 13px 13px 0", background: muted }} />
    </div>
  );
};
