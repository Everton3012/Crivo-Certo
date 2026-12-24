"use client"

import Link from "next/link"
import { useEffect, useState, useSyncExternalStore } from "react"
import { Cookie, ShieldCheck, X } from "lucide-react"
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
        className="fixed inset-0 z-50 flex items-center justify-center bg-[#182026]/55 p-4 backdrop-blur-xs"
      >
        <div className="w-full max-w-lg rounded-2xl border border-[#E5DFD5] bg-white p-6 shadow-xl">
          <div className="flex items-start justify-between gap-4">
            <div className="flex items-center gap-2.5">
              <ShieldCheck className="size-5 text-[#0F4C5C]" aria-hidden="true" />
              <h2
                id="cookie-modal-title"
                className="font-editorial text-xl font-bold text-[#182026]"
              >
                Preferências de Cookies e Privacidade
              </h2>
            </div>
            <button
              type="button"
              onClick={() => setModalOpen(false)}
              aria-label="Fechar preferências de cookies"
              className="inline-flex size-9 items-center justify-center rounded-lg text-[#4B5762] hover:bg-[#F2EFE9] hover:text-[#182026]"
            >
              <X className="size-4" aria-hidden="true" />
            </button>
          </div>

          <p className="mt-2 text-sm leading-relaxed text-[#4B5762]">
            Em alinhamento com a LGPD, escolha quais categorias opcionais deseja
            permitir. Saiba mais em nossa{" "}
            <Link
              href="/politica-de-cookies"
              className="font-semibold text-[#0F4C5C] underline underline-offset-2"
              onClick={() => setModalOpen(false)}
            >
              Política de Cookies
            </Link>
            .
          </p>

          <div className="mt-5 space-y-3">
            <div className="flex items-start justify-between gap-4 rounded-xl border border-[#E5DFD5] bg-[#FAF8F4] p-3.5">
              <div>
                <p className="text-sm font-semibold text-[#182026]">
                  Essenciais (Sempre ativos)
                </p>
                <p className="mt-0.5 text-xs text-[#4B5762]">
                  Necessários para navegação básica, segurança e armazenamento da
                  sua escolha de privacidade.
                </p>
              </div>
              <span className="shrink-0 rounded-full bg-[#ECF4F0] px-2.5 py-0.5 text-xs font-semibold text-[#1F4E3A]">
                Ativo
              </span>
            </div>

            <label className="flex cursor-pointer items-start justify-between gap-4 rounded-xl border border-[#E5DFD5] p-3.5 hover:bg-[#FAF8F4]">
              <div>
                <span className="block text-sm font-semibold text-[#182026]">
                  Métricas e Desempenho (Analytics)
                </span>
                <span className="mt-0.5 block text-xs text-[#4B5762]">
                  Ajuda a entender quais rankings e guias são mais úteis (Google
                  Analytics 4, quando configurado).
                </span>
              </div>
              <input
                type="checkbox"
                checked={analytics}
                onChange={(e) => setAnalytics(e.target.checked)}
                className="mt-1 size-4 accent-[#0F4C5C]"
              />
            </label>

            <label className="flex cursor-pointer items-start justify-between gap-4 rounded-xl border border-[#E5DFD5] p-3.5 hover:bg-[#FAF8F4]">
              <div>
                <span className="block text-sm font-semibold text-[#182026]">
                  Publicidade (Google AdSense)
                </span>
                <span className="mt-0.5 block text-xs text-[#4B5762]">
                  Permite cookies de publicidade para exibição e medição de
                  anúncios de terceiros, quando ativo.
                </span>
              </div>
              <input
                type="checkbox"
                checked={advertising}
                onChange={(e) => setAdvertising(e.target.checked)}
                className="mt-1 size-4 accent-[#0F4C5C]"
              />
            </label>
          </div>

          <div className="mt-6 flex flex-col-reverse gap-2 sm:flex-row sm:justify-end">
            <Button
              type="button"
              variant="outline"
              className="min-h-[44px] sm:min-h-[38px]"
              onClick={() =>
                savePreferences({ analytics: false, advertising: false })
              }
            >
              Apenas essenciais
            </Button>
            <Button
              type="button"
              variant="secondary"
              className="min-h-[44px] sm:min-h-[38px]"
              onClick={() => savePreferences({ analytics, advertising })}
            >
              Salvar escolhas
            </Button>
            <Button
              type="button"
              className="min-h-[44px] bg-[#0F4C5C] text-white hover:bg-[#0A3844] sm:min-h-[38px]"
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
      className="fixed inset-x-0 bottom-0 z-40 border-t border-[#E5DFD5] bg-white/95 p-3 shadow-lg backdrop-blur-xs sm:px-6 sm:py-3.5"
    >
      <div className="mx-auto flex max-w-6xl flex-col gap-2.5 md:flex-row md:items-center md:justify-between md:gap-4">
        <div className="flex items-start gap-2 text-xs leading-snug text-[#2C363F] sm:text-sm sm:leading-relaxed">
          <Cookie className="mt-0.5 size-4 shrink-0 text-[#0F4C5C]" aria-hidden="true" />
          <p>
            Usamos cookies essenciais e, com sua permissão, de métricas e
            publicidade. Leia a{" "}
            <Link
              href="/politica-de-privacidade"
              className="font-semibold text-[#0F4C5C] underline underline-offset-2"
            >
              Privacidade
            </Link>{" "}
            e{" "}
            <Link
              href="/politica-de-cookies"
              className="font-semibold text-[#0F4C5C] underline underline-offset-2"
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
            className="min-h-[44px] text-xs font-semibold sm:min-h-[36px]"
            onClick={() =>
              savePreferences({ analytics: false, advertising: false })
            }
          >
            Recusar
          </Button>
          <Button
            type="button"
            size="sm"
            className="min-h-[44px] bg-[#0F4C5C] text-xs font-semibold text-white hover:bg-[#0A3844] sm:min-h-[36px]"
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
            className="col-span-2 h-8 text-xs font-semibold text-[#0F4C5C] sm:col-span-1 sm:h-9"
            onClick={() => setModalOpen(true)}
          >
            Personalizar
          </Button>
        </div>
      </div>
    </div>
  )
}
