import { useEffect } from "react";
import "./App.css";

import Nav from "./layout/Nav";
import Hero from "./layout/Hero";
import About from "./layout/About";

import { initNavbar } from "./utilities/nav";
import { initSmoothScroll } from "./utilities/lenis";

function App() {
  useEffect(() => {
    const cleanupNavbar = initNavbar();
    const lenis = initSmoothScroll();

    return () => {
      cleanupNavbar();
      lenis.destroy();
    };
  }, []);

  return (
    <div className="min-h-screen bg-white text-stone-900 transition-colors duration-300 dark:bg-stone-900 dark:text-slate-100">
      <Nav />
      <Hero />
      <About />
    </div>
  );
}

export default App;
