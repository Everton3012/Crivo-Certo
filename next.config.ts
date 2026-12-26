import fs from "node:fs"
import path from "node:path"
import type { NextConfig } from "next"

try {
  const wranglerPath = path.join(process.cwd(), "wrangler.jsonc")
  if (fs.existsSync(wranglerPath)) {
    const raw = fs
      .readFileSync(wranglerPath, "utf8")
      .replace(/^\s*\/\/.*$/gm, "")
    const parsed = JSON.parse(raw) as { vars?: Record<string, string> }
    if (parsed.vars) {
      for (const [key, value] of Object.entries(parsed.vars)) {
        if (!process.env[key] && typeof value === "string") {
          process.env[key] = value
        }
      }
    }
  }
} catch {
  // Fallback silencioso caso wrangler.jsonc não esteja disponível
}

const securityHeaders = [
  { key: "X-Content-Type-Options", value: "nosniff" },
  { key: "X-Frame-Options", value: "SAMEORIGIN" },
  { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
  {
    key: "Permissions-Policy",
    value: "camera=(), microphone=(), geolocation=()",
  },
  {
    key: "Strict-Transport-Security",
    value: "max-age=31536000; includeSubDomains",
  },
  { key: "X-DNS-Prefetch-Control", value: "on" },
  {
    key: "Cross-Origin-Opener-Policy",
    value: "same-origin-allow-popups",
  },
]

const nextConfig: NextConfig = {
  poweredByHeader: false,
  images: {
    unoptimized: true,
    formats: ["image/avif", "image/webp"],
  },
  async headers() {
    return [
      {
        source: "/(.*)",
        headers: securityHeaders,
      },
    ]
  },
}

export default nextConfig
