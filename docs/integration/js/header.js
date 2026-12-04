// Ouverture / fermeture du menu sur petit écran
initBurgerMenu();

function initBurgerMenu() {
  const menuNavbar = document.getElementById("menu-navbar");
  const menuButton = document.getElementById("menu-button");

  menuButton.addEventListener("click", () => {
    const isOpen = menuNavbar.classList.toggle("expanded");
    menuButton.setAttribute("aria-expanded", isOpen);
  });
}
