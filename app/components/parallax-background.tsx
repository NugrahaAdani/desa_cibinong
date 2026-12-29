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

        const isFixed = container.dataset.parallaxFixed === "true";
        const top = isFixed ? window.scrollY : container.getBoundingClientRect().top;
        const motionScale = reducedMotion.matches ? 0.5 : 1;
        const maxOffset = Math.max(36, container.clientHeight * 0.22) * motionScale;
        const offset = Math.max(
          -maxOffset,
          Math.min(maxOffset, -top * 0.35 * motionScale),
        );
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
        className={`absolute inset-x-0 -inset-y-[24%] ${imageSrc ? "bg-cover bg-center" : ""}`}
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
