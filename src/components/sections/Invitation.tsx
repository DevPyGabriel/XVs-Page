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
        <div className="type-body-lg type-body-bold order-2 flex w-full items-start justify-start gap-8 pt-8 text-neutral-500 md:order-0 md:w-fit md:gap-0 md:pt-0">
          <Body triggerRef={sectionRef} y={40} delay={0.1}>
            <p className="w-fit uppercase md:pt-px">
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
            <p className="md:hidden">(02)</p>
          </Body>
        </div>
        <div className="w-fit">
          <Copy blockColor="#262626">
            <h2 className="type-heading-lg w-fit text-right [&_.block-line-wrapper]:ml-auto">
              Te espero para <br />
              celebrar juntos
            </h2>
          </Copy>
        </div>
      </div>

      <div className="flex w-full flex-col gap-4">
        <div className="w-fit pt-4">
          <Copy blockColor="#262626">
            <p className="type-heading-lg w-fit">
              07 Enero <br /> 8:00PM — 4:00AM
            </p>
          </Copy>
        </div>
        <div className="relative w-full">
          <a
            href="#ubicacion"
            className="type-body-lg absolute bottom-3 left-3 inline-flex min-h-11 touch-manipulation items-center justify-center bg-neutral-800 px-4 py-3 md:px-5 font-bold text-neutral-100 transition-colors duration-300 hover:bg-neutral-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-neutral-800 motion-reduce:transition-none"
          >
            VER UBICACION
          </a>
          <img
            src="https://images.unsplash.com/photo-1429962714451-bb934ecdc4ec?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D"
            alt=""
            className="h-[45dvh] w-full object-cover object-center xs:h-[36dvh] lg:h-[40dvh]"
          />
        </div>
        <div className="flex w-full flex-col items-start justify-between md:flex-row md:justify-end">
          <div className="type-body-lg type-body-bold order-2 flex w-full items-start justify-end gap-8 pt-4 text-neutral-500 md:order-0 md:w-fit md:gap-0 md:pt-0">
            <Body triggerRef={sectionRef} y={40} delay={0.9}>
              <p className="md:hidden">(03)</p>
            </Body>
            <Body triggerRef={sectionRef} y={40} delay={0.9}>
              <p className="w-fit uppercase md:pt-px">
                La cuenta regresiva ya empezó y tu
                <br />
                lugar en la está listo para celebrar <br />
                esta hermosa noche.
              </p>
            </Body>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Invitation;
