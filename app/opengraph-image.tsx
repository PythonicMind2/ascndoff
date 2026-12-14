import { OG_CONTENT_TYPE, OG_SIZE, renderOgImage } from "@/lib/og";

export const alt = "ASCND — we build digital experiences that move businesses forward";
export const size = OG_SIZE;
export const contentType = OG_CONTENT_TYPE;

export default async function OpengraphImage() {
  return renderOgImage({
    eyebrow: "Technology · Software · Creative · Digital Growth",
    title: "We build digital experiences that move businesses forward.",
  });
}
