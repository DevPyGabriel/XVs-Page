import { useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import Copy from "../ui/Copy";
import Body from "../ui/Body";
import { GALLERY_IMAGES } from "../../lib/gallery";

gsap.registerPlugin(ScrollTrigger);

const Gallery = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const section = sectionRef.current;
      const track = trackRef.current;
      if (!section || !track) return;

      const progressLabel = section.querySelector<HTMLElement>(
        "[data-scroll-progress]",
      );

      // Desplazamiento horizontal disponible: lo que sobresale del contenedor.
      const getDistance = () =>
        Math.max(0, track.scrollWidth - track.clientWidth);

      const setProgress = (progress: number) => {
        if (!progressLabel) return;
        progressLabel.textContent = String(Math.round(progress * 100));
      };

      const updateProgress = (self: ScrollTrigger) => {
        // Si no hay recorrido (las imágenes caben completas), está al 100%.
        setProgress(self.end - self.start > 1 ? self.progress : 1);
      };

      const tween = gsap.to(track, {
        x: () => -getDistance(),
        ease: "none",
        scrollTrigger: {
          trigger: section,
          start: "top top",
          end: () => `+=${Math.max(getDistance(), 1)}`,
          pin: true,
          anticipatePin: 1,
          scrub: 0.75,
          invalidateOnRefresh: true,
          onRefresh: updateProgress,
          onUpdate: updateProgress,
        },
      });

      // El ancho de las imágenes cambia cuando terminan de cargar; recalculamos
      // el rango del scroll horizontal con las medidas definitivas.
      const images = Array.from(section.querySelectorAll("img"));
      const handleLoad = () => ScrollTrigger.refresh();

      images.forEach((image) => {
        if (!image.complete) image.addEventListener("load", handleLoad);
      });

      return () => {
        images.forEach((image) =>
          image.removeEventListener("load", handleLoad),
        );
        tween.scrollTrigger?.kill();
        tween.kill();
      };
    },
    { scope: sectionRef },
  );

  return (
    <section
      ref={sectionRef}
      id="galeria"
      className="min-h-dvh w-full bg-neutral-100 text-neutral-800"
    >
      <div className="flex min-h-dvh w-full flex-col justify-between p-5 xs:p-6 md:p-8 lg:p-12">
        <div className="flex w-full flex-col items-start justify-between md:flex-row">
          <Copy blockColor="#262626">
            <h2 className="w-fit font-cossette-titre text-5xl font-semibold tracking-tight uppercase xs:text-6xl md:text-7xl lg:text-8xl xl:text-9xl">
              Tu tambien estas <br />
              en esta historia
            </h2>
          </Copy>

          <div className="flex w-full items-start justify-end gap-8 pt-4 text-neutral-500 md:w-fit md:pt-0">
            <Body triggerRef={sectionRef} y={40}>
              <p className="font-cossette-texte text-sm leading-tight font-semibold xs:text-base md:hidden md:text-lg xl:text-2xl tracking-tight">
                (01)
              </p>
            </Body>
            <Body triggerRef={sectionRef} y={40} delay={0.1}>
              <p className="w-fit text-right font-cossette-texte text-sm leading-tight font-semibold tracking-tight uppercase xs:text-base md:pt-px md:text-lg xl:text-2xl">
                Esto es solo el comienzo <br />
                de una celebración que <br />
                —no sería igual sin ti.
              </p>
            </Body>
          </div>
        </div>

        <div className="flex w-full flex-col gap-4">
          <div ref={trackRef} className="flex items-baseline gap-4">
            {GALLERY_IMAGES.map(({ src, alt = "" }, index) => (
              <div key={`${src}-${index}`} className="shrink-0">
                <img
                  src={src}
                  alt={alt}
                  className="h-[58dvh] object-contain object-bottom sm:h-[50dvh] lg:h-[45dvh]"
                />
              </div>
            ))}
          </div>
          <div className="flex w-full items-center justify-between font-cossette-texte font-semibold tracking-tight text-neutral-800 uppercase">
            <span className="block">Samantha .F</span>
            <span>
              Desliza para ver mas (<span data-scroll-progress>100</span>%)
            </span>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Gallery;
