// ===== MENU =====
const menuToggle = document.getElementById("menuToggle");
const navMenu = document.getElementById("navMenu");

menuToggle.onclick = () => {
  menuToggle.classList.toggle("active");
  navMenu.classList.toggle("active");
};

// ===== PRELOADER (خفيف) =====
window.addEventListener("load", () => {
  const preloader = document.getElementById("preloader");
  preloader.style.opacity = "0";
  setTimeout(() => preloader.remove(), 600);
});

// ===== ACTIVE LINK (optimized) =====
const links = document.querySelectorAll(".nav-link");
const sections = document.querySelectorAll("section");

let ticking = false;

window.addEventListener("scroll", () => {
  if (!ticking) {
    window.requestAnimationFrame(() => {
      let current = "hero";

      sections.forEach(section => {
        const top = section.offsetTop - 200;
        if (scrollY >= top) current = section.id;
      });

      links.forEach(link => {
        link.classList.toggle(
          "active",
          link.getAttribute("href") === "#" + current
        );
      });

      ticking = false;
    });
    ticking = true;
  }
});

// ===== SLIDER (خفيف) =====
const track = document.querySelector(".slider-track");
const imgs = document.querySelectorAll(".slider-track img");
let index = 0;
let imgW = imgs[0].offsetWidth + 20;

setInterval(() => {
  index = (index + 1) % (imgs.length - 2);
  track.style.transform = `translateX(-${index * imgW}px)`;
}, 3500);
