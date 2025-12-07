/* ✅ RST Spilworks — Robust Mobile Nav Controller */

const navToggle = document.querySelector(".mobile-nav-toggle");
const mainNav   = document.querySelector(".main-nav");
const overlay   = document.getElementById("nav-overlay");

function openMenu() {
  mainNav.classList.add("active");
  overlay.classList.add("active");
  navToggle.classList.add("open");
  navToggle.setAttribute("aria-expanded", "true");
  document.body.style.overflow = "hidden";
}

function closeMenu() {
  mainNav.classList.remove("active");
  overlay.classList.remove("active");
  navToggle.classList.remove("open");
  navToggle.setAttribute("aria-expanded", "false");
  document.body.style.overflow = "";
}

function toggleMenu() {
  const isOpen = mainNav.classList.contains("active");
  isOpen ? closeMenu() : openMenu();
}

/* ✅ Toggle works unlimited times */
navToggle.addEventListener("click", toggleMenu);

/* ✅ Close when clicking overlay */
overlay.addEventListener("click", closeMenu);

/* ✅ Close on ESC key */
document.addEventListener("keydown", (e) => {
  if (e.key === "Escape") closeMenu();
});

/* ✅ Auto-close when clicking ANY nav link */
mainNav.querySelectorAll("a").forEach(link => {
  link.addEventListener("click", closeMenu);
});
