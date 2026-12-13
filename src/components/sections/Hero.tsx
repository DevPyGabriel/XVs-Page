import { useCallback, useRef, useEffect, useState } from "react";
import Copy from "../ui/Copy";
import Body from "../ui/Body";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const MOBILE_QUERY = "(max-width: 639px)";

const h1ClassName =
  "max-w-220 text-center font-cossette-titre text-5xl max-[374px]:text-[2.5rem] xs:text-6xl font-semibold tracking-tight text-neutral-100 uppercase sm:text-7xl lg:text-8xl xl:max-w-340 xl:text-9xl leading-none";

const useIsMobile = () => {
  const [isMobile, setIsMobile] = useState(
    () =>
      typeof window !== "undefined" && window.matchMedia(MOBILE_QUERY).matches,
  );

  useEffect(() => {
    const mediaQuery = window.matchMedia(MOBILE_QUERY);
    const handleChange = (event: MediaQueryListEvent) =>
      setIsMobile(event.matches);

    mediaQuery.addEventListener("change", handleChange);
    return () => mediaQuery.removeEventListener("change", handleChange);
  }, []);

  return isMobile;
};

const Hero = () => {
  const isMobile = useIsMobile();
  const sectionRef = useRef<HTMLElement>(null);
  const headingRef = useRef<HTMLHeadingElement>(null);
  const hintRef = useRef<HTMLDivElement>(null);
  const hintBounceRef = useRef<gsap.core.Tween | null>(null);

  useGSAP(
    () => {
      if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
      if (!sectionRef.current) return;
      if (!headingRef.current) return;
      if (!hintRef.current) return;

      gsap.to(headingRef.current, {
        scale: 0.6,
        opacity: 0.4,
        ease: "none",
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "bottom 75%",
          end: "bottom top",
          scrub: true,
        },
      });

      hintBounceRef.current = gsap.to(hintRef.current, {
        y: -8,
        duration: 1.1,
        ease: "power1.inOut",
        repeat: -1,
        yoyo: true,
        paused: true,
      });
    },
    {
      scope: sectionRef,
      dependencies: [isMobile],
      revertOnUpdate: true,
    },
  );

  const startHintBounce = useCallback(() => {
    hintBounceRef.current?.play();
  }, []);

  return (
    <section
      id="hero"
      ref={sectionRef}
      className="background-image text-appear-section max-h-min-[700px] relative flex min-h-dvh w-full items-center justify-center font-cossette-texte text-neutral-100"
    >
      <div className="noise-image absolute min-h-dvh w-full"></div>

      <div className="relative z-5">
        <div>
          <Copy key={isMobile ? "mobile" : "desktop"} blockColor="#f5f5f5">
            {isMobile ? (
              <h1 ref={headingRef} className={h1ClassName}>
                <span className="block whitespace-nowrap">Los quince años</span>
                <span className="block whitespace-nowrap">
                  se{" "}
                  <span className="inline-flex items-center">
                    <img
                      src="https://images.unsplash.com/reserve/RONyPwknRQOO3ag4xf3R_Kinsey.jpg?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D"
                      alt="Celebración"
                      className="mr-0.5 ml-2 size-[0.8em] w-[1.5em] object-cover"
                    />
                  </span>{" "}
                  cumplen
                </span>
                <span className="block whitespace-nowrap">
                  una sola vez <span className="text-amber-300">—</span> pero
                </span>
                <span className="block whitespace-nowrap">
                  se <span className="text-amber-300">*</span> recuerdan para
                </span>
                <span className="block whitespace-nowrap">
                  siempre{" "}
                  <span className="inline-flex items-center">
                    <img
                      src="https://images.unsplash.com/photo-1448376561459-dbe8868fa34c?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D"
                      alt="Celebración"
                      className="mr-0.5 ml-2 size-[0.8em] w-[2em] object-cover"
                    />
                  </span>{" "}
                  en
                </span>
                <span className="block whitespace-nowrap">buena compañía</span>
              </h1>
            ) : (
              <h1 ref={headingRef} className={h1ClassName}>
                <span className="block">Los quince años se</span>
                <span className="block">
                  cumplen{" "}
                  <span className="inline-flex items-center">
                    <img
                      src="https://images.unsplash.com/reserve/RONyPwknRQOO3ag4xf3R_Kinsey.jpg?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D"
                      alt="Celebración"
                      className="mr-0.5 ml-2 size-[0.8em] w-[1.5em] object-cover"
                    />
                  </span>{" "}
                  una sola
                </span>
                <span className="block">
                  vez <span className="text-amber-300">*</span> pero se
                  recuerdan
                </span>
                <span className="block">
                  para <span className="text-amber-300">—</span> siempre{" "}
                  <span className="inline-flex items-center">
                    <img
                      src="https://images.unsplash.com/photo-1448376561459-dbe8868fa34c?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D"
                      alt="Celebración"
                      className="mr-0.5 ml-2 size-[0.8em] w-[1em] object-cover"
                    />
                  </span>{" "}
                  en
                </span>
                <span className="block whitespace-nowrap">buena compañía</span>
              </h1>
            )}
          </Copy>
        </div>
      </div>
      <div className="absolute bottom-0 mx-auto p-4">
        <div ref={hintRef}>
          <Body
            triggerRef={sectionRef}
            delay={1.8}
            y={-40}
            onRevealComplete={startHintBounce}
          >
            Desliza hacia abajo para descubrir más
          </Body>
        </div>
      </div>
    </section>
  );
};

export default Hero;
