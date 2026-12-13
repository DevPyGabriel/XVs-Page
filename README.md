# XVs Page — Invitación digital de 15 años

Base de proyecto lista para desarrollar una landing page de invitación a una fiesta de XV años: React + TypeScript + Vite + Tailwind CSS v4 + GSAP. La estructura está pensada para construir rápido, con contenido editable separado de la UI y animaciones centralizadas.

> Estado actual: solo estructura, configuración y dependencias. Los archivos `.tsx`/`.ts` son stubs vacíos con un comentario; no hay código de interfaz todavía.

## Stack

| Herramienta   | Versión | Uso                                |
| ------------- | ------- | ---------------------------------- |
| React         | 19      | UI                                 |
| TypeScript    | 5.9     | Tipado                             |
| Vite          | 7       | Dev server y build                 |
| Tailwind CSS  | 4.1     | Estilos (plugin oficial de Vite)   |
| GSAP          | 3.13    | Animaciones                        |
| `@gsap/react` | 2.1     | `useGSAP`, integración con React   |
| ESLint        | 9       | Linting                            |
| Prettier      | 3       | Formato + orden de clases Tailwind |

## Estructura

```text
.
├── public/                     # Archivos servidos tal cual (sin hash)
│   ├── images/
│   │   └── gallery/            # Fotos de la galería
│   ├── audio/                  # Música de fondo / playlist
│   ├── video/                  # Video de apertura
│   └── fonts/                  # Tipografías autoalojadas
├── src/
│   ├── animations/             # Timelines y helpers GSAP reutilizables
│   ├── assets/                 # Recursos importados por Vite (con hash)
│   │   ├── fonts/
│   │   ├── images/
│   │   └── videos/
│   ├── components/
│   │   ├── layout/             # Header, footer, wrapper de página
│   │   ├── sections/           # Secciones de la invitación
│   │   └── ui/                 # Componentes reutilizables (botones, cards…)
│   ├── data/                   # Contenido editable de la fiesta
│   ├── hooks/                  # Hooks propios (animación, countdown, RSVP…)
│   ├── lib/                    # Configuración y utilidades compartidas
│   ├── styles/                 # globals.css y tokens de Tailwind
│   ├── types/                  # Tipos TypeScript compartidos
│   ├── App.tsx                 # Raíz de la app (stub)
│   ├── main.tsx                # Punto de entrada (stub)
│   └── vite-env.d.ts
├── index.html                  # Metadatos, Open Graph y fuentes
├── vite.config.ts              # Alias `@` y plugins
├── tsconfig*.json
├── eslint.config.js
└── .env.example
```

## Convenciones

- **Alias `@/`** → `src/`. Ejemplo: `import { Button } from "@/components/ui/Button"`.
- **Recursos**: lo que se importa desde componentes va en `src/assets`; lo que se referencia por URL (`/images/...`) va en `public`.
- **Contenido editable** (fecha, lugares, nombres) siempre en `src/data`, nunca hardcodeado en los componentes.
- **Componentes**: un archivo por componente, export default, PascalCase. Secciones con sufijo `Section`.
- **Animaciones**: registrar plugins una sola vez en `src/lib/gsap.ts` y usar `useGSAP` de `@gsap/react` en los componentes.
- **Tipos**: los modelos de dominio (evento, invitado, RSVP) en `src/types`; los `props` viven junto a cada componente.

## Secciones sugeridas para la landing

Crear cada archivo en `src/components/sections/` cuando se desarrolle:

| Archivo                | Contenido                                       |
| ---------------------- | ----------------------------------------------- |
| `HeroSection.tsx`      | Portada: nombre, fecha, foto principal, CTA     |
| `CountdownSection.tsx` | Cuenta regresiva al evento                      |
| `DetailsSection.tsx`   | Ceremonia, recepción, hora y ubicación con mapa |
| `StorySection.tsx`     | Historia / mensaje de los XV años               |
| `CourtSection.tsx`     | Corte de honor y chambelanes                    |
| `GallerySection.tsx`   | Galería de fotos / recuerdos                    |
| `DressCodeSection.tsx` | Código de vestimenta                            |
| `PlaylistSection.tsx`  | Sugerencia de canciones                         |
| `GiftsSection.tsx`     | Mesa de regalos / datos bancarios               |
| `RsvpSection.tsx`      | Formulario de confirmación de asistencia        |
| `FooterSection.tsx`    | Cierre, contacto y redes                        |

Los componentes de apoyo van en `ui/` (`Button`, `SectionTitle`, `Card`, `CountdownUnit`, etc.) y la composición global en `layout/PageLayout.tsx`.

## Comandos

```bash
npm install        # instalar dependencias
npm run dev        # servidor de desarrollo
npm run typecheck  # verificación de tipos
npm run lint       # ESLint
npm run format     # Prettier (ordena clases de Tailwind)
npm run build      # build de producción
npm run preview    # previsualizar el build
```

## Próximos pasos

1. Completar `src/data/invitation.ts` con los datos reales de la fiesta.
2. Definir los tipos en `src/types/invitation.ts`.
3. Configurar tipografías y paleta en `src/styles/globals.css` (`@theme`).
4. Completar metadatos y Open Graph en `index.html`.
5. Desarrollar los componentes de `sections/` y armar `layout/PageLayout.tsx`.
6. Conectar el RSVP usando `VITE_RSVP_ENDPOINT`.
