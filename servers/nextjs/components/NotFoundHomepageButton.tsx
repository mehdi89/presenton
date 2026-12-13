"use client";

import Link from "next/link";
import { Button } from "@/components/ui/button";
import { useIsRestrictedDomain } from "@/hooks/useRestrictedDomain";
import {
  isRestrictedHostname,
  RESTRICTED_DOMAIN_HOME_PATH,
} from "@/lib/restricted-domain";

const buttonClassName =
  "w-full rounded-md bg-indigo-600 px-6 py-2 text-white hover:bg-indigo-700 sm:w-auto";

function leaveRestrictedNotFound() {
  // The previous entry is the presentation, or the TubeOnAI page that opened
  // this one. Bare /presentation is only the fallback: without an id that
  // page says "No presentation id found".
  if (window.history.length > 1) {
    window.history.back();
    return;
  }
  window.location.assign(RESTRICTED_DOMAIN_HOME_PATH);
}

export default function NotFoundHomepageButton() {
  const isRestricted = useIsRestrictedDomain();

  if (isRestricted) {
    return (
      <span className="inline-flex sm:flex-1 sm:justify-center">
        <Button
          type="button"
          className={buttonClassName}
          onClick={leaveRestrictedNotFound}
        >
          Go to Homepage
        </Button>
      </span>
    );
  }

  return (
    <Link
      href="/dashboard"
      className="inline-flex sm:flex-1 sm:justify-center"
      onClick={(event) => {
        if (!isRestrictedHostname(window.location.hostname)) return;
        event.preventDefault();
        leaveRestrictedNotFound();
      }}
    >
      <Button className={buttonClassName}>Go to Homepage</Button>
    </Link>
  );
}
