import { useEffect, useState } from "react";

export function useInView(ref: React.RefObject<Element>, rootMargin = "0px") {
  const [isIntersecting, setIntersecting] = useState(false);
  
  useEffect(() => {
    const current = ref.current;
    if (!current) return;
    
    const observer = new IntersectionObserver(
      ([entry]) => setIntersecting(entry.isIntersecting),
      { rootMargin, threshold: 0.25 }
    );
    
    observer.observe(current);
    
    return () => {
      observer.unobserve(current);
    };
  }, [ref, rootMargin]);
  
  return isIntersecting;
}