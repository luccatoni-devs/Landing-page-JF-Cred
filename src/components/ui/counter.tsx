import { useEffect, useRef, useState } from "react";
import { useInView } from "@/hooks/useInView";

interface CounterProps {
  to: number;
  prefix?: string;
  suffix?: string;
  duration?: number;
  className?: string;
}

export function Counter({ 
  to, 
  prefix = "", 
  suffix = "", 
  duration = 1200, 
  className = "" 
}: CounterProps) {
  const ref = useRef<HTMLSpanElement>(null);
  const isInView = useInView(ref);
  const [val, setVal] = useState(0);

  useEffect(() => {
    if (!isInView) return;
    
    const start = performance.now();
    const step = (now: number) => {
      const progress = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3); // easeOutCubic
      setVal(Math.round(eased * to));
      
      if (progress < 1) {
        requestAnimationFrame(step);
      }
    };
    
    const requestId = requestAnimationFrame(step);
    return () => cancelAnimationFrame(requestId);
  }, [isInView, to, duration]);

  return (
    <span ref={ref} className={className}>
      {prefix}{val.toLocaleString("pt-BR")}{suffix}
    </span>
  );
}