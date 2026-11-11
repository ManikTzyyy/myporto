import Lenis from "lenis";
import "lenis/dist/lenis.css";

function initSmoothScroll() {
  return new Lenis({
    duration: 1,
    smoothWheel: true,
    wheelMultiplier: 0.8,
    touchMultiplier: 2,
    autoRaf: true,
  });
}

export { initSmoothScroll };
