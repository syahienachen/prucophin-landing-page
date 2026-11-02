import { ImageResponse } from "next/og";

export const alt = "PRUCOPHIN. Think Wisely. Build Meaningfully.";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

/*
  The card is built from the wordmark the same way the footer builds it:
  four letter-pairs knocked out of their own blocks, in the brand's four
  colours, on the brand's black.
*/
const PAIRS = [
  { pair: "PRU", colour: "#FF5A1F" },
  { pair: "CO", colour: "#F04427" },
  { pair: "PH", colour: "#C9232B" },
  { pair: "IN", colour: "#F5F5F5" },
];

export default async function OpengraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          background: "#0A0A0A",
          padding: 72,
          fontFamily: "sans-serif",
        }}
      >
        <div style={{ display: "flex", gap: 12, height: 320 }}>
          {PAIRS.map((group) => (
            <div
              key={group.pair}
              style={{
                display: "flex",
                flex: 1,
                alignItems: "center",
                justifyContent: "center",
                background: group.colour,
                color: group.pair === "IN" ? "#0A0A0A" : "#0A0A0A",
                fontSize: 76,
                fontWeight: 800,
                letterSpacing: 2,
              }}
            >
              {group.pair}
            </div>
          ))}
        </div>

        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ display: "flex", fontSize: 64, color: "#F5F5F5", fontWeight: 800 }}>
            Think Wisely. Build Meaningfully.
          </div>
          <div style={{ display: "flex", marginTop: 20, fontSize: 30, color: "#B8B8B8" }}>
            A creative technology and IT solutions partner.
          </div>
        </div>
      </div>
    ),
    size,
  );
}
