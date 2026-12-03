"use client";

import dynamic from "next/dynamic";
import { useEffect, useState } from "react";
import type { V2Locale, V2Messages } from "../../i18n/v2";

// cmdk, Fuse and the search index stay out of every page's initial JS; they load on the first open.
const CommandPalette = dynamic(() => import("./CommandPalette"), { ssr: false });

type Props = { locale: V2Locale; prefixed: boolean; messages: V2Messages["commandPalette"] };

export default function CommandPaletteLauncher(props: Props) {
  const [requested, setRequested] = useState(false);

  useEffect(() => {
    if (requested) return;
    const request = () => setRequested(true);
    const onKeyDown = (event: KeyboardEvent) => {
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === "k") {
        event.preventDefault();
        request();
      }
    };
    window.addEventListener("jr:open-command-palette", request);
    document.addEventListener("keydown", onKeyDown);
    return () => {
      window.removeEventListener("jr:open-command-palette", request);
      document.removeEventListener("keydown", onKeyDown);
    };
  }, [requested]);

  return requested ? <CommandPalette {...props} initialOpen /> : null;
}
