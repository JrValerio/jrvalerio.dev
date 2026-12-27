"use client";

import { usePathname } from "next/navigation";
import { useEffect } from "react";

const SHELL_SCROLL_CONTAINER_ID = "ContentScroll";

export default function ShellScrollRestoration() {
  const pathname = usePathname();

  useEffect(() => {
    const previousScrollRestoration = window.history.scrollRestoration;
    window.history.scrollRestoration = "manual";

    return () => {
      window.history.scrollRestoration = previousScrollRestoration;
    };
  }, []);

  useEffect(() => {
    const container = document.getElementById(SHELL_SCROLL_CONTAINER_ID);
    if (!container) return;

    const id = window.location.hash.slice(1);
    if (!id) {
      container.scrollTo({ top: 0, left: 0, behavior: "auto" });
      return;
    }
    // The page transition mounts the new route after the shell effect runs.
    let frame = 0;
    let attempts = 0;
    const reveal = () => {
      let target: HTMLElement | null = null;
      try { target = document.getElementById(decodeURIComponent(id)); } catch { return; }
      if (target && container.contains(target)) {
        target.scrollIntoView({ block: "start", behavior: "instant" });
      } else if (++attempts < 120) {
        frame = requestAnimationFrame(reveal);
      }
    };
    frame = requestAnimationFrame(reveal);
    return () => cancelAnimationFrame(frame);
  }, [pathname]);

  return null;
}
