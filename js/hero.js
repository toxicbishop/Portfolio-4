// hero.js

import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

document.addEventListener("DOMContentLoaded", () => {
  const isHomePage = document.querySelector(".page.home-page");
  if (!isHomePage) return;

  gsap.registerPlugin(ScrollTrigger);

  const heroImg = document.querySelector(".hero-img img");
  if (!heroImg) return;

  let currentImageIndex = 0;

  const base = import.meta.env.BASE_URL;
  const projectImages = [
    `${base}images/work-items/kssem-Clg-ERP-Dashboard.png`,
    `${base}images/work-items/IPL-Dashboard.png`,
    `${base}images/work-items/Dashboard-Chain-of-Thought.png`,
    `${base}images/work-items/nanoGPT-interface.png`,
    `${base}images/work-items/chat-bot.png`,
    `${base}images/work-items/weather-cli-gif.gif`,
    `${base}images/work-items/Dsa-Study-Hub-Homepage.png`,
    `${base}images/work-items/CRYPTVAULT.png`,
    `${base}images/work-items/voting-system.gif`,
    `${base}images/work-items/costoflivingbenagluru.png`,
    `${base}images/work-items/SMS-Pro.png`,
    `${base}images/work-items/Music-Player-Photo.png`,
    `${base}images/work-items/slot-machine.png`,
  ];

  // Preload cycling images
  projectImages.forEach((src) => {
    const img = new Image();
    img.src = src;
  });

  setInterval(() => {
    currentImageIndex = (currentImageIndex + 1) % projectImages.length;
    heroImg.src = projectImages[currentImageIndex];
  }, 250);

  let scrollTriggerInstance = null;

  const initAnimations = () => {
    if (scrollTriggerInstance) {
      scrollTriggerInstance.kill();
    }

    scrollTriggerInstance = ScrollTrigger.create({
      trigger: ".hero-img-holder",
      start: "top bottom",
      end: "top top",
      onUpdate: (self) => {
        const progress = self.progress;
        gsap.set(".hero-img", {
          y: `${-110 + 110 * progress}%`,
          scale: 0.25 + 0.75 * progress,
          rotation: -15 + 15 * progress,
        });
      },
    });
  };

  initAnimations();

  window.addEventListener("resize", initAnimations);
});
