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
      <div className="flex w-full items-center justify-center">
        <Copy blockColor="#262626">
          <p className="type-heading-lg w-fit">07d : 16h : 21m</p>
        </Copy>
      </div>
    </section>
  );
};

export default Invitation;
