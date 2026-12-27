import fs from "node:fs";
import path from "node:path";
import { ImageResponse } from "next/og";

export const alt = "Rohit Verma — Software Engineer & Mobile App Developer";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

function getAvatarDataUri(): string | null {
  try {
    const filePath = path.join(process.cwd(), "public", "images", "avatar.png");
    const buffer = fs.readFileSync(filePath);
    return `data:image/png;base64,${buffer.toString("base64")}`;
  } catch {
    return null;
  }
}

export default function OpenGraphImage() {
  const avatarDataUri = getAvatarDataUri();

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          backgroundColor: "#F8F8F6",
          color: "#171717",
          padding: "72px 84px",
          borderTop: "8px solid #17191D",
          fontFamily: "system-ui, -apple-system, sans-serif",
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: "16px",
            fontSize: "20px",
            letterSpacing: "0.1em",
            textTransform: "uppercase",
            color: "#5C5C5C",
          }}
        >
          {avatarDataUri ? (
            <img
              src={avatarDataUri}
              alt=""
              width={44}
              height={44}
              style={{
                width: "44px",
                height: "44px",
                borderRadius: "9999px",
                objectFit: "cover",
                objectPosition: "top",
                border: "2px solid #D0D0CC",
              }}
            />
          ) : (
            <div
              style={{
                width: "12px",
                height: "12px",
                borderRadius: "9999px",
                backgroundColor: "#4668D6",
              }}
            />
          )}
          <span>Rohit Verma</span>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: "20px" }}>
          <div
            style={{
              fontSize: "64px",
              fontWeight: 500,
              lineHeight: 1.08,
              letterSpacing: "-0.03em",
              maxWidth: "900px",
            }}
          >
            I build mobile products and the systems behind them.
          </div>
          <div
            style={{
              fontSize: "26px",
              color: "#5C5C5C",
              maxWidth: "820px",
              lineHeight: 1.4,
            }}
          >
            Software Engineer · Android, React Native, Backend &amp; Open Source
          </div>
        </div>

        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            borderTop: "1px solid #E5E5E5",
            paddingTop: "24px",
            fontSize: "18px",
            color: "#5C5C5C",
          }}
        >
          <span>github.com/rohit9625</span>
          <span style={{ color: "#4668D6" }}>Portfolio</span>
        </div>
      </div>
    ),
    { ...size }
  );
}
