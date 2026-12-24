// transition.js

import gsap from "gsap";

document.addEventListener("DOMContentLoaded", () => {
  revealTransition();

  function revealTransition() {
    return new Promise((resolve) => {
      gsap.set(".transition-overlay", { scaleY: 1, transformOrigin: "top" });
      gsap.to(".transition-overlay", {
        scaleY: 0,
        duration: 0.6,
        stagger: -0.1,
        ease: "power2.inOut",
        onComplete: resolve,
      });
    });
  }

  function animateTransition() {
    return new Promise((resolve) => {
      gsap.set(".transition-overlay", { scaleY: 0, transformOrigin: "bottom" });
      gsap.to(".transition-overlay", {
        scaleY: 1,
        duration: 0.6,
        stagger: 0.1,
        ease: "power2.inOut",
        onComplete: resolve,
      });
    });
  }

  function closeMenuIfOpen() {
    const menuToggleBtn = document.querySelector(".menu-toggle-btn");
    if (menuToggleBtn && menuToggleBtn.classList.contains("menu-open")) {
      menuToggleBtn.click();
    }
  }

  function isSamePage(href) {
    if (!href || href === "#" || href === "") return true;

    const base = import.meta.env.BASE_URL;
    const normalizedBase = base.replace(/\/+$/, "");
    const currentUrl = new URL(window.location.href);
    const targetUrl = new URL(href, window.location.href);

    const normalizePath = (pathname) => {
      const trimmed = pathname.replace(/\/+$/, "");
      if (trimmed === "" || trimmed === normalizedBase) {
        return `${base}index.html`;
      }
      return pathname.endsWith("/") ? `${pathname}index.html` : pathname;
    };

    return (
      normalizePath(currentUrl.pathname) === normalizePath(targetUrl.pathname)
    );
  }

  document.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", (event) => {
      const href = link.getAttribute("href");
      const target = link.getAttribute("target");

      // Allow external links, downloads, new tabs, mailto, tel, and in-page hash anchors
      if (
        !href ||
        target === "_blank" ||
        link.hasAttribute("download") ||
        href.startsWith("http") ||
        href.startsWith("mailto:") ||
        href.startsWith("tel:") ||
        href.endsWith(".pdf")
      ) {
        return;
      }

      if (href.startsWith("#")) {
        const targetEl = href.length > 1 ? document.querySelector(href) : null;
        if (targetEl) {
          event.preventDefault();
          closeMenuIfOpen();
          setTimeout(() => {
            targetEl.scrollIntoView({ behavior: "smooth" });
          }, 80);
          return;
        }
        closeMenuIfOpen();
        return;
      }

      if (isSamePage(href)) {
        const targetUrl = new URL(href, window.location.href);
        closeMenuIfOpen();
        if (targetUrl.hash) {
          const targetEl = document.querySelector(targetUrl.hash);
          if (targetEl) {
            event.preventDefault();
            setTimeout(() => {
              targetEl.scrollIntoView({ behavior: "smooth" });
            }, 80);
            return;
          }
        }
        event.preventDefault();
        return;
      }

      event.preventDefault();
      animateTransition().then(() => {
        window.location.href = href;
      });
    });
  });
});
