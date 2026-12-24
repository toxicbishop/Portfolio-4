// footer.js

document.addEventListener("DOMContentLoaded", () => {
  const footer = document.querySelector("footer");
  const explosionContainer = document.querySelector(".explosion-container");
  if (!footer || !explosionContainer) return;

  let hasExploded = false;

  const config = {
    gravity: 0.25,
    friction: 0.99,
    imageSize: 150,
    horizontalForce: 20,
    verticalForce: 15,
    rotationSpeed: 10,
  };

  const base = import.meta.env.BASE_URL;
  const imagePaths = [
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

  imagePaths.forEach((path) => {
    const img = new Image();
    img.src = path;
  });

  const createParticles = () => {
    explosionContainer.innerHTML = "";
    imagePaths.forEach((path) => {
      const particle = document.createElement("img");
      particle.src = path;
      particle.alt = "";
      particle.classList.add("explosion-particle-img");
      particle.style.width = `${config.imageSize}px`;
      explosionContainer.appendChild(particle);
    });
  };

  class Particle {
    constructor(element) {
      this.element = element;
      this.x = 0;
      this.y = 0;
      this.vx = (Math.random() - 0.5) * config.horizontalForce;
      this.vy = -config.verticalForce - Math.random() * 10;
      this.rotation = 0;
      this.rotationSpeed = (Math.random() - 0.5) * config.rotationSpeed;
    }

    update() {
      this.vy += config.gravity;
      this.vx *= config.friction;
      this.vy *= config.friction;
      this.rotationSpeed *= config.friction;
      this.x += this.vx;
      this.y += this.vy;
      this.rotation += this.rotationSpeed;
      this.element.style.transform = `translate(${this.x}px, ${this.y}px) rotate(${this.rotation}deg)`;
    }
  }

  const explode = () => {
    if (hasExploded) return;
    hasExploded = true;

    createParticles();
    const particleElements = document.querySelectorAll(".explosion-particle-img");
    const particles = Array.from(particleElements).map(
      (element) => new Particle(element)
    );

    let animationId;
    const animate = () => {
      particles.forEach((particle) => particle.update());
      animationId = requestAnimationFrame(animate);
      if (
        particles.every(
          (particle) => particle.y > explosionContainer.offsetHeight / 2
        )
      ) {
        cancelAnimationFrame(animationId);
      }
    };
    animate();
  };

  const checkFooterPosition = () => {
    const footerRect = footer.getBoundingClientRect();
    const viewportHeight = window.innerHeight;
    if (footerRect.top > viewportHeight + 100) {
      hasExploded = false;
    }
    if (!hasExploded && footerRect.top <= viewportHeight + 250) {
      explode();
    }
  };

  let checkTimeout;
  window.addEventListener("scroll", () => {
    clearTimeout(checkTimeout);
    checkTimeout = setTimeout(checkFooterPosition, 10);
  });

  window.addEventListener("resize", () => {
    hasExploded = false;
  });

  createParticles();
  setTimeout(checkFooterPosition, 500);
});
