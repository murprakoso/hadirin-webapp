"use client";

import { useEffect, useState } from "react";
import { cn } from "@/lib/utils";

interface LiveClockProps {
  className?: string;
}

export default function LiveClock({ className }: LiveClockProps) {
  const [now, setNow] = useState<Date | null>(null);

  useEffect(() => {
    setNow(new Date());

    const timer = setInterval(() => {
      setNow(new Date());
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  if (!now) {
    return null;
  }

  const time = now.toLocaleTimeString("id-ID", {
    hour: "2-digit",
    minute: "2-digit",
    second: "2-digit",
    hour12: false,
  });

  const date = now.toLocaleDateString("id-ID", {
    weekday: "long",
    day: "numeric",
    month: "long",
    year: "numeric",
  });

  return (
    <div className={cn("rounded-2xl bg-white p-5 shadow-sm", className)}>
      <p
        className="
        text-sm
        capitalize
        text-gray-500
      "
      >
        {date}
      </p>

      <h2
        className="
        mt-2
        text-4xl
        font-bold
        tracking-tight
        text-text
      "
      >
        {time}
      </h2>
    </div>
  );
}
