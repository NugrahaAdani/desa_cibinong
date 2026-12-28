"use client";

import { useEffect } from "react";

export default function PreventImageDrag() {
  useEffect(() => {
    function preventImageDrag(event: DragEvent) {
      if (event.target instanceof HTMLImageElement) {
        event.preventDefault();
      }
    }

    document.addEventListener("dragstart", preventImageDrag, true);
    return () => document.removeEventListener("dragstart", preventImageDrag, true);
  }, []);

  return null;
}
