"use client";

import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Loading from "./loading";
import { preloadPageImages } from "./preload-page-images";
import logo from "../assets/images/logo.webp";

const MINIMUM_LOADING_TIME = 900;
const MAXIMUM_LOADING_TIME = 8000;

function isBerandaPath(path: string) {
  return path === "/" || path === "/beranda";
}

export default function NavigationLoading() {
  const pathname = usePathname();
  const [targetPath, setTargetPath] = useState<string | null>(pathname);
  const [isInitialLoad, setIsInitialLoad] = useState(true);
  const startedAt = useRef(0);

  useEffect(() => {
    startedAt.current = Date.now();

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
    if (pathname === targetPath) return;

    const timeout = window.setTimeout(() => setTargetPath(null), MAXIMUM_LOADING_TIME);
    return () => window.clearTimeout(timeout);
  }, [pathname, targetPath]);

  useEffect(() => {
    if (!targetPath) return;

    const body = document.body;
    const root = document.documentElement;
    const previousBodyOverflow = body.style.overflow;
    const previousRootOverflow = root.style.overflow;

    body.style.overflow = "hidden";
    root.style.overflow = "hidden";

    return () => {
      body.style.overflow = previousBodyOverflow;
      root.style.overflow = previousRootOverflow;
    };
  }, [targetPath]);

  useEffect(() => {
    if (!targetPath || pathname !== targetPath) return;

    let cancelled = false;
    let timeout: number | undefined;

    const minimumDelay = new Promise<void>((resolve) => {
      const remainingTime = Math.max(0, MINIMUM_LOADING_TIME - (Date.now() - startedAt.current));
      timeout = window.setTimeout(resolve, remainingTime);
    });
    const imagesLoaded = preloadPageImages();

    Promise.all([minimumDelay, imagesLoaded]).then(() => {
      if (!cancelled) {
        setIsInitialLoad(false);
        setTargetPath(null);
      }
    });

    return () => {
      cancelled = true;
      if (timeout !== undefined) window.clearTimeout(timeout);
    };
  }, [pathname, targetPath]);

  if (!targetPath) return null;

  if (isInitialLoad && isBerandaPath(targetPath)) {
    return (
      <div
        role="status"
        aria-live="polite"
        aria-busy="true"
        className="fixed inset-0 z-[200] flex items-center justify-center overflow-hidden overscroll-none bg-dark-green"
      >
        <span className="sr-only">Memuat beranda…</span>
        <Image
          src={logo}
          alt="Logo Desa Cibinong"
          width={112}
          height={112}
          className="logo-loader-pulse h-28 w-28 object-contain"
        />
      </div>
    );
  }

  return (
    <div className="fixed inset-0 z-[200] overflow-hidden overscroll-none bg-white">
      <Loading label="halaman" variant={isBerandaPath(targetPath) ? "beranda" : "default"} />
    </div>
  );
}
