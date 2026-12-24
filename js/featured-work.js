// featured-work.js

import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

document.addEventListener("DOMContentLoaded", () => {
  const isHomePage = document.querySelector(".page.home-page");
  if (!isHomePage) return;

  gsap.registerPlugin(ScrollTrigger);

  let scrollTriggerInstance = null;

  const initAnimations = () => {
    const featuredTitles = document.querySelector(".featured-titles");
    const slides = featuredTitles
      ? Array.from(featuredTitles.querySelectorAll(".featured-title-wrapper"))
      : [];
    const indicatorContainer = document.querySelector(".featured-work-indicator");
    const imagesContainer = document.querySelector(".featured-images");

    if (!featuredTitles || slides.length === 0) return;

    if (scrollTriggerInstance) {
      scrollTriggerInstance.kill();
      scrollTriggerInstance = null;
    }

    // Mobile / tablet fallback: stacked vertical layout with natural flow
    if (window.innerWidth <= 1000) {
      gsap.set(featuredTitles, { clearProps: "x,width" });
      if (imagesContainer) imagesContainer.innerHTML = "";
      if (indicatorContainer) indicatorContainer.innerHTML = "";
      return;
    }

    const slideCount = slides.length;
    // Dynamically size horizontal track to fit every slide
    featuredTitles.style.width = `${slideCount * 100}vw`;
    const moveDistance = window.innerWidth * (slideCount - 1);

    // Build section indicator dots matching actual slide count (capped cleanly for height)
    if (indicatorContainer) {
      indicatorContainer.innerHTML = "";
      const markerCount = Math.min(slideCount, 5);
      for (let section = 1; section <= markerCount; section++) {
        const sectionNumber = document.createElement("p");
        sectionNumber.className = "mn";
        sectionNumber.textContent = `0${section}`;
        indicatorContainer.appendChild(sectionNumber);
        for (let i = 0; i < 6; i++) {
          const indicator = document.createElement("div");
          indicator.className = "indicator";
          indicatorContainer.appendChild(indicator);
        }
      }
    }

    // Coordinates for 3D floating background cards
    const featuredCardPosSmall = [
      { y: 100, x: 1000 },
      { y: 1500, x: 100 },
      { y: 1250, x: 1950 },
      { y: 1500, x: 850 },
      { y: 200, x: 2100 },
      { y: 250, x: 600 },
      { y: 1100, x: 1650 },
      { y: 1000, x: 800 },
      { y: 900, x: 2200 },
      { y: 150, x: 1600 },
    ];
    const featuredCardPosLarge = [
      { y: 800, x: 5000 },
      { y: 2000, x: 3000 },
      { y: 240, x: 4450 },
      { y: 1200, x: 3450 },
      { y: 500, x: 2200 },
      { y: 750, x: 1100 },
      { y: 1850, x: 3350 },
      { y: 2200, x: 1300 },
      { y: 3000, x: 1950 },
      { y: 500, x: 4500 },
    ];
    const featuredCardPos =
      window.innerWidth >= 1600 ? featuredCardPosLarge : featuredCardPosSmall;

    const base = import.meta.env.BASE_URL;
    const projectImages = [
      `${base}images/work-items/Dsa-Study-Hub-Homepage.png`,
      `${base}images/work-items/CRYPTVAULT.png`,
      `${base}images/work-items/voting-system.gif`,
      `${base}images/work-items/costoflivingbenagluru.png`,
      `${base}images/work-items/kssem-Clg-ERP-Dashboard.png`,
      `${base}images/work-items/IPL-Dashboard.png`,
      `${base}images/work-items/Dashboard-Chain-of-Thought.png`,
      `${base}images/work-items/nanoGPT-interface.png`,
      `${base}images/work-items/chat-bot.png`,
      `${base}images/work-items/weather-cli-gif.gif`,
    ];

    if (imagesContainer) {
      imagesContainer.innerHTML = "";
      projectImages.forEach((src, i) => {
        const featuredImgCard = document.createElement("div");
        featuredImgCard.className = `featured-img-card featured-img-card-${i + 1}`;
        const img = document.createElement("img");
        img.src = src;
        img.alt = `Featured project preview ${i + 1}`;
        img.loading = "lazy";
        featuredImgCard.appendChild(img);

        const position = featuredCardPos[i % featuredCardPos.length];
        gsap.set(featuredImgCard, {
          x: position.x,
          y: position.y,
          z: -1500,
          scale: 0,
        });
        imagesContainer.appendChild(featuredImgCard);
      });
    }

    const featuredImgCards = document.querySelectorAll(".featured-img-card");
    const scrollLength = Math.max(window.innerHeight * 5, slideCount * window.innerHeight * 0.65);

    scrollTriggerInstance = ScrollTrigger.create({
      trigger: ".featured-work",
      start: "top top",
      end: `+=${scrollLength}px`,
      pin: true,
      scrub: 1,
      onUpdate: (self) => {
        const xPosition = -moveDistance * self.progress;
        gsap.set(featuredTitles, { x: xPosition });

        const step = 0.8 / Math.max(1, featuredImgCards.length);
        featuredImgCards.forEach((featuredImgCard, index) => {
          const staggerOffset = index * step;
          const scaledProgress = (self.progress - staggerOffset) * 2.5;
          const individualProgress = Math.max(0, Math.min(1, scaledProgress));
          const newZ = -1500 + 3000 * individualProgress;
          const scale = Math.max(0, Math.min(1, individualProgress * 10));
          gsap.set(featuredImgCard, { z: newZ, scale });
        });

        const indicators = document.querySelectorAll(".indicator");
        const progressPerIndicator = 1 / Math.max(1, indicators.length);
        indicators.forEach((indicator, index) => {
          const indicatorStart = index * progressPerIndicator;
          gsap.to(indicator, {
            opacity: self.progress > indicatorStart ? 1 : 0.2,
            duration: 0.25,
          });
        });
      },
    });
  };

  initAnimations();

  let resizeTimer;
  window.addEventListener("resize", () => {
    clearTimeout(resizeTimer);
    resizeTimer = setTimeout(initAnimations, 150);
  });
});
