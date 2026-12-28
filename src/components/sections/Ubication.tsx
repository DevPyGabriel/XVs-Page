import { useRef } from "react";
import Body from "../ui/Body";
import Copy from "../ui/Copy";
import { eventLocation } from "../../data/invitation";

const Ubication = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const mapQuery = encodeURIComponent(eventLocation.mapQuery);
  const mapEmbedUrl = `https://www.google.com/maps?q=${mapQuery}&output=embed`;

  return (
    <section
      id="ubicacion"
      ref={sectionRef}
      className="flex min-h-dvh w-full flex-col justify-between bg-neutral-800 p-5 text-neutral-100 xs:p-6 md:p-8 lg:p-12"
    >
      <div className="flex w-full flex-col items-start justify-between md:flex-row">
        <Copy blockColor="#f5f5f5">
          <h2 className="type-heading-lg w-fit">
            El lugar de <br />
            la celebración
          </h2>
        </Copy>

        <div className="flex w-full items-start justify-end gap-8 pt-4 text-neutral-500 sm:pt-8 md:w-fit md:pt-0">
          <Body triggerRef={sectionRef} y={40}>
            <p className="type-body-lg type-body-bold md:hidden">(04)</p>
          </Body>
          <Body triggerRef={sectionRef} y={40} delay={0.1}>
            <p className="type-body-lg type-body-bold w-fit text-right uppercase md:pt-px">
              Todo está listo para <br />
              recibirte — solo falta <br />
              que llegues.
            </p>
          </Body>
        </div>
      </div>

      <div className="flex w-full flex-col gap-4 pt-8 md:pt-10">
        <div className="grid w-full grid-cols-1 gap-6 md:grid-cols-[minmax(0,1fr)_minmax(0,2fr)] md:items-end">
          <div className="flex flex-col gap-6">
            <div className="flex flex-col gap-3">
              <Body triggerRef={sectionRef} y={30}>
                <p className="type-body-lg type-body-bold uppercase text-neutral-500">
                  Dirección
                </p>
              </Body>
              <Body triggerRef={sectionRef} y={30} delay={0.05}>
                <p className="type-body-lg type-body-bold uppercase text-neutral-100">
                  {eventLocation.venueName}
                </p>
              </Body>
              {eventLocation.address || eventLocation.city ? (
                <Body triggerRef={sectionRef} y={30} delay={0.1}>
                  <p className="type-body-lg uppercase text-neutral-500">
                    {eventLocation.address}
                    {eventLocation.address && eventLocation.city ? <br /> : null}
                    {eventLocation.city}
                  </p>
                </Body>
              ) : null}
              {eventLocation.reference ? (
                <Body triggerRef={sectionRef} y={30} delay={0.15}>
                  <p className="type-body-lg text-neutral-500">
                    {eventLocation.reference}
                  </p>
                </Body>
              ) : null}
            </div>

            <Body triggerRef={sectionRef} y={30} delay={0.2}>
              <a
                href={eventLocation.mapUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="type-body-lg inline-flex min-h-11 w-fit touch-manipulation items-center justify-center bg-neutral-100 px-4 py-3 font-bold uppercase text-neutral-800 transition-colors duration-300 hover:bg-neutral-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-neutral-100 motion-reduce:transition-none md:px-5"
              >
                Abrir en Google Maps
              </a>
            </Body>
          </div>

          <div className="relative w-full overflow-hidden bg-neutral-700">
            <iframe
              title={`Mapa de ${eventLocation.venueName}`}
              src={mapEmbedUrl}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              className="h-[42dvh] w-full border-0 grayscale contrast-125 xs:h-[45dvh] md:h-[52dvh]"
            />
          </div>
        </div>

        <div className="type-body-bold flex w-full items-center justify-between uppercase">
          <Body triggerRef={sectionRef}>
            <p className="text-neutral-100">
              Ubicación / {eventLocation.venueName}
            </p>
          </Body>
          <Body triggerRef={sectionRef} delay={0.05}>
            <p className="text-neutral-500">Te esperamos</p>
          </Body>
        </div>
      </div>
    </section>
  );
};

export default Ubication;
