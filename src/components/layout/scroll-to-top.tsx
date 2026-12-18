"use client";

import { Suspense, useEffect } from "react";
import { usePathname } from "next/navigation";

function ScrollToTopHandler() {
  const pathname = usePathname();

  useEffect(() => {
    if (window.location.hash) return;

    window.scrollTo(0, 0);
  }, [pathname]);

  return null;
}

export function ScrollToTop() {
  return (
    <Suspense fallback={null}>
      <ScrollToTopHandler />
    </Suspense>
  );
}
