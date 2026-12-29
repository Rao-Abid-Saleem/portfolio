"use client";

import React, { useEffect, useState } from "react";

/** Live clock for Lahore (PKT, UTC+5). Renders a stable placeholder on the server. */
export default function LocalTime({ className = "" }: { className?: string }) {
  const [time, setTime] = useState("--:--");

  useEffect(() => {
    const tick = () =>
      setTime(
        new Intl.DateTimeFormat("en-GB", {
          hour: "2-digit",
          minute: "2-digit",
          timeZone: "Asia/Karachi",
        }).format(new Date())
      );
    tick();
    const id = setInterval(tick, 10_000);
    return () => clearInterval(id);
  }, []);

  return (
    <span className={`num-index tabular-nums ${className}`} suppressHydrationWarning>
      {time}
    </span>
  );
}
