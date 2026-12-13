import React, { useRef } from "react";
import gsap from "gsap";
import { SplitText } from "gsap/SplitText";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(SplitText, ScrollTrigger);

interface CopyProps {
  children: React.ReactNode;
  animateOnScroll?: boolean;
  delay?: number;
  blockColor?: string;
  stagger?: number;
  duration?: number;
}

const Copy = ({
  children,
  animateOnScroll = true,
  delay = 0,
  blockColor = "#000",
  stagger = 0.15,
  duration = 0.75,
}: CopyProps) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const splitRefs = useRef<SplitText[]>([]);
  const lines = useRef<Element[]>([]);
  const blocks = useRef<HTMLElement[]>([]);
  const triggerRefs = useRef<ReturnType<typeof ScrollTrigger.create>[]>([]);
  const timelines = useRef<gsap.core.Timeline[]>([]);

  useGSAP(
    () => {
      const container = containerRef.current;
      if (!container) return;

      let cancelled = false;

      // La copia se oculta hasta dividir el texto con las métricas reales de
      // la tipografía. Si SplitText mide con la fuente de respaldo, al llegar
      // la webfont el texto se reacomoda pero las líneas ya divididas no, y
      // aparecen saltos de línea de más (el bug "ocasional" al cargar).
      gsap.set(container, { opacity: 0 });

      const resetSplit = () => {
        triggerRefs.current.forEach((trigger) => trigger.kill());
        timelines.current.forEach((timeline) => timeline.kill());

        splitRefs.current.forEach((split) => split.revert());

        container.querySelectorAll(".block-line-wrapper").forEach((wrapper) => {
          if (wrapper.parentNode && wrapper.firstChild) {
            wrapper.parentNode.insertBefore(wrapper.firstChild, wrapper);
            wrapper.remove();
          }
        });

        triggerRefs.current = [];
        timelines.current = [];
        splitRefs.current = [];
        lines.current = [];
        blocks.current = [];
      };

      const splitCopy = (animate: boolean) => {
        let elements: Element[] = [];

        if (container.hasAttribute("data-copy-wrapper")) {
          elements = Array.from(container.children).filter(
            (element) => element.getClientRects().length > 0,
          );
        } else {
          elements = [container];
        }

        elements.forEach((element) => {
          const split = SplitText.create(element, {
            type: "lines",
            linesClass: "block-line",
            lineThreshold: 0.1,
          });

          splitRefs.current.push(split);

          split.lines.forEach((line) => {
            const wrapper = document.createElement("div");
            wrapper.className = "block-line-wrapper";
            line.parentNode?.insertBefore(wrapper, line);
            wrapper.appendChild(line);

            const block = document.createElement("div");
            block.className = "block-revealer";
            block.style.backgroundColor = blockColor;
            wrapper.appendChild(block);

            lines.current.push(line);
            blocks.current.push(block);
          });
        });

        gsap.set(lines.current, { opacity: 0 });
        gsap.set(blocks.current, { scaleX: 0, transformOrigin: "left center" });

        if (animate) {
          const createBlockRevealAnimation = (
            block: HTMLElement,
            line: Element,
            index: number,
          ) => {
            const tl = gsap.timeline({ delay: delay + index * stagger });

            tl.to(block, {
              scaleX: 1,
              duration: duration,
              ease: "power4.inOut",
            });
            tl.set(line, { opacity: 1 });
            tl.set(block, { transformOrigin: "right center" });
            tl.to(block, {
              scaleX: 0,
              duration: duration,
              ease: "power4.inOut",
            });

            timelines.current.push(tl);
            return tl;
          };

          blocks.current.forEach((block, index) => {
            const line = lines.current[index];
            if (!line) return;

            const tl = createBlockRevealAnimation(block, line, index);
            if (animateOnScroll) {
              tl.pause();
              const trigger = ScrollTrigger.create({
                trigger: container,
                start: "top 90%",
                once: true,
                onEnter: () => tl.play(),
              });
              triggerRefs.current.push(trigger);
            }
          });
        } else {
          // Si la copia ya se mostró con la fuente de respaldo, al llegar la
          // webfont solo corregimos las líneas, sin repetir la animación.
          gsap.set(lines.current, { opacity: 1 });
        }

        gsap.set(container, { opacity: 1 });
        requestAnimationFrame(() => ScrollTrigger.refresh());
      };

      let splitDone = false;
      let fallbackVisible = false;

      // Si las webfonts tardan demasiado, mostramos el texto tal cual para no
      // dejar la sección vacía; la división se hará en cuanto lleguen.
      const fallbackTimer = window.setTimeout(() => {
        if (cancelled || splitDone) return;
        fallbackVisible = true;
        gsap.set(container, { opacity: 1 });
      }, 1500);

      // Forzamos layout para que el navegador solicite las webfonts antes de
      // esperar a que terminen de cargar.
      void container.offsetWidth;

      const fontsReady =
        "fonts" in document ? document.fonts.ready : Promise.resolve();

      fontsReady.then(() => {
        if (cancelled || splitDone) return;
        splitDone = true;
        window.clearTimeout(fallbackTimer);
        splitCopy(!fallbackVisible);
      });

      return () => {
        cancelled = true;
        window.clearTimeout(fallbackTimer);
        resetSplit();
      };
    },
    {
      scope: containerRef,
      dependencies: [
        children,
        animateOnScroll,
        delay,
        blockColor,
        stagger,
        duration,
      ],
    },
  );

  return (
    <div ref={containerRef} data-copy-wrapper="true">
      {children}
    </div>
  );
};

export default Copy;
