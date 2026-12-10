/**
 * The site icon (favicon, home-screen icon), drawn by next/og: the brand mark of `IconChip`, a "g" and
 * the semicolon, in white on a Deep Black square with the comma corner, so it reads at 16px on light and
 * dark tabs alike. Sized from `size` (the square's side); inline styles only, every box `display: flex`.
 */

// DESIGN.md tokens: Deep Black, Mist Grey.
const ink = "#151515";
const mist = "#b7c0c1";

export const BrandIcon = ({ size, corner = true }: { size: number; corner?: boolean }) => {
  const radius = Math.round(size * 0.22);
  const unit = size / 100;
  return (
    <div
      style={{
        width: "100%",
        height: "100%",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        background: ink,
        // The comma corner: square bottom-left. Apple rounds home-screen icons itself, so it gets none.
        borderRadius: corner ? `${radius}px ${radius}px ${radius}px 0` : 0,
      }}
    >
      <div
        style={{
          display: "flex",
          alignItems: "flex-end",
          gap: 4 * unit,
          // Lifts the pair so the "g" and its descender sit optically centred.
          marginTop: -14 * unit,
        }}
      >
        <div
          style={{
            fontFamily: "League Spartan",
            fontWeight: 700,
            fontSize: 72 * unit,
            lineHeight: 1,
            color: "#ffffff",
            display: "flex",
          }}
        >
          g
        </div>
        {/* The semicolon: a round dot over a comma with a square bottom-left corner. */}
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            gap: 4 * unit,
            marginBottom: 17 * unit,
          }}
        >
          <div style={{ width: 13 * unit, height: 13 * unit, borderRadius: 13 * unit, background: mist }} />
          <div
            style={{
              width: 13 * unit,
              height: 17 * unit,
              borderRadius: `${13 * unit}px ${13 * unit}px ${13 * unit}px 0`,
              background: mist,
            }}
          />
        </div>
      </div>
    </div>
  );
};
