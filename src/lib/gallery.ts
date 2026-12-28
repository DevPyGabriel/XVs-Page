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
    src: "/images/gallery-1.webp",
    alt: "",
  },
  {
    src: "/images/gallery-2.webp",
    alt: "",
  },
  {
    src: "/images/gallery-3.webp",
    alt: "",
  },
  {
    src: "/images/gallery-4.webp",
    alt: "",
  },
];
