export type ParsedNumericSpec = {
  value: number
  unit: string
}

export type ColumnScaleEntry = {
  value: number
  unit: string
  percent: number
}

const UNIT_PATTERNS: Array<{ unit: string; regex: RegExp }> = [
  { unit: "mAh", regex: /(\d+(?:[.,]\d+)?)\s*mAh\b/i },
  { unit: "Pa", regex: /(\d+(?:[.,]\d+)?)\s*Pa\b/i },
  { unit: "W", regex: /(\d+(?:[.,]\d+)?)\s*W\b/i },
  { unit: "L", regex: /(\d+(?:[.,]\d+)?)\s*(?:L|litros?)\b/i },
  { unit: "GB", regex: /(\d+(?:[.,]\d+)?)\s*GB\b/i },
  { unit: "TB", regex: /(\d+(?:[.,]\d+)?)\s*TB\b/i },
  { unit: "bar", regex: /(\d+(?:[.,]\d+)?)\s*bar\b/i },
  { unit: "h", regex: /(\d+(?:[.,]\d+)?)\s*(?:h|horas?)\b/i },
  { unit: "mm", regex: /(\d+(?:[.,]\d+)?)\s*mm\b/i },
  { unit: "g", regex: /(\d+(?:[.,]\d+)?)\s*g\b/i },
  { unit: "Hz", regex: /(\d+(?:[.,]\d+)?)\s*Hz\b/i },
  { unit: "pol", regex: /(\d+(?:[.,]\d+)?)\s*(?:"|''|pol(?:egadas?)?)/i },
]

function parseLocalizedNumber(raw: string): number {
  const cleaned = raw.trim()
  if (cleaned.includes(",") && cleaned.includes(".")) {
    return Number(cleaned.replace(/\./g, "").replace(",", "."))
  }
  if (cleaned.includes(",")) {
    return Number(cleaned.replace(",", "."))
  }
  return Number(cleaned)
}

export function parseNumericSpec(rawValue: string): ParsedNumericSpec | null {
  for (const { unit, regex } of UNIT_PATTERNS) {
    const match = rawValue.match(regex)
    if (!match?.[1]) continue
    const num = parseLocalizedNumber(match[1])
    if (Number.isFinite(num) && num > 0) {
      return { value: num, unit }
    }
  }
  return null
}

/**
 * Computes factual proportional bar percentages (0–100) for a column
 * ONLY when at least 2 items share the same physical unit and vary numerically.
 * Never fabricates ratings or scores.
 */
export function computeColumnScales(
  rawValues: string[]
): Array<ColumnScaleEntry | null> {
  const parsed = rawValues.map((v) => parseNumericSpec(v))

  const unitCounts = new Map<string, number>()
  for (const item of parsed) {
    if (!item) continue
    unitCounts.set(item.unit, (unitCounts.get(item.unit) ?? 0) + 1)
  }

  let dominantUnit: string | null = null
  let maxCount = 0
  for (const [unit, count] of unitCounts.entries()) {
    if (count > maxCount) {
      dominantUnit = unit
      maxCount = count
    }
  }

  if (!dominantUnit || maxCount < 2) {
    return rawValues.map(() => null)
  }

  const matchingValues = parsed
    .filter((p): p is ParsedNumericSpec => p !== null && p.unit === dominantUnit)
    .map((p) => p.value)

  const minVal = Math.min(...matchingValues)
  const maxVal = Math.max(...matchingValues)
  if (maxVal <= 0 || minVal === maxVal) {
    return rawValues.map(() => null)
  }

  return parsed.map((item) => {
    if (!item || item.unit !== dominantUnit) return null
    const percent = Math.max(12, Math.min(100, Math.round((item.value / maxVal) * 100)))
    return {
      value: item.value,
      unit: item.unit,
      percent,
    }
  })
}

export function normalizeSpecForDiff(rawValue: string): string {
  return rawValue
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .replace(/\s+/g, " ")
    .trim()
}

export function columnHasDifferences(rawValues: string[]): boolean {
  if (rawValues.length <= 1) return true
  const unique = new Set(rawValues.map(normalizeSpecForDiff))
  return unique.size > 1
}
