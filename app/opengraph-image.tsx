import { ImageResponse } from "next/og"
import { BRAND_COLORS, getBrandMonogram } from "@/lib/brand"
import { SITE_NAME, SITE_TAGLINE } from "@/lib/seo/site"

export const alt = `${SITE_NAME} — ${SITE_TAGLINE}`
export const size = {
  width: 1200,
  height: 630,
}
export const contentType = "image/png"

export default function OpenGraphImage() {
  const monogram = getBrandMonogram(SITE_NAME)

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "64px",
          background: `linear-gradient(135deg, ${BRAND_COLORS.graphite} 0%, ${BRAND_COLORS.petrolDark} 52%, ${BRAND_COLORS.petrol} 100%)`,
          color: BRAND_COLORS.cream,
          fontFamily: "sans-serif",
          position: "relative",
        }}
      >
        <div
          style={{
            position: "absolute",
            top: 0,
            left: 0,
            right: 0,
            height: "10px",
            background: BRAND_COLORS.coral,
            display: "flex",
          }}
        />

        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: "18px",
          }}
        >
          <div
            style={{
              width: "60px",
              height: "60px",
              borderRadius: "16px",
              background: BRAND_COLORS.cream,
              color: BRAND_COLORS.petrol,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              fontWeight: 800,
              fontSize: "26px",
              border: `3px solid ${BRAND_COLORS.coral}`,
            }}
          >
            {monogram}
          </div>
          <div style={{ display: "flex", flexDirection: "column", gap: "2px" }}>
            <span
              style={{
                fontSize: "34px",
                fontWeight: 700,
                letterSpacing: "-0.02em",
              }}
            >
              {SITE_NAME}
            </span>
            <span
              style={{
                fontSize: "18px",
                color: "#C4DCE2",
              }}
            >
              {SITE_TAGLINE}
            </span>
          </div>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: "20px" }}>
          <div
            style={{
              fontSize: "56px",
              fontWeight: 800,
              lineHeight: 1.08,
              letterSpacing: "-0.03em",
              maxWidth: "980px",
              color: "#FFFFFF",
            }}
          >
            Rankings, comparativos e guias de compra independentes
          </div>
          <div
            style={{
              fontSize: "25px",
              color: "#D4E8EC",
              maxWidth: "880px",
              lineHeight: 1.35,
            }}
          >
            Curadoria baseada em especificações oficiais · Mercado Livre · Shopee · Amazon
          </div>
        </div>

        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            fontSize: "20px",
            color: "#D8DEE4",
            borderTop: "1px solid rgba(250,248,244,0.22)",
            paddingTop: "20px",
          }}
        >
          <span>Escolhas transparentes · Sem preços ou avaliações inventadas</span>
          <span style={{ color: "#F6A48B", fontWeight: 700 }}>BR · pt-BR</span>
        </div>
      </div>
    ),
    { ...size }
  )
}
