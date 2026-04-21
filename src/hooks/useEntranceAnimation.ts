"use client";

import { useEffect, useState } from "react";

/**
 * Returns true on the first dashboard mount after login.
 * Used by dashboard cards to play staggered entrance animations.
 * Clears the flag after reading so subsequent visits skip orchestration.
 */
export function useEntranceAnimation(): boolean {
  const [shouldAnimate, setShouldAnimate] = useState(false);

  useEffect(() => {
    const flag = sessionStorage.getItem("just-logged-in");
    if (flag === "true") {
      setShouldAnimate(true);
      sessionStorage.removeItem("just-logged-in");
    }
  }, []);

  return shouldAnimate;
}
