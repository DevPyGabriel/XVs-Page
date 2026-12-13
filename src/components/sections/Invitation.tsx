import Body from "../ui/Body";
import Copy from "../ui/Copy";
import { useRef } from "react";

const Invitation = () => {
  const sectionRef = useRef<HTMLElement>(null);
  return (
    <section
      ref={sectionRef}
      className="flex min-h-dvh w-full flex-col justify-between p-5 xs:p-6 md:p-8 lg:p-12"
    >
      <div className="flex w-full flex-col items-end justify-between md:flex-row md:items-start">
        <div className="order-2 flex w-full items-start justify-start gap-8 pt-8 text-neutral-500 md:order-0 md:w-fit md:gap-0 md:pt-0">
          <Body triggerRef={sectionRef} y={40} delay={0.1}>
            <p className="w-fit font-cossette-texte text-sm leading-tight font-semibold tracking-tight uppercase xs:text-base md:pt-px md:text-lg xl:text-2xl">
              Falta poco para uno de los <br />
              días más importantes de mi vida
              <br />
              y mi deseo es compartirlo
              <br />
              con — quienes amo
              <br />
            </p>
          </Body>
          <Body triggerRef={sectionRef} y={40}>
            <p className="font-cossette-texte text-sm leading-tight font-semibold tracking-tight xs:text-base md:hidden md:text-lg xl:text-2xl">
              (02)
            </p>
          </Body>
        </div>
        <div className="w-fit">
          <Copy blockColor="#262626">
            <h2 className="w-fit text-right font-cossette-titre text-5xl font-bold tracking-tight uppercase xs:text-6xl md:text-7xl lg:text-8xl xl:text-9xl [&_.block-line-wrapper]:ml-auto">
              Te espero para <br />
              celebrar juntos
            </h2>
          </Copy>
        </div>
      </div>
    </section>
  );
};

export default Invitation;
