import { useEffect } from "react";
import "./App.css";

import Nav from "./layout/Nav";
import Hero from "./layout/Hero";
import About from "./layout/About";
import { Banner } from "./components/Banner";

import { initNavbar } from "./utilities/nav";
import { initSmoothScroll } from "./utilities/lenis";
import Porto from "./layout/Porto";
import Footer from "./layout/Footer";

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
    <div className="min-h-screen overflow-hidden bg-white text-stone-900 transition-colors duration-300 dark:bg-stone-900 dark:text-slate-100">
      <Nav />
      <div className="mx-auto w-full max-w-300">
        <div className="px-4  ">
          <Hero />
          <About />
        </div>
        <Banner />
        <div className="px-4">
          <Porto />
        </div>
      </div>
      <div className="bg-stone-950 ">
        <div className="mx-auto w-full max-w-300">
          <Footer />
        </div>
      </div>
    </div>
  );
}

export default App;
