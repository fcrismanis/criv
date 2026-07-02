"use client";

import * as React from "react";

type AnimatedNumberProps = {
  value: number;
  duration?: number;
  format?: (value: number) => string;
};

export function AnimatedNumber({ value, duration = 900, format }: AnimatedNumberProps) {
  const [display, setDisplay] = React.useState(0);

  React.useEffect(() => {
    let frame: number;
    const start = performance.now();

    function tick(now: number) {
      const progress = Math.min(1, (now - start) / duration);
      const eased = 1 - Math.pow(1 - progress, 3);
      setDisplay(Math.round(value * eased));
      if (progress < 1) frame = requestAnimationFrame(tick);
    }

    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [value, duration]);

  return <>{format ? format(display) : display}</>;
}
