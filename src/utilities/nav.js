export function initNavbar() {
  const toggleButton = document.getElementById("toggle-menu");
  const toggleCloseMenu = document.getElementById("toggle-close-menu");
  const menu = document.getElementById("menu");
  const menuLinks = document.querySelectorAll(".menu-link");

  const openMenu = () => {
    menu.classList.toggle("expanded");
  };

  const closeMenu = () => {
    menu.classList.remove("expanded");
  };

  toggleButton.addEventListener("click", openMenu);
  toggleCloseMenu.addEventListener("click", closeMenu);

  menuLinks.forEach((link) => link.addEventListener("click", closeMenu));

  return () => {
    toggleButton.removeEventListener("click", openMenu);
    toggleCloseMenu.removeEventListener("click", closeMenu);
    menuLinks.forEach((link) => link.removeEventListener("click", closeMenu));
  };
}