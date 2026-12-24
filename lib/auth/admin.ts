import { cookies } from "next/headers"
import {
  ADMIN_SESSION_COOKIE,
  createSessionToken,
  isAdminConfigured,
  verifyAdminPassword,
  verifySessionToken,
} from "@/lib/auth/session"

export {
  ADMIN_SESSION_COOKIE,
  createSessionToken,
  isAdminConfigured,
  verifyAdminPassword,
  verifySessionToken,
}

export async function isAdminAuthenticated(): Promise<boolean> {
  if (!isAdminConfigured()) return false
  const store = await cookies()
  const token = store.get(ADMIN_SESSION_COOKIE)?.value
  return verifySessionToken(token)
}
