import { useRef, useEffect, useState, ReactNode, CSSProperties } from "react";

type RevealVariant = 
  | "fade-up" 
  | "fade-down" 
  | "fade-left" 
  | "fade-right" 
  | "fade" 
  | "scale" 
  | "scale-up"
  | "slide-up"
  | "slide-left"
  | "slide-right"
  | "zoom-in"
  | "zoom-out"
  | "rotate-in"
  | "blur-in"
  | "flip-up";

interface ScrollRevealProps {
  children: ReactNode;
  variant?: RevealVariant;
  delay?: number;
  duration?: number;
  threshold?: number;
  className?: string;
  once?: boolean;
  cascade?: boolean;
  cascadeDelay?: number;
}

const hiddenStyles: Record<RevealVariant, CSSProperties> = {
  "fade-up":    { opacity: 0, transform: "translateY(60px)" },
  "fade-down":  { opacity: 0, transform: "translateY(-60px)" },
  "fade-left":  { opacity: 0, transform: "translateX(60px)" },
  "fade-right": { opacity: 0, transform: "translateX(-60px)" },
  "fade":       { opacity: 0 },
  "scale":      { opacity: 0, transform: "scale(0.85)" },
  "scale-up":   { opacity: 0, transform: "scale(0.8) translateY(30px)" },
  "slide-up":   { opacity: 0, transform: "translateY(100px)" },
  "slide-left": { opacity: 0, transform: "translateX(100px)" },
  "slide-right":{ opacity: 0, transform: "translateX(-100px)" },
  "zoom-in":    { opacity: 0, transform: "scale(0.5)" },
  "zoom-out":   { opacity: 0, transform: "scale(1.5)" },
  "rotate-in":  { opacity: 0, transform: "rotate(-15deg) scale(0.9)" },
  "blur-in":    { opacity: 0, filter: "blur(10px)" },
  "flip-up":    { opacity: 0, transform: "perspective(1000px) rotateX(-90deg)" },
};

const visibleStyles: CSSProperties = {
  opacity: 1,
  transform: "none",
  filter: "none",
};

export const ScrollReveal = ({
  children,
  variant = "fade-up",
  delay = 0,
  duration = 800,
  threshold = 0.1,
  className = "",
  once = true,
  cascade = false,
  cascadeDelay = 100,
}: ScrollRevealProps) => {
  const ref = useRef<HTMLDivElement>(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          if (once) observer.unobserve(el);
        } else if (!once) {
          setIsVisible(false);
        }
      },
      { 
        threshold, 
        rootMargin: "0px 0px -80px 0px" 
      }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [threshold, once]);

  // Cascade effect para elementos hijos
  useEffect(() => {
    if (!cascade || !isVisible) return;
    
    const children = ref.current?.children;
    if (!children) return;

    Array.from(children).forEach((child, index) => {
      (child as HTMLElement).style.transitionDelay = `${delay + index * cascadeDelay}ms`;
    });
  }, [cascade, isVisible, delay, cascadeDelay]);

  const style: CSSProperties = {
    ...(isVisible ? visibleStyles : hiddenStyles[variant]),
    transition: `
      opacity ${duration}ms cubic-bezier(0.25, 0.46, 0.45, 0.94) ${delay}ms,
      transform ${duration}ms cubic-bezier(0.25, 0.46, 0.45, 0.94) ${delay}ms,
      filter ${duration}ms cubic-bezier(0.25, 0.46, 0.45, 0.94) ${delay}ms
    `,
    willChange: "opacity, transform, filter",
  };

  return (
    <div ref={ref} style={style} className={className}>
      {children}
    </div>
  );
};

export default ScrollReveal;