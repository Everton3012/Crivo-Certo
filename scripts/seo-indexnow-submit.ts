import { loadEnvLocal } from "./load-env-local"
import {
  getGuiasPublicados,
  getRankingsPublicados,
} from "../lib/catalogo"
import { absoluteUrl } from "../lib/seo/site"
import { submitIndexNowUrls } from "../lib/seo/indexnow"

loadEnvLocal()

async function main() {
  const dryRun = process.argv.includes("--dry-run")
  const urlsArg = process.argv.find((a) => a.startsWith("--urls="))

  let urls: string[]
  if (urlsArg) {
    urls = urlsArg
      .slice("--urls=".length)
      .split(",")
      .map((u) => u.trim())
      .filter(Boolean)
  } else {
    const rankings = getRankingsPublicados().map((r) =>
      absoluteUrl(`/${r.categoriaSlug}/${r.slug}`)
    )
    const guias = getGuiasPublicados().map((g) =>
      absoluteUrl(`/guias/${g.slug}`)
    )
    urls = [absoluteUrl("/"), ...rankings, ...guias]
  }

  const result = await submitIndexNowUrls(urls, { dryRun })

  console.log(
    JSON.stringify(
      {
        ok: result.ok,
        status: result.status,
        httpStatus: result.httpStatus,
        submittedCount: result.submittedCount,
        rejectedCount: result.rejectedUrls.length,
        message: result.message,
      },
      null,
      2
    )
  )

  if (!result.ok && result.status !== "not_configured") {
    process.exitCode = 1
  }
}

main()
