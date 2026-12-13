"use client";

import { useEffect, useState } from "react";
import { cx } from "@/lib/cx";

const INTERVAL = 3600;
const FADE = 200;

export function AnnouncementRotator({ messages }: { messages: readonly string[] }) {
  const [index, setIndex] = useState(0);
  const [visible, setVisible] = useState(true);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    const onVisibility = () => setPaused(document.hidden);
    document.addEventListener("visibilitychange", onVisibility);
    return () => document.removeEventListener("visibilitychange", onVisibility);
  }, []);

  useEffect(() => {
    if (paused || messages.length < 2) return;
    let fadeTimer: ReturnType<typeof setTimeout>;
    const timer = setInterval(() => {
      setVisible(false);
      fadeTimer = setTimeout(() => {
        setIndex((i) => (i + 1) % messages.length);
        setVisible(true);
      }, FADE);
    }, INTERVAL);
    return () => {
      clearInterval(timer);
      clearTimeout(fadeTimer);
    };
  }, [paused, messages.length]);

  return (
    <p
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(document.hidden)}
      className={cx(
        "font-body text-label-caps uppercase transition-opacity duration-200 ease-out",
        visible ? "opacity-100" : "opacity-0",
      )}
    >
      {messages[index]}
    </p>
  );
}
