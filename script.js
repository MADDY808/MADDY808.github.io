// 1. Mobile menu: open or close it, and close it after a link is chosen.
const menu = document.querySelector("#menu");
const menuButton = document.querySelector(".menu-button");

function setMenu(open) {
  menu.classList.toggle("open", open);
  menuButton.setAttribute("aria-expanded", String(open));
  menuButton.textContent = open ? "Close" : "Menu";
}

menuButton.addEventListener("click", () => setMenu(!menu.classList.contains("open")));
menu.addEventListener("click", (event) => {
  if (event.target.matches("a")) setMenu(false);
});

// 2. Highlight the menu link of the section in the middle of the screen.
const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      menu.querySelectorAll("a").forEach((link) => {
        link.classList.toggle("active", link.hash === "#" + entry.target.id);
      });
    });
  },
  { rootMargin: "-50% 0px -50% 0px" }
);

document.querySelectorAll("main > section").forEach((section) => observer.observe(section));
