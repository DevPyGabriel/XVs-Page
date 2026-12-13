import React, { useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(ScrollTrigger);

interface BodyProps extends React.ComponentPropsWithoutRef<"div"> {
  /** Elemento que controla cuándo arranca la animación al hacer scroll. */
  triggerRef: React.RefObject<Element | null>;
  /** Punto del viewport donde se dispara la animación (por defecto, al 85%). */
  start?: string;
  /** Retraso en segundos una vez que el trigger se activa. */
  delay?: number;
  y?: number;
  duration?: number;
  ease?: string;
  textColor?: React.CSSProperties["color"];
  onRevealComplete?: () => void;
}

const Body = ({
  children,
  triggerRef,
  start = "top 85%",
  delay = 0,
  y = 40,
  duration = 1,
  ease = "power2.out",
  textColor,
  onRevealComplete,
  className,
  style,
  ...spanProps
}: BodyProps) => {
  const elementRef = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const element = elementRef.current;
      if (!element) return;

      if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
        gsap.set(element, { opacity: 1, y: 0 });
        return;
      }

      const animation = gsap.fromTo(
        element,
        { opacity: 0, y },
        {
          opacity: 1,
          y: 0,
          duration,
          delay,
          ease,
          paused: true,
          onComplete: onRevealComplete,
        },
      );

      let scrollTrigger: ReturnType<typeof ScrollTrigger.create> | undefined;
      const frame = requestAnimationFrame(() => {
        const trigger = triggerRef.current ?? element;
        scrollTrigger = ScrollTrigger.create({
          trigger,
          start,
          once: true,
          onEnter: () => animation.play(),
        });
      });

      return () => {
        cancelAnimationFrame(frame);
        scrollTrigger?.kill();
        animation.kill();
      };
    },
    {
      scope: elementRef,
      dependencies: [
        triggerRef,
        start,
        delay,
        y,
        duration,
        ease,
        onRevealComplete,
      ],
    },
  );

  return (
    <div
      {...spanProps}
      ref={elementRef}
      className={["inline-block", className].filter(Boolean).join(" ")}
      style={{
        ...style,
        ...(textColor !== undefined ? { color: textColor } : {}),
      }}
    >
      {children}
    </div>
  );
};

export default Body;
