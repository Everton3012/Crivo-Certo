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
          padding: "56px 64px",
          background: BRAND_COLORS.background,
          color: BRAND_COLORS.text,
          fontFamily: "sans-serif",
          borderTop: `12px solid ${BRAND_COLORS.blue}`,
        }}
      >
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: "18px" }}>
            <div
              style={{
                width: "60px",
                height: "60px",
                borderRadius: "16px",
                background: BRAND_COLORS.blue,
                color: "#FFFFFF",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                fontWeight: 800,
                fontSize: "26px",
              }}
            >
              {monogram}
            </div>
            <div style={{ display: "flex", flexDirection: "column", gap: "4px" }}>
              <span style={{ fontSize: "38px", fontWeight: 800, letterSpacing: "-0.02em" }}>
                {SITE_NAME}
              </span>
              <span style={{ fontSize: "18px", color: BRAND_COLORS.muted }}>
                {SITE_TAGLINE}
              </span>
            </div>
          </div>

          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: "10px",
              borderRadius: "999px",
              background: BRAND_COLORS.yellow,
              color: BRAND_COLORS.text,
              padding: "10px 20px",
              fontSize: "16px",
              fontWeight: 700,
            }}
          >
            Brasil · Compra inteligente
          </div>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: "18px" }}>
          <div
            style={{
              fontSize: "58px",
              fontWeight: 800,
              lineHeight: 1.08,
              letterSpacing: "-0.03em",
              maxWidth: "960px",
              color: BRAND_COLORS.text,
            }}
          >
            Descubra, filtre e compare produtos de um jeito simples
          </div>
          <div
            style={{
              fontSize: "24px",
              color: BRAND_COLORS.muted,
              maxWidth: "880px",
              lineHeight: 1.4,
            }}
          >
            Rankings claros, comparativos objetivos e guias práticos com links para Mercado Livre, Shopee e Amazon.
          </div>
        </div>

        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            borderTop: `2px solid ${BRAND_COLORS.border}`,
            paddingTop: "20px",
            fontSize: "18px",
            color: BRAND_COLORS.muted,
          }}
        >
          <span>Fichas oficiais · Sem preços inventados · Sem complicação</span>
          <div style={{ display: "flex", gap: "12px" }}>
            <span style={{ color: BRAND_COLORS.blue, fontWeight: 700 }}>Mercado Livre</span>
            <span style={{ color: BRAND_COLORS.coralDark, fontWeight: 700 }}>Shopee</span>
            <span style={{ color: BRAND_COLORS.greenDark, fontWeight: 700 }}>Amazon</span>
          </div>
        </div>
      </div>
    ),
    { ...size }
  )
}
