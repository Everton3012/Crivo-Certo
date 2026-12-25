"use client"

import Link from "next/link"
import { useEffect, useState, useSyncExternalStore } from "react"
import { Cookie, X } from "lucide-react"
import { Button } from "@/components/ui/button"

const STORAGE_KEY = "afiliados_ml_consent_v1"
const OPEN_SETTINGS_EVENT = "afiliados-ml:open-cookie-settings"
const CONSENT_CHANGED_EVENT = "afiliados-ml:consent-changed"

type ConsentPreferences = {
  analytics: boolean
  advertising: boolean
  updatedAt: string
}

function subscribe(callback: () => void) {
  window.addEventListener("storage", callback)
  window.addEventListener(CONSENT_CHANGED_EVENT, callback)
  return () => {
    window.removeEventListener("storage", callback)
    window.removeEventListener(CONSENT_CHANGED_EVENT, callback)
  }
}

function getClientSnapshot(): string | null {
  try {
    return window.localStorage.getItem(STORAGE_KEY)
  } catch {
    return null
  }
}

function getServerSnapshot(): string {
  return "SERVER_HYDRATING"
}

function parseConsent(raw: string | null): ConsentPreferences | null {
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

function applyGtagConsent(prefs: ConsentPreferences) {
  if (typeof window === "undefined" || typeof window.gtag !== "function") {
    return
  }
  window.gtag("consent", "update", {
    analytics_storage: prefs.analytics ? "granted" : "denied",
    ad_storage: prefs.advertising ? "granted" : "denied",
    ad_user_data: prefs.advertising ? "granted" : "denied",
    ad_personalization: prefs.advertising ? "granted" : "denied",
  })
}

export function CookieConsentManager() {
  const raw = useSyncExternalStore(
    subscribe,
    getClientSnapshot,
    getServerSnapshot
  )
  const stored = parseConsent(raw)
  const [modalOpen, setModalOpen] = useState(false)
  const [analytics, setAnalytics] = useState(true)
  const [advertising, setAdvertising] = useState(true)

  useEffect(() => {
    if (stored) {
      applyGtagConsent(stored)
    }
  }, [stored])

  useEffect(() => {
    const handleOpen = () => {
      const current = parseConsent(getClientSnapshot())
      setAnalytics(current ? current.analytics : true)
      setAdvertising(current ? current.advertising : true)
      setModalOpen(true)
    }

    window.addEventListener(OPEN_SETTINGS_EVENT, handleOpen)
    return () => window.removeEventListener(OPEN_SETTINGS_EVENT, handleOpen)
  }, [])

  const savePreferences = (prefs: {
    analytics: boolean
    advertising: boolean
  }) => {
    const payload: ConsentPreferences = {
      analytics: prefs.analytics,
      advertising: prefs.advertising,
      updatedAt: new Date().toISOString(),
    }
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(payload))
    } catch {
      // Armazenamento indisponível
    }
    applyGtagConsent(payload)
    window.dispatchEvent(new Event(CONSENT_CHANGED_EVENT))
    setModalOpen(false)
  }

  const showBanner = raw !== "SERVER_HYDRATING" && stored === null && !modalOpen

  if (!showBanner && !modalOpen) {
    return null
  }

  if (modalOpen) {
    return (
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="cookie-modal-title"
        className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-4 backdrop-blur-sm"
      >
        <div className="w-full max-w-lg rounded-2xl border border-border bg-card p-6 shadow-2xl">
          <div className="flex items-start justify-between gap-4 border-b border-border pb-4">
            <div>
              <span className="inline-flex rounded-full bg-accent px-2.5 py-0.5 font-mono text-[10.5px] font-semibold uppercase tracking-wider text-accent-foreground">
                Privacidade · LGPD
              </span>
              <h2
                id="cookie-modal-title"
                className="font-heading mt-1.5 text-2xl font-bold text-foreground"
              >
                Suas preferências de cookies
              </h2>
            </div>
            <button
              type="button"
              onClick={() => setModalOpen(false)}
              aria-label="Fechar preferências de cookies"
              className="inline-flex size-10 items-center justify-center rounded-xl border border-border text-muted-foreground hover:bg-surface-elevated hover:text-foreground"
            >
              <X className="size-4" aria-hidden="true" />
            </button>
          </div>

          <p className="mt-4 text-sm leading-relaxed text-muted-foreground">
            Você controla quais cookies opcionais deseja permitir. Veja os
            detalhes na nossa{" "}
            <Link
              href="/politica-de-cookies"
              className="font-semibold text-primary underline underline-offset-4 hover:text-primary-hover"
              onClick={() => setModalOpen(false)}
            >
              Política de Cookies
            </Link>
            .
          </p>

          <div className="mt-5 divide-y divide-border rounded-xl border border-border bg-surface-subtle px-4">
            <div className="flex items-start justify-between gap-4 py-3.5">
              <div>
                <p className="text-sm font-bold text-foreground">
                  Essenciais (sempre ativos)
                </p>
                <p className="mt-0.5 text-xs text-muted-foreground">
                  Funcionamento básico do site, tema escolhido, segurança e sua
                  escolha de privacidade.
                </p>
              </div>
              <span className="shrink-0 rounded-full bg-positive-soft px-2.5 py-0.5 font-mono text-[11px] font-bold text-positive">
                Ativo
              </span>
            </div>

            <label className="flex cursor-pointer items-start justify-between gap-4 py-3.5">
              <div>
                <span className="block text-sm font-bold text-foreground">
                  Métricas de uso (Analytics)
                </span>
                <span className="mt-0.5 block text-xs text-muted-foreground">
                  Ajuda a saber quais guias e comparativos são mais úteis (GA4,
                  quando ativo).
                </span>
              </div>
              <input
                type="checkbox"
                checked={analytics}
                onChange={(e) => setAnalytics(e.target.checked)}
                className="mt-1 size-4 accent-primary"
              />
            </label>

            <label className="flex cursor-pointer items-start justify-between gap-4 py-3.5">
              <div>
                <span className="block text-sm font-bold text-foreground">
                  Publicidade (Google AdSense)
                </span>
                <span className="mt-0.5 block text-xs text-muted-foreground">
                  Anúncios de terceiros que ajudam a manter o portal gratuito,
                  quando habilitado.
                </span>
              </div>
              <input
                type="checkbox"
                checked={advertising}
                onChange={(e) => setAdvertising(e.target.checked)}
                className="mt-1 size-4 accent-primary"
              />
            </label>
          </div>

          <div className="mt-6 flex flex-col-reverse gap-2 sm:flex-row sm:justify-end">
            <Button
              type="button"
              variant="outline"
              className="min-h-[44px] sm:min-h-[40px]"
              onClick={() =>
                savePreferences({ analytics: false, advertising: false })
              }
            >
              Apenas essenciais
            </Button>
            <Button
              type="button"
              variant="secondary"
              className="min-h-[44px] sm:min-h-[40px]"
              onClick={() => savePreferences({ analytics, advertising })}
            >
              Salvar escolhas
            </Button>
            <Button
              type="button"
              className="min-h-[44px] font-bold sm:min-h-[40px]"
              onClick={() =>
                savePreferences({ analytics: true, advertising: true })
              }
            >
              Aceitar todos
            </Button>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div
      role="region"
      aria-label="Aviso de cookies e privacidade"
      className="fixed inset-x-0 bottom-0 z-40 border-t border-border bg-card/95 p-3.5 shadow-2xl backdrop-blur-md sm:px-6"
    >
      <div className="mx-auto flex max-w-6xl flex-col gap-2.5 md:flex-row md:items-center md:justify-between md:gap-6">
        <div className="flex items-start gap-2.5 text-xs leading-snug text-muted-foreground sm:text-sm">
          <Cookie
            className="mt-0.5 size-4 shrink-0 text-primary"
            aria-hidden="true"
          />
          <p>
            Usamos cookies essenciais e, com sua permissão, de métricas e
            anúncios. Leia nossa{" "}
            <Link
              href="/politica-de-privacidade"
              className="font-semibold text-primary underline underline-offset-4 hover:text-primary-hover"
            >
              Privacidade
            </Link>{" "}
            e{" "}
            <Link
              href="/politica-de-cookies"
              className="font-semibold text-primary underline underline-offset-4 hover:text-primary-hover"
            >
              Cookies
            </Link>
            .
          </p>
        </div>

        <div className="grid shrink-0 grid-cols-2 items-center gap-2 sm:flex">
          <Button
            type="button"
            variant="outline"
            size="sm"
            className="min-h-[44px] text-xs sm:min-h-[38px]"
            onClick={() =>
              savePreferences({ analytics: false, advertising: false })
            }
          >
            Recusar
          </Button>
          <Button
            type="button"
            size="sm"
            className="min-h-[44px] text-xs font-bold sm:min-h-[38px]"
            onClick={() =>
              savePreferences({ analytics: true, advertising: true })
            }
          >
            Aceitar todos
          </Button>
          <Button
            type="button"
            variant="ghost"
            size="sm"
            className="col-span-2 h-8 text-xs font-semibold text-muted-foreground underline underline-offset-4 hover:text-foreground sm:col-span-1 sm:h-9"
            onClick={() => setModalOpen(true)}
          >
            Personalizar
          </Button>
        </div>
      </div>
    </div>
  )
}
