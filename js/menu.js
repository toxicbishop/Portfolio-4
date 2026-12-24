// menu.js

import gsap from "gsap";

document.addEventListener("DOMContentLoaded", () => {
  const menuToggleBtn = document.querySelector(".menu-toggle-btn");
  const navOverlay = document.querySelector(".nav-overlay");
  if (!menuToggleBtn || !navOverlay) return;

  const openLabel = document.querySelector(".open-label");
  const closeLabel = document.querySelector(".close-label");
  const navItems = document.querySelectorAll(".nav-item");
  let isMenuOpen = false;
  let isAnimating = false;
  let scrollY = 0;

  const openMenu = () => {
    if (isAnimating) {
      gsap.killTweensOf([navOverlay, openLabel, closeLabel, navItems]);
    }
    isAnimating = true;
    isMenuOpen = true;

    navOverlay.style.pointerEvents = "all";
    menuToggleBtn.classList.add("menu-open");
    menuToggleBtn.setAttribute("aria-expanded", "true");
    scrollY = window.scrollY;
    document.body.style.position = "fixed";
    document.body.style.top = `-${scrollY}px`;
    document.body.style.width = "100%";

    gsap.to([openLabel, closeLabel], { y: "-1rem", duration: 0.3 });
    gsap.to(navOverlay, {
      opacity: 1,
      duration: 0.3,
      onComplete: () => {
        isAnimating = false;
      },
    });
    gsap.to([navItems, ".nav-footer-item-header", ".nav-footer-item-copy"], {
      opacity: 1,
      y: "0%",
      duration: 0.75,
      stagger: 0.06,
      ease: "power4.out",
    });
  };

  const closeMenu = () => {
    if (isAnimating) {
      gsap.killTweensOf([navOverlay, openLabel, closeLabel, navItems]);
    }
    isAnimating = true;
    isMenuOpen = false;

    navOverlay.style.pointerEvents = "none";
    menuToggleBtn.classList.remove("menu-open");
    menuToggleBtn.setAttribute("aria-expanded", "false");
    document.body.style.position = "";
    document.body.style.top = "";
    document.body.style.width = "";
    window.scrollTo(0, scrollY);

    gsap.to([openLabel, closeLabel], { y: "0rem", duration: 0.3 });
    gsap.to(navOverlay, {
      opacity: 0,
      duration: 0.3,
      onComplete: () => {
        gsap.set(
          [navItems, ".nav-footer-item-header", ".nav-footer-item-copy"],
          { opacity: 0, y: "100%" }
        );
        isAnimating = false;
      },
    });
  };

  menuToggleBtn.addEventListener("click", () => {
    if (isMenuOpen) closeMenu();
    else openMenu();
  });

  menuToggleBtn.addEventListener("keydown", (e) => {
    if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      if (isMenuOpen) closeMenu();
      else openMenu();
    }
  });

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && isMenuOpen) {
      closeMenu();
    }
  });
});
