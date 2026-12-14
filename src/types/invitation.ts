// Tipos compartidos de la invitación (evento, invitado, galería, etc.).

export type EventLocation = {
  /** Nombre del lugar o salón. */
  venueName: string;
  /** Calle y número. */
  address: string;
  /** Ciudad / estado. */
  city: string;
  /** Texto que se usa para buscar el lugar en Google Maps. */
  mapQuery: string;
  /** Referencia breve para ayudar a llegar (opcional). */
  reference?: string;
};
