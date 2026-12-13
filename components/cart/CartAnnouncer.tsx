"use client";

import { useEffect, useState } from "react";
import { onAnnounce } from "@/lib/store";

/** Polite screen reader updates for cart and wishlist changes. */
export function CartAnnouncer() {
  const [message, setMessage] = useState("");
  // A trailing space toggles so that a repeated message is read again.
  useEffect(
    () => onAnnounce((next) => setMessage((prev) => (prev === next ? `${next} ` : next))),
    [],
  );
  return (
    <p role="status" className="sr-only">
      {message}
    </p>
  );
}
