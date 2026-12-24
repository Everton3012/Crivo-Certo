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
          background: BRAND_COLORS.paper,
          color: BRAND_COLORS.ink,
          fontFamily: "serif",
          borderTop: `10px solid ${BRAND_COLORS.seal}`,
        }}
      >
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            borderBottom: `2px solid ${BRAND_COLORS.ink}`,
            paddingBottom: "24px",
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: "18px" }}>
            <div
              style={{
                width: "54px",
                height: "54px",
                background: BRAND_COLORS.ink,
                color: BRAND_COLORS.paper,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                fontFamily: "sans-serif",
                fontWeight: 700,
                fontSize: "24px",
                borderBottom: `4px solid ${BRAND_COLORS.seal}`,
              }}
            >
              {monogram}
            </div>
            <div style={{ display: "flex", flexDirection: "column", gap: "2px" }}>
              <span style={{ fontSize: "36px", fontWeight: 700, letterSpacing: "-0.02em" }}>
                {SITE_NAME}
              </span>
              <span
                style={{
                  fontSize: "15px",
                  fontFamily: "sans-serif",
                  letterSpacing: "0.14em",
                  textTransform: "uppercase",
                  color: BRAND_COLORS.graphite,
                }}
              >
                {SITE_TAGLINE}
              </span>
            </div>
          </div>
          <span
            style={{
              fontFamily: "sans-serif",
              fontSize: "14px",
              letterSpacing: "0.14em",
              textTransform: "uppercase",
              color: BRAND_COLORS.seal,
              fontWeight: 700,
            }}
          >
            EDIÇÃO BRASIL · PT-BR
          </span>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: "18px" }}>
          <div
            style={{
              fontSize: "62px",
              fontWeight: 600,
              lineHeight: 1.06,
              letterSpacing: "-0.03em",
              maxWidth: "980px",
              color: BRAND_COLORS.ink,
            }}
          >
            Rankings, comparativos e guias de compra independentes
          </div>
          <div
            style={{
              fontSize: "24px",
              fontFamily: "sans-serif",
              color: BRAND_COLORS.graphite,
              maxWidth: "880px",
              lineHeight: 1.4,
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
            fontFamily: "sans-serif",
            fontSize: "16px",
            letterSpacing: "0.06em",
            textTransform: "uppercase",
            color: BRAND_COLORS.graphite,
            borderTop: `1px solid ${BRAND_COLORS.rule}`,
            paddingTop: "20px",
          }}
        >
          <span>Escolhas transparentes · Sem preços ou avaliações inventadas</span>
          <span style={{ color: BRAND_COLORS.ink, fontWeight: 700 }}>CADERNO TÉCNICO</span>
        </div>
      </div>
    ),
    { ...size }
  )
}
