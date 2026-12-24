import type { LojaId } from "@/lib/validators/catalogo"
import { AmazonProvider } from "./amazon"
import { MagaluProvider } from "./magalu"
import { MercadoLivreProvider } from "./mercadolivre"
import { ShopeeProvider } from "./shopee"
import type {
  AffiliateProvider,
  EnvMap,
  ProviderConfigStatus,
} from "./types"

const providersMap: Record<LojaId, AffiliateProvider> = {
  mercadolivre: MercadoLivreProvider,
  shopee: ShopeeProvider,
  amazon: AmazonProvider,
  magalu: MagaluProvider,
}

export function getProvider(lojaId: LojaId): AffiliateProvider {
  return providersMap[lojaId]
}

export function getAllProviders(): AffiliateProvider[] {
  return [
    MercadoLivreProvider,
    ShopeeProvider,
    AmazonProvider,
    MagaluProvider,
  ]
}

export function getProvidersStatusReport(
  env: EnvMap = process.env
): ProviderConfigStatus[] {
  return getAllProviders().map((p) => p.getConfigStatus(env))
}
