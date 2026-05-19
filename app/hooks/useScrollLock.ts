"use client";

import { useEffect } from "react";

/** Locks document scroll (works on iOS). Restores position on unlock. */
export function useScrollLock(locked: boolean) {
  useEffect(() => {
    if (!locked) return;

    const scrollY = window.scrollY;
    const { overflow, position, top, width } = document.body.style;

    const html = document.documentElement;
    const htmlOverflow = html.style.overflow;

    document.body.style.overflow = "hidden";
    document.body.style.position = "fixed";
    document.body.style.top = `-${scrollY}px`;
    document.body.style.width = "100%";
    html.style.overflow = "hidden";

    return () => {
      document.body.style.overflow = overflow;
      document.body.style.position = position;
      document.body.style.top = top;
      document.body.style.width = width;
      html.style.overflow = htmlOverflow;
      window.scrollTo(0, scrollY);
    };
  }, [locked]);
}
