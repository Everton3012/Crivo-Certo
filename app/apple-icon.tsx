import { ImageResponse } from "next/og"
import { BRAND_COLORS } from "@/lib/brand"

export const size = {
  width: 180,
  height: 180,
}
export const contentType = "image/png"

export default function AppleIcon() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          borderRadius: "40px",
          background: `linear-gradient(145deg, ${BRAND_COLORS.petrol} 0%, ${BRAND_COLORS.petrolDark} 100%)`,
        }}
      >
        <svg width="128" height="128" viewBox="0 0 40 40" fill="none">
          <path
            d="M20 6L32 13V27L20 34L8 27V13L20 6Z"
            fill="rgba(250,248,244,0.08)"
            stroke={BRAND_COLORS.cream}
            strokeWidth="1.6"
            strokeOpacity="0.45"
          />
          <path
            d="M13.5 20.5L18.2 25.2L27 15.2"
            stroke={BRAND_COLORS.cream}
            strokeWidth="3.2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <circle cx="29.5" cy="10.5" r="3" fill={BRAND_COLORS.coral} />
        </svg>
      </div>
    ),
    { ...size }
  )
}
