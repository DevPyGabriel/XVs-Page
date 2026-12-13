import Gallery from "./components/sections/Gallery";
import Hero from "./components/sections/Hero";
import { useLenis, ReactLenis } from "lenis/react";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import gsap from "gsap";
import { LENIS_OPTIONS } from "./lib/lenis";
import Header from "./components/layout/Header";
import Invitation from "./components/sections/Invitation";

gsap.registerPlugin(ScrollTrigger);

function ScrollTriggerSync() {
  useLenis(() => ScrollTrigger.update());
  return null;
}

export default function App() {
  return (
    <ReactLenis root options={LENIS_OPTIONS}>
      <ScrollTriggerSync />
      <Header />
      <main className="min-h-dvh w-full overflow-x-hidden bg-neutral-100 text-neutral-800">
        <Hero />
        <Gallery />
        <Invitation />
      </main>
    </ReactLenis>
  );
}
