const menuButton = document.querySelector(".menu-button");
const mobileMenuPage = document.getElementById("mobile-menu-page");
const mobileMenuLinks = document.querySelectorAll("#mobile-menu-page a");

if (menuButton && mobileMenuPage) {
  menuButton.addEventListener("click", () => {
    const isOpen = mobileMenuPage.classList.toggle("open");
    menuButton.setAttribute("aria-expanded", String(isOpen));
  });

  mobileMenuLinks.forEach((link) => {
    link.addEventListener("click", () => {
      mobileMenuPage.classList.remove("open");
      menuButton.setAttribute("aria-expanded", "false");
    });
  });
}
