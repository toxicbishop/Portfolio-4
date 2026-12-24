// work.js — Project category filtering & subtle reveal animations

import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

document.addEventListener("DOMContentLoaded", () => {
  const workPage = document.querySelector(".page.work-page");
  if (!workPage) return;

  gsap.registerPlugin(ScrollTrigger);

  const filterButtons = document.querySelectorAll(".filter-btn");
  const projectCards = document.querySelectorAll(".work-card");
  const countLabel = document.querySelector(".work-count");

  const updateCount = () => {
    if (!countLabel) return;
    const visible = Array.from(projectCards).filter(
      (card) => !card.classList.contains("is-hidden")
    ).length;
    countLabel.textContent = `Showing [ ${visible} / ${projectCards.length} ]`;
  };

  filterButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
      const filter = btn.dataset.filter;

      filterButtons.forEach((b) => {
        b.classList.toggle("active", b === btn);
        b.setAttribute("aria-pressed", String(b === btn));
      });

      const shownCards = [];
      projectCards.forEach((card) => {
        const categories = (card.dataset.category || "").split(/\s+/);
        const match = filter === "all" || categories.includes(filter);
        card.classList.toggle("is-hidden", !match);
        if (match) shownCards.push(card);
      });

      updateCount();

      gsap.fromTo(
        shownCards,
        { opacity: 0, y: 18 },
        {
          opacity: 1,
          y: 0,
          duration: 0.4,
          stagger: 0.04,
          ease: "power2.out",
          clearProps: "transform",
        }
      );

      ScrollTrigger.refresh();
    });
  });

  updateCount();
});
