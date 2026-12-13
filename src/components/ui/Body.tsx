import React, { useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(ScrollTrigger);

interface BodyProps extends React.ComponentPropsWithoutRef<"span"> {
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
  const spanRef = useRef<HTMLSpanElement>(null);

  useGSAP(
    () => {
      if (!spanRef.current) return;
      if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

      // Si el ref todavía no está montado, usamos el propio span como trigger.
      const trigger = triggerRef.current ?? spanRef.current;

      gsap.from(spanRef.current, {
        opacity: 0,
        y,
        duration,
        delay,
        ease,
        onComplete: onRevealComplete,
        scrollTrigger: {
          trigger,
          start,
          once: true,
        },
      });
    },
    {
      scope: spanRef,
      dependencies: [
        triggerRef,
        start,
        delay,
        y,
        duration,
        ease,
        onRevealComplete,
      ],
      revertOnUpdate: true,
    },
  );

  return (
    <span
      {...spanProps}
      ref={spanRef}
      className={["inline-block", className].filter(Boolean).join(" ")}
      style={{
        ...style,
        ...(textColor !== undefined ? { color: textColor } : {}),
      }}
    >
      {children}
    </span>
  );
};

export default Body;
