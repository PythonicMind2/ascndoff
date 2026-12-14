import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { ImageResponse } from "next/og";
import { site } from "@/content/site";

export const OG_SIZE = { width: 1200, height: 630 };
export const OG_CONTENT_TYPE = "image/png";

/**
 * Social sharing card.
 *
 * Rendered at build time from the real brand assets rather than shipped as a
 * flat file, so the logo and palette can never drift out of sync with the
 * site. Satori (which powers next/og) supports a restricted subset of CSS —
 * flexbox and explicit sizing only, which is why the styles here are inline
 * and verbose.
 */
export async function renderOgImage({
  eyebrow,
  title,
}: {
  eyebrow: string;
  title: string;
}) {
  const logo = await readFile(
    join(process.cwd(), "public", "brand", "ascnd-logo-horizontal.png"),
  );
  const logoSrc = `data:image/png;base64,${logo.toString("base64")}`;

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          backgroundColor: "#050505",
          backgroundImage:
            "radial-gradient(900px 560px at 78% 8%, #14161d 0%, #08090c 52%, #050505 100%)",
          padding: "72px 76px",
          fontFamily: "sans-serif",
        }}
      >
        {/* top rule */}
        <div
          style={{
            display: "flex",
            height: 3,
            width: "100%",
            backgroundImage:
              "linear-gradient(90deg, #00c9e8 0%, #477bff 42%, #7951f5 74%, rgba(245,245,245,0.06) 100%)",
          }}
        />

        <div style={{ display: "flex", flexDirection: "column", gap: 28 }}>
          <div
            style={{
              display: "flex",
              fontSize: 22,
              letterSpacing: 6,
              textTransform: "uppercase",
              color: "#d6b779",
              fontWeight: 600,
            }}
          >
            {eyebrow}
          </div>

          <div
            style={{
              display: "flex",
              fontSize: title.length > 104 ? 52 : title.length > 56 ? 62 : 76,
              lineHeight: 1.08,
              letterSpacing: -2,
              color: "#f5f5f5",
              fontWeight: 700,
              maxWidth: 980,
            }}
          >
            {title}
          </div>
        </div>

        <div
          style={{
            display: "flex",
            alignItems: "flex-end",
            justifyContent: "space-between",
            width: "100%",
          }}
        >
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={logoSrc} height={54} alt={site.name} />

          <div
            style={{
              display: "flex",
              fontSize: 22,
              letterSpacing: 4,
              color: "rgba(245,245,245,0.46)",
              fontWeight: 500,
            }}
          >
            {site.tagline}
          </div>
        </div>
      </div>
    ),
    OG_SIZE,
  );
}
