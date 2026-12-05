"use client";

import { useEffect } from "react";
import { captureFirstTouch } from "@/lib/first-touch";

/** Remembers the session's landing page and source for lead emails. Renders nothing. */
export function FirstTouch() {
  useEffect(() => {
    captureFirstTouch();
  }, []);
  return null;
}
