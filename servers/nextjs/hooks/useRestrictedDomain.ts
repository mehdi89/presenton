"use client";

import { useEffect, useState } from "react";
import { isRestrictedHostname } from "@/lib/restricted-domain";

/**
 * null during SSR and the first client render, then whether
 * window.location.hostname is APP_CONFIG.RESTRICTED_DOMAIN.
 */
export function useIsRestrictedDomain(): boolean | null {
  const [isRestricted, setIsRestricted] = useState<boolean | null>(null);

  useEffect(() => {
    setIsRestricted(isRestrictedHostname(window.location.hostname));
  }, []);

  return isRestricted;
}
