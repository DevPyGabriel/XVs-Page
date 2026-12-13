export type GalleryImage = {
  /** URL de la imagen (por ahora, Unsplash). */
  src: string;
  /** Texto alternativo. Déjalo vacío si la imagen es decorativa. */
  alt?: string;
};

/**
 * Imágenes de la galería, en el orden en que se deslizan horizontalmente.
 * Para agregar una nueva, añade un objeto al final del array.
 */
export const GALLERY_IMAGES: GalleryImage[] = [
  {
    src: "https://images.unsplash.com/photo-1532675432006-329c6fed7045?q=80&w=627&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D",
    alt: "",
  },
  {
    src: "https://images.unsplash.com/photo-1590131222139-91ba5992e4ed?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D",
    alt: "",
  },
  {
    src: "https://images.unsplash.com/photo-1511795409834-ef04bbd61622?q=80&w=1170&auto=format&fit=crop",
    alt: "",
  },
  {
    src: "https://images.unsplash.com/photo-1492684223066-81342ee5ff30?q=80&w=1170&auto=format&fit=crop",
    alt: "",
  },
  {
    src: "https://images.unsplash.com/photo-1464366400600-7168b8af9bc3?q=80&w=1170&auto=format&fit=crop",
    alt: "",
  },
  {
    src: "https://images.unsplash.com/photo-1530103862676-de8c9debad1d?q=80&w=1170&auto=format&fit=crop",
    alt: "",
  },
];
