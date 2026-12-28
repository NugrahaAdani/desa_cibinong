"use client";

import { useEffect, useRef } from "react";
import type { ReactNode } from "react";

type ParallaxBackgroundProps = {
  children?: ReactNode;
  fixed?: boolean;
  imageSrc?: string;
};

export default function ParallaxBackground({
  children,
  fixed = false,
  imageSrc,
}: ParallaxBackgroundProps) {
  const imageRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const image = imageRef.current;
    const container = image?.parentElement;
    if (!image || !container) return;

    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    let frame = 0;

    const updatePosition = () => {
      if (frame) return;

      frame = window.requestAnimationFrame(() => {
        frame = 0;

        if (reducedMotion.matches) {
          image.style.transform = "translate3d(0, 0, 0)";
          return;
        }

        const isFixed = container.dataset.parallaxFixed === "true";
        const top = isFixed ? window.scrollY : container.getBoundingClientRect().top;
        const offset = Math.max(-48, Math.min(48, -top * 0.12));
        image.style.transform = `translate3d(0, ${offset}px, 0)`;
      });
    };

    updatePosition();
    window.addEventListener("scroll", updatePosition, { passive: true });
    window.addEventListener("resize", updatePosition);
    reducedMotion.addEventListener("change", updatePosition);

    return () => {
      window.removeEventListener("scroll", updatePosition);
      window.removeEventListener("resize", updatePosition);
      reducedMotion.removeEventListener("change", updatePosition);
      if (frame) window.cancelAnimationFrame(frame);
    };
  }, []);

  return (
    <div
      aria-hidden="true"
      data-parallax-fixed={fixed}
      className={`pointer-events-none ${fixed ? "fixed" : "absolute"} inset-0 -z-10 overflow-hidden`}
    >
      <div
        ref={imageRef}
        className={`absolute inset-x-0 -inset-y-[16%] ${imageSrc ? "bg-cover bg-center" : ""}`}
        style={{
          ...(imageSrc ? { backgroundImage: `url(${imageSrc})` } : {}),
          willChange: "transform",
        }}
      >
        {children}
      </div>
      <div className="absolute inset-0 bg-dark-green/30" />
    </div>
  );
}
