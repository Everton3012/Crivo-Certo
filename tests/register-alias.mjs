import { registerHooks } from "node:module"
import { existsSync, statSync } from "node:fs"
import { fileURLToPath, pathToFileURL } from "node:url"
import path from "node:path"

const rootDir = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..")

function resolveTsPath(basePath) {
  const candidates = [
    `${basePath}.ts`,
    `${basePath}.tsx`,
    basePath,
    path.join(basePath, "index.ts"),
    path.join(basePath, "index.tsx"),
  ]
  for (const candidate of candidates) {
    if (existsSync(candidate) && statSync(candidate).isFile()) {
      return pathToFileURL(candidate).href
    }
  }
  return null
}

registerHooks({
  resolve(specifier, context, nextResolve) {
    if (specifier.startsWith("@/")) {
      const target = path.join(rootDir, specifier.slice(2))
      const resolved = resolveTsPath(target)
      if (resolved) {
        return { url: resolved, shortCircuit: true }
      }
    }
    if (
      (specifier.startsWith("./") || specifier.startsWith("../")) &&
      !path.extname(specifier) &&
      context.parentURL?.startsWith("file:")
    ) {
      const parentDir = path.dirname(fileURLToPath(context.parentURL))
      const target = path.resolve(parentDir, specifier)
      const resolved = resolveTsPath(target)
      if (resolved) {
        return { url: resolved, shortCircuit: true }
      }
    }
    return nextResolve(specifier, context)
  },
})
