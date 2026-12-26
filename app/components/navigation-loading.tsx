"use client";

import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import Loading from "./loading";

const MINIMUM_LOADING_TIME = 900;
const MAXIMUM_LOADING_TIME = 8000;

export default function NavigationLoading() {
  const pathname = usePathname();
  const [targetPath, setTargetPath] = useState<string | null>(null);
  const startedAt = useRef(0);

  useEffect(() => {
    const handleNavigation = (event: MouseEvent) => {
      if (
        event.button !== 0 ||
        event.metaKey ||
        event.ctrlKey ||
        event.shiftKey ||
        event.altKey
      ) {
        return;
      }

      const target = event.target;
      if (!(target instanceof Element)) return;

      const link = target.closest<HTMLAnchorElement>("a[href]");
      if (!link || link.target === "_blank" || link.hasAttribute("download")) return;

      const destination = new URL(link.href, window.location.href);
      if (destination.origin !== window.location.origin || destination.pathname === window.location.pathname) return;

      startedAt.current = Date.now();
      setTargetPath(destination.pathname);
    };

    document.addEventListener("click", handleNavigation);
    return () => document.removeEventListener("click", handleNavigation);
  }, []);

  useEffect(() => {
    if (!targetPath) return;

    const timeout = window.setTimeout(() => setTargetPath(null), MAXIMUM_LOADING_TIME);
    return () => window.clearTimeout(timeout);
  }, [targetPath]);

  useEffect(() => {
    if (!targetPath || pathname !== targetPath) return;

    const remainingTime = Math.max(0, MINIMUM_LOADING_TIME - (Date.now() - startedAt.current));
    const timeout = window.setTimeout(() => setTargetPath(null), remainingTime);
    return () => window.clearTimeout(timeout);
  }, [pathname, targetPath]);

  if (!targetPath) return null;

  return (
    <div className="fixed inset-0 z-[200] overflow-y-auto bg-white">
      <Loading label="halaman" />
    </div>
  );
}
