import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { ImageResponse } from "next/og";

export const alt =
  "Good As Gold Cyber Technologies Inc. — AI, Cybersecurity, Software Engineering & Data";
export const size = {
  width: 1200,
  height: 630,
};
export const contentType = "image/png";

export default async function OpenGraphImage() {
  const emblemBuffer = await readFile(
    join(process.cwd(), "public/images/brand-emblem.png")
  );
  const emblemSrc = `data:image/png;base64,${emblemBuffer.toString("base64")}`;

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "64px 72px",
          background:
            "radial-gradient(circle at 18% 22%, rgba(215, 181, 122, 0.24), transparent 42%), radial-gradient(circle at 86% 78%, rgba(77, 94, 121, 0.24), transparent 40%), linear-gradient(145deg, #07090d 0%, #0d1218 55%, #06070a 100%)",
          color: "#f5f3ef",
          fontFamily: "sans-serif",
          border: "2px solid rgba(215, 181, 122, 0.35)",
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: "22px" }}>
            <div
              style={{
                width: "84px",
                height: "84px",
                borderRadius: "22px",
                background: "rgba(17, 21, 28, 0.95)",
                border: "2px solid rgba(215, 181, 122, 0.5)",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
              }}
            >
              <img src={emblemSrc} alt="" width={58} height={58} />
            </div>
            <div style={{ display: "flex", flexDirection: "column", gap: "4px" }}>
              <span
                style={{
                  fontSize: "24px",
                  fontWeight: 700,
                  letterSpacing: "0.26em",
                  color: "#f5f3ef",
                }}
              >
                GOOD AS GOLD
              </span>
              <span
                style={{
                  fontSize: "14px",
                  fontWeight: 600,
                  letterSpacing: "0.24em",
                  color: "#d7b57a",
                }}
              >
                CYBER TECHNOLOGIES INC.
              </span>
            </div>
          </div>

          <div
            style={{
              padding: "10px 20px",
              borderRadius: "999px",
              border: "1px solid rgba(215, 181, 122, 0.4)",
              background: "rgba(215, 181, 122, 0.1)",
              color: "#f4d79b",
              fontSize: "14px",
              fontWeight: 600,
              letterSpacing: "0.18em",
            }}
          >
            GOODASGOLDTECH.COM
          </div>
        </div>

        <div
          style={{
            display: "flex",
            flexDirection: "column",
            gap: "20px",
            maxWidth: "960px",
          }}
        >
          <div
            style={{
              fontSize: "64px",
              fontWeight: 700,
              lineHeight: 1.06,
              letterSpacing: "-0.03em",
              color: "#ffffff",
            }}
          >
            Building the Intelligence Behind Tomorrow.
          </div>
          <div
            style={{
              fontSize: "26px",
              lineHeight: 1.4,
              color: "#d6d3cd",
            }}
          >
            Enterprise AI, Cybersecurity, Custom Software Engineering &amp; Global Talent Solutions.
          </div>
        </div>

        <div style={{ display: "flex", gap: "14px" }}>
          {[
            "AI & LLM SYSTEMS",
            "ZERO-TRUST CYBERSECURITY",
            "SOFTWARE ENGINEERING",
            "DATA & CLOUD",
          ].map((pill) => (
            <div
              key={pill}
              style={{
                padding: "10px 18px",
                borderRadius: "999px",
                border: "1px solid rgba(255, 255, 255, 0.14)",
                background: "rgba(13, 18, 23, 0.88)",
                color: "#f4d79b",
                fontSize: "13px",
                fontWeight: 600,
                letterSpacing: "0.14em",
              }}
            >
              {pill}
            </div>
          ))}
        </div>
      </div>
    ),
    {
      ...size,
    }
  );
}
