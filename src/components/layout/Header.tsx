import { useEffect, useRef, useState } from "react";
import { useLenis } from "lenis/react";
import gsap from "gsap";

const navigationItems = [
  { href: "#hero", number: "01", label: "Inicio" },
  { href: "#galeria", number: "02", label: "Galeria" },
  { href: "#invitacion", number: "03", label: "Invitacion" },
  { href: "#ubicacion", number: "04", label: "Ubicacion" },
];

const Header = () => {
  const [activeHref, setActiveHref] = useState("");
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const lenis = useLenis();
  const menuRef = useRef<HTMLDivElement>(null);
  const menuTimeline = useRef<gsap.core.Timeline | null>(null);

  useEffect(() => {
    const sections = navigationItems
      .map(({ href }) => document.getElementById(href.slice(1)))
      .filter((section): section is HTMLElement => section !== null);

    if (sections.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const activeSection = entries.find((entry) => entry.isIntersecting);

        if (activeSection) {
          setActiveHref(`#${activeSection.target.id}`);
        }
      },
      { rootMargin: "-49% 0px -49% 0px" },
    );

    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const menu = menuRef.current;
    if (!menu) return;

    const items = menu.querySelectorAll<HTMLElement>("[data-menu-item]");
    const image = menu.querySelector<HTMLElement>("[data-menu-image]");

    gsap.set(menu, { clipPath: "inset(0 0 100% 0)" });

    const timeline = gsap
      .timeline({ paused: true })
      .to(menu, {
        clipPath: "inset(0 0 0% 0)",
        duration: 0.75,
        ease: "power4.inOut",
      })
      .fromTo(
        items,
        { y: -32, autoAlpha: 0 },
        {
          y: 0,
          autoAlpha: 1,
          duration: 0.45,
          stagger: 0.07,
          ease: "power3.out",
        },
        "-=0.45",
      )
      .fromTo(
        image,
        { y: 32, autoAlpha: 0 },
        { y: 0, autoAlpha: 1, duration: 0.5, ease: "power3.out" },
        "-=0.3",
      );

    menuTimeline.current = timeline;

    return () => {
      timeline.kill();
      menuTimeline.current = null;
    };
  }, []);

  useEffect(() => {
    const timeline = menuTimeline.current;
    if (!timeline) return;

    const reduceMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;

    if (reduceMotion) {
      timeline.progress(isMenuOpen ? 1 : 0);
      if (isMenuOpen) lenis?.stop();
      else lenis?.start();
      return;
    }

    if (isMenuOpen) {
      lenis?.stop();
      timeline.timeScale(1).play();
    } else {
      timeline.timeScale(1.6).reverse();
      lenis?.start();
    }
  }, [isMenuOpen, lenis]);

  useEffect(() => {
    if (!isMenuOpen) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setIsMenuOpen(false);
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isMenuOpen]);

  useEffect(() => {
    const mediaQuery = window.matchMedia("(min-width: 48rem)");
    const handleChange = (event: MediaQueryListEvent) => {
      if (event.matches) setIsMenuOpen(false);
    };

    mediaQuery.addEventListener("change", handleChange);
    return () => mediaQuery.removeEventListener("change", handleChange);
  }, []);

  const closeMenu = () => {
    setIsMenuOpen(false);
  };

  return (
    <>
      <header className="fixed top-0 z-30 w-full mix-blend-difference">
        <div className="px-4 py-4 text-neutral-100 xs:px-6 md:px-8 lg:px-12">
          <div className="flex w-full items-center justify-between font-cossette-texte md:items-start">
            <a href="#hero" className="uppercase" onClick={closeMenu}>
              <span>Fernandez Family</span>
            </a>
            <button
              type="button"
              onClick={() => setIsMenuOpen((open) => !open)}
              aria-expanded={isMenuOpen}
              aria-controls="mobile-menu"
              aria-label={isMenuOpen ? "Cerrar menú" : "Abrir menú"}
              className="relative flex w-8 flex-col gap-1 md:hidden"
            >
              <span
                className={`block h-0.5 w-8 bg-neutral-100 transition-transform duration-300 motion-reduce:transition-none ${
                  isMenuOpen ? "translate-y-[3px] rotate-45" : ""
                }`}
              />
              <span
                className={`block h-0.5 w-8 bg-neutral-100 transition-transform duration-300 motion-reduce:transition-none ${
                  isMenuOpen ? "-translate-y-[3px] -rotate-45" : ""
                }`}
              />
            </button>
            <nav
              aria-label="Navegación principal"
              className="hidden items-center gap-6 lg:gap-12 uppercase md:flex"
            >
              {navigationItems.map(({ href, number, label }) => {
                const isActive = activeHref === href;

                return (
                  <a
                    key={href}
                    href={href}
                    aria-current={isActive ? "location" : undefined}
                    className={`relative flex items-center gap-2 pb-1 after:absolute after:inset-x-0 after:bottom-0 after:h-0.5 after:origin-left after:scale-x-0 after:bg-current after:transition-transform after:duration-300 hover:after:scale-x-100 focus-visible:after:scale-x-100 motion-reduce:after:transition-none ${
                      isActive ? "after:scale-x-100" : ""
                    }`}
                  >
                    <span className="opacity-50">{number}</span> {label}
                  </a>
                );
              })}
            </nav>
          </div>
        </div>
      </header>

      <div
        id="mobile-menu"
        ref={menuRef}
        role="dialog"
        aria-modal="true"
        aria-label="Menú de navegación"
        aria-hidden={!isMenuOpen}
        inert={!isMenuOpen}
        style={{ clipPath: "inset(0 0 100% 0)" }}
        className={`fixed inset-0 z-20 h-dvh w-full overflow-hidden bg-neutral-800 text-neutral-100 md:hidden ${
          isMenuOpen ? "pointer-events-auto" : "pointer-events-none"
        }`}
      >
        <nav
          aria-label="Navegación móvil"
          className="relative flex h-full flex-col justify-end gap-8 overflow-y-auto px-4 pt-24 pb-8 xs:px-6"
        >
          <ul className="flex flex-col">
            {navigationItems.map(({ href, number, label }) => {
              const isActive = activeHref === href;

              return (
                <li key={href}>
                  <a
                    href={href}
                    data-menu-item
                    aria-current={isActive ? "location" : undefined}
                    onClick={closeMenu}
                    className={`flex items-start gap-4 border-b py-2 font-cossette-titre text-4xl tracking-tight uppercase transition-colors duration-300 xs:text-5xl ${
                      isActive
                        ? "border-neutral-100/20"
                        : "border-transparent hover:border-neutral-100/20"
                    }`}
                  >
                    <span className="font-cossette-texte tracking-tighter opacity-50 text-base">
                      ({number})
                    </span>
                    <span className="">{label}</span>
                  </a>
                </li>
              );
            })}
          </ul>

          <div
            aria-hidden="true"
            data-menu-image
            className="menu-image h-[30dvh] w-full shrink-0"
          />
        </nav>
      </div>
    </>
  );
};

export default Header;
