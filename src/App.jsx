import { useEffect } from "react";
import "./App.css";
import Nav from "./layout/Nav";
import Hero from "./layout/hero";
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
    <>
      <Nav />
      <Hero />
      <About />
    </>
  );
}

export default App;
