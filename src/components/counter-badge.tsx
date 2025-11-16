"use client";

import { useEffect, useState } from "react";
import { Badge } from "@/components/ui/badge";

export function CounterBadge() {
  const [count, setCount] = useState(1);
  const targetCount = 10931;

  useEffect(() => {
    if (count >= targetCount) return;

    const duration = 2000; // 2 seconds
    const steps = 60;
    const increment = Math.ceil((targetCount - 1) / steps);
    const stepDuration = duration / steps;

    const timer = setTimeout(() => {
      const nextCount = count + increment;
      setCount(nextCount > targetCount ? targetCount : nextCount);
    }, stepDuration);

    return () => clearTimeout(timer);
  }, [count, targetCount]);

  return (
    <Badge className="mb-6 bg-transparent text-zinc-300 border-zinc-800 text-base px-4 py-2">
      <span className="">🔒</span>
      {count.toLocaleString()}+ protected secrets 
    </Badge>
  );
}

