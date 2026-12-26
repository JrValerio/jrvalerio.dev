"use client";

/**
 * Defer the decorative particle field until the fixed sentinel intersects.
 * This preserves the existing first-paint/lazy-load behavior.
 */

import dynamic from "next/dynamic";
import { useEffect, useRef, useState } from "react";

const WebGLBackground = dynamic(() => import("./WebGLBackground"), {
  ssr: false,
  loading: () => null,
});

type Props = { framed?: boolean };

export default function WebGLBackgroundDynamic({ framed = false }: Props) {
  const sentinelRef = useRef<HTMLDivElement>(null);
  const [shouldLoad, setShouldLoad] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => setShouldLoad(true), 5000);

    if (!("IntersectionObserver" in window) || !sentinelRef.current) {
      return () => clearTimeout(timer);
    }

    const io = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting) {
          setShouldLoad(true);
          io.disconnect();
          clearTimeout(timer);
        }
      },
      { rootMargin: "0px" },
    );

    io.observe(sentinelRef.current);
    return () => {
      io.disconnect();
      clearTimeout(timer);
    };
  }, []);

  return (
    <>
      {/* Sentinel is fixed/full-screen so IO fires at the next task boundary
          after first paint — after LCP, not before. aria-hidden so it's
          invisible to assistive technology and pointer-events:none so it
          doesn't block interaction. */}
      <div
        ref={sentinelRef}
        aria-hidden="true"
        style={{
          position: "fixed",
          inset: 0,
          pointerEvents: "none",
          zIndex: -1,
        }}
      />
      {shouldLoad && <WebGLBackground framed={framed} />}
    </>
  );
}
