import { APP_CONFIG } from "@/config/app.config";

/** Same hostname check RouteRestriction uses for the TubeOnAI slides domain. */
export function isRestrictedHostname(hostname: string): boolean {
  return hostname === APP_CONFIG.RESTRICTED_DOMAIN;
}

/**
 * Hide Custom Template / Build Your Template entry points until the hostname
 * is known and is not the restricted domain. Returning false while the
 * hostname is still unknown avoids a flash of a link to /custom-template
 * on slides.tubeonai.com.
 */
export function shouldShowCustomTemplateEntry(
  isRestricted: boolean | null
): boolean {
  return isRestricted === false;
}

/**
 * Fallback when a restricted-domain 404 has no previous history entry.
 * No config or env var points at https://app.tubeonai.com. /presentation
 * is on the allowed-route list. Callers should prefer history.back() when
 * history.length > 1, because this path has no presentation id.
 */
export const RESTRICTED_DOMAIN_HOME_PATH = "/presentation";
