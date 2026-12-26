"use client"

import { useSyncExternalStore } from "react"

export const CONSENT_STORAGE_KEY = "afiliados_ml_consent_v1"
export const OPEN_SETTINGS_EVENT = "afiliados-ml:open-cookie-settings"
export const CONSENT_CHANGED_EVENT = "afiliados-ml:consent-changed"

export type ConsentPreferences = {
  analytics: boolean
  advertising: boolean
  updatedAt: string
}

function subscribeConsent(callback: () => void) {
  window.addEventListener("storage", callback)
  window.addEventListener(CONSENT_CHANGED_EVENT, callback)
  return () => {
    window.removeEventListener("storage", callback)
    window.removeEventListener(CONSENT_CHANGED_EVENT, callback)
  }
}

export function getConsentClientSnapshot(): string | null {
  try {
    return window.localStorage.getItem(CONSENT_STORAGE_KEY)
  } catch {
    return null
  }
}

export function getConsentServerSnapshot(): string {
  return "SERVER_HYDRATING"
}

export function parseConsentPreferences(
  raw: string | null
): ConsentPreferences | null {
  if (!raw || raw === "SERVER_HYDRATING") return null
  try {
    const parsed = JSON.parse(raw) as Partial<ConsentPreferences>
    return {
      analytics: Boolean(parsed.analytics),
      advertising: Boolean(parsed.advertising),
      updatedAt:
        typeof parsed.updatedAt === "string"
          ? parsed.updatedAt
          : new Date().toISOString(),
    }
  } catch {
    return null
  }
}

export function readConsentPreferences(): ConsentPreferences | null {
  if (typeof window === "undefined") return null
  return parseConsentPreferences(getConsentClientSnapshot())
}

export function useConsentPreferences(): {
  hydrated: boolean
  raw: string | null
  preferences: ConsentPreferences | null
} {
  const raw = useSyncExternalStore(
    subscribeConsent,
    getConsentClientSnapshot,
    getConsentServerSnapshot
  )
  return {
    hydrated: raw !== "SERVER_HYDRATING",
    raw,
    preferences: parseConsentPreferences(raw),
  }
}
