import { IconMenu, IconX, IconBrandGithub } from "@tabler/icons-react";

export default function () {
  return (
    <nav className="flex justify-between p-4 items-center fixed top-0 w-full z-50">
      <div className="text-lg">MaNIK Skibidi</div>

      <button
        id="toggle-menu"
        className="bg-white border border-slate-500 w-14 h-14 flex items-center justify-center rounded-full hover:cursor-pointer hover:rotate-180 transition-all">
        <IconMenu />
      </button>

      <div
        id="menu"
        className="absolute bg-slate-800/20 w-full right-0 p-4 backdrop-blur-sm flex flex-col justify-between overflow-y-auto overflow-x-hidden">
        <div>
          <div className="flex justify-between items-center border-b border-slate-500 pb-2 mb-5 fadeup-menulink">
            <div className="text-5xl md:text-6xl text-slate-800">Menu</div>
            <button
              id="toggle-close-menu"
              className="hover:rotate-90 transition-all ease-in-out hover:border border-slate-500 rounded-full hover:cursor-pointer">
              <IconX className="h-12 w-12 md:h-24 md:w-24 text-slate-800" />
            </button>
          </div>

          <div className="flex flex-col text-7xl md:text-9xl gap-5">
            <a
              href="#about"
              className="menu-link  hover:text-white fadeup-menulink transition-all ease-in-out duration-300">
              About
            </a>
            <a
              href="#porto"
              className="menu-link  hover:text-white fadeup-menulink transition-all ease-in-out duration-300">
              Portfolio
            </a>
            <a
              href="#contact"
              className="menu-link  hover:text-white fadeup-menulink transition-all ease-in-out duration-300">
              Contact
            </a>
          </div>
        </div>
        <div className="text-white text-lg">
          <a
            href="https://github.com/ManikTzyyy"
            className="github-link flex items-center gap-3 fadeup-menulink">
            <span>
              <IconBrandGithub />
            </span>
            <span>ManikTzyyy</span>
          </a>
        </div>
      </div>
    </nav>
  );
}


