import { ImageResponse } from "next/og"
import { BRAND_COLORS, DEFAULT_BRAND_TAGLINE, getBrandName } from "@/lib/brand"

export const alt = `${getBrandName()} — ${DEFAULT_BRAND_TAGLINE}`
export const size = {
  width: 1200,
  height: 630,
}
export const contentType = "image/png"

export default function OpenGraphImage() {
  const brandName = getBrandName()

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          background: BRAND_COLORS.canvas,
          color: BRAND_COLORS.text,
          padding: "56px 68px",
          fontFamily: "sans-serif",
          borderTop: `6px solid ${BRAND_COLORS.coral}`,
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: "18px" }}>
            <div
              style={{
                width: "56px",
                height: "56px",
                borderRadius: "14px",
                background: BRAND_COLORS.card,
                border: `2px solid ${BRAND_COLORS.border}`,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
              }}
            >
              <svg width="36" height="36" viewBox="0 0 40 40" fill="none">
                <path
                  d="M9.5 21.5L16.5 28L30.5 12.5"
                  stroke={BRAND_COLORS.coral}
                  strokeWidth="4.2"
                  strokeLinecap="square"
                  strokeLinejoin="miter"
                />
                <rect
                  x="26.5"
                  y="25.5"
                  width="5.8"
                  height="5.8"
                  rx="1.4"
                  fill={BRAND_COLORS.gold}
                />
              </svg>
            </div>
            <div style={{ display: "flex", flexDirection: "column" }}>
              <span
                style={{
                  fontSize: "30px",
                  fontWeight: 800,
                  letterSpacing: "-0.02em",
                  color: BRAND_COLORS.text,
                }}
              >
                {brandName}
              </span>
              <span
                style={{
                  fontSize: "15px",
                  color: BRAND_COLORS.coral,
                  fontWeight: 700,
                  letterSpacing: "0.08em",
                  textTransform: "uppercase",
                }}
              >
                Crivo Editorial · Brasil
              </span>
            </div>
          </div>

          <div
            style={{
              background: BRAND_COLORS.elevated,
              border: `1.5px solid ${BRAND_COLORS.border}`,
              borderRadius: "999px",
              padding: "10px 20px",
              fontSize: "16px",
              fontWeight: 700,
              color: BRAND_COLORS.gold,
            }}
          >
            Guias & Comparativos · Sem achismo
          </div>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: "18px" }}>
          <div
            style={{
              fontSize: "62px",
              fontWeight: 800,
              lineHeight: 1.06,
              letterSpacing: "-0.03em",
              color: BRAND_COLORS.text,
              maxWidth: "980px",
            }}
          >
            Compare fichas reais e acerte na escolha antes de comprar.
          </div>
          <div
            style={{
              fontSize: "24px",
              color: BRAND_COLORS.muted,
              maxWidth: "880px",
              lineHeight: 1.4,
            }}
          >
            Rankings diretos, comparativos lado a lado e filtros inteligentes
            com links oficiais para Mercado Livre, Amazon e Magalu.
          </div>
        </div>

        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            borderTop: `1.5px solid ${BRAND_COLORS.border}`,
            paddingTop: "22px",
            fontSize: "18px",
            color: BRAND_COLORS.muted,
          }}
        >
          <span>Fichas oficiais · Sem preços inventados · Modo Escuro</span>
          <div style={{ display: "flex", gap: "18px", fontWeight: 700 }}>
            <span style={{ color: BRAND_COLORS.gold }}>Mercado Livre</span>
            <span style={{ color: BRAND_COLORS.mint }}>Amazon</span>
            <span style={{ color: BRAND_COLORS.sky }}>Magalu</span>
          </div>
        </div>
      </div>
    ),
    { ...size }
  )
}
