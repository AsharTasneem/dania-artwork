/** Store Settings fields that must stay on the server: bank details shown only on the order confirmation page. */
export const PRIVATE_STORE_SETTINGS = ['bankName', 'accountTitle', 'accountNumber', 'raastId'] as const

/** The Store Settings that are safe to send to a browser (everything except the private fields). */
export function publicStoreSettings<T extends Record<string, any> | null | undefined>(settings: T): T {
  if (!settings || typeof settings !== 'object') return settings
  const copy: Record<string, any> = { ...settings }
  for (const key of PRIVATE_STORE_SETTINGS) delete copy[key]
  return copy as T
}
