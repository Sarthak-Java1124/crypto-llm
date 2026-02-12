"use client";

import React, { useReducer, useEffect, useRef, useCallback, useMemo } from "react";
import { useInView } from "framer-motion";

interface AnimatedCounterProps {
  end: number;
  duration?: number;
  prefix?: string;
  suffix?: string;
  decimals?: number;
  className?: string;
}

type CounterState = {
  value: number;
  status: "idle" | "animating" | "complete";
};

type CounterAction =
  | { type: "START" }
  | { type: "UPDATE"; value: number }
  | { type: "COMPLETE"; value: number };

function counterReducer(state: CounterState, action: CounterAction): CounterState {
  switch (action.type) {
    case "START":
      return { ...state, status: "animating", value: 0 };
    case "UPDATE":
      return { ...state, value: action.value };
    case "COMPLETE":
      return { value: action.value, status: "complete" };
    default:
      return state;
  }
}

export default function AnimatedCounter({
  end,
  duration = 2000,
  prefix = "",
  suffix = "",
  decimals = 0,
  className = "",
}: AnimatedCounterProps) {
  const ref = useRef<HTMLSpanElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-50px" });
  const [state, dispatch] = useReducer(counterReducer, { value: 0, status: "idle" });

  const animate = useCallback(() => {
    dispatch({ type: "START" });
    const startTime = performance.now();
    const tick = (now: number) => {
      const elapsed = now - startTime;
      const progress = Math.min(elapsed / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      const currentValue = eased * end;
      if (progress < 1) {
        dispatch({ type: "UPDATE", value: currentValue });
        requestAnimationFrame(tick);
      } else {
        dispatch({ type: "COMPLETE", value: end });
      }
    };
    requestAnimationFrame(tick);
  }, [end, duration]);

  useEffect(() => {
    if (isInView && state.status === "idle") {
      animate();
    }
  }, [isInView, state.status, animate]);

  const displayValue = useMemo(
    () => state.value.toFixed(decimals).replace(/\B(?=(\d{3})+(?!\d))/g, ","),
    [state.value, decimals]
  );

  return (
    <span ref={ref} className={`font-[family-name:var(--font-jetbrains-mono)] tabular-nums ${className}`}>
      {prefix}{displayValue}{suffix}
    </span>
  );
}
