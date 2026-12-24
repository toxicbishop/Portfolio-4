// contact.js

// Optional: set a Formspree / FormSubmit endpoint URL (e.g. "https://formspree.io/f/your-id")
// or set data-endpoint on #contactForm to send directly without opening an email client.
const DEFAULT_FORM_ENDPOINT = "";
const RECIPIENT_EMAIL = "pranavarun19@gmail.com";

document.addEventListener("DOMContentLoaded", () => {
  const isContactPage = document.querySelector(".page.contact-page");
  if (!isContactPage) return;

  const container = document.querySelector(".trail-container");
  let isDesktop = window.innerWidth > 1000;
  let animationId = null;
  let mouseMoveListener = null;

  const config = {
    imageLifespan: 800,
    removalDelay: 60,
    mouseThreshold: 80,
    inDuration: 600,
    outDuration: 800,
    inEasing: "cubic-bezier(.07,.5,.5,1)",
    outEasing: "cubic-bezier(.87, 0, .13, 1)",
  };

  const base = import.meta.env.BASE_URL;
  const images = [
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
  const trail = [];

  let mouseX = 0;
  let mouseY = 0;
  let lastMouseX = 0;
  let lastMouseY = 0;
  let lastRemovalTime = 0;

  const createFloatingElements = () => {
    const floatingContainer = document.querySelector(".floating-elements");
    if (!floatingContainer) return;
    for (let i = 0; i < 12; i++) {
      const element = document.createElement("div");
      element.className = "floating-element";
      element.style.left = Math.random() * 100 + "%";
      element.style.animationDelay = Math.random() * 8 + "s";
      element.style.animationDuration = 8 + Math.random() * 4 + "s";
      floatingContainer.appendChild(element);
    }
  };

  const isInContainer = (x, y) => {
    if (!container) return false;
    const rect = container.getBoundingClientRect();
    return x >= rect.left && x <= rect.right && y >= rect.top && y <= rect.bottom;
  };

  const hasMovedEnough = () => {
    const distance = Math.hypot(mouseX - lastMouseX, mouseY - lastMouseY);
    return distance > config.mouseThreshold;
  };

  const createImage = () => {
    if (!container) return;
    const img = document.createElement("img");
    img.classList.add("trail-img");
    const randomIndex = Math.floor(Math.random() * images.length);
    const rotation = (Math.random() - 0.5) * 40;
    img.src = images[randomIndex];
    img.alt = "";
    const rect = container.getBoundingClientRect();
    img.style.left = `${mouseX - rect.left}px`;
    img.style.top = `${mouseY - rect.top}px`;
    img.style.transform = `translate(-50%, -50%) rotate(${rotation}deg) scale(0)`;
    img.style.transition = `transform ${config.inDuration}ms ${config.inEasing}`;
    container.appendChild(img);
    setTimeout(() => {
      img.style.transform = `translate(-50%, -50%) rotate(${rotation}deg) scale(1)`;
    }, 10);
    trail.push({
      element: img,
      rotation,
      removeTime: Date.now() + config.imageLifespan,
    });
  };

  const removeOldImages = () => {
    const now = Date.now();
    if (now - lastRemovalTime < config.removalDelay || trail.length === 0) return;
    const oldestImage = trail[0];
    if (now >= oldestImage.removeTime) {
      const imgToRemove = trail.shift();
      imgToRemove.element.style.transition = `transform ${config.outDuration}ms ${config.outEasing}`;
      imgToRemove.element.style.transform = `translate(-50%, -50%) rotate(${imgToRemove.rotation}deg) scale(0)`;
      lastRemovalTime = now;
      setTimeout(() => {
        if (imgToRemove.element.parentNode) {
          imgToRemove.element.parentNode.removeChild(imgToRemove.element);
        }
      }, config.outDuration);
    }
  };

  const startAnimation = () => {
    if (!isDesktop || !container) return;
    mouseMoveListener = (e) => {
      mouseX = e.clientX;
      mouseY = e.clientY;
      if (isInContainer(mouseX, mouseY) && hasMovedEnough()) {
        lastMouseX = mouseX;
        lastMouseY = mouseY;
        createImage();
      }
    };
    document.addEventListener("mousemove", mouseMoveListener);
    const animate = () => {
      removeOldImages();
      animationId = requestAnimationFrame(animate);
    };
    animate();
  };

  const stopAnimation = () => {
    if (mouseMoveListener) {
      document.removeEventListener("mousemove", mouseMoveListener);
      mouseMoveListener = null;
    }
    if (animationId) {
      cancelAnimationFrame(animationId);
      animationId = null;
    }
    trail.forEach((item) => {
      if (item.element.parentNode) {
        item.element.parentNode.removeChild(item.element);
      }
    });
    trail.length = 0;
  };

  const handleResize = () => {
    const wasDesktop = isDesktop;
    isDesktop = window.innerWidth > 1000;
    if (isDesktop && !wasDesktop) {
      startAnimation();
    } else if (!isDesktop && wasDesktop) {
      stopAnimation();
    }
  };

  const showStatus = (el, text, isError = false) => {
    if (!el) return;
    el.textContent = "";
    const p = document.createElement("p");
    p.textContent = text;
    el.appendChild(p);
    el.classList.toggle("is-error", isError);
    el.classList.add("show");
  };

  const handleFormSubmit = async (e) => {
    e.preventDefault();
    const form = e.target;
    const submitBtn = form.querySelector(".submit-btn");
    const statusBox = document.getElementById("successMessage");
    const endpoint = form.dataset.endpoint?.trim() || DEFAULT_FORM_ENDPOINT;

    const firstName = form.firstName.value.trim();
    const lastName = form.lastName.value.trim();
    const email = form.email.value.trim();
    const phone = form.phone.value.trim();
    const projectType = form.projectType.value.trim();
    const message = form.message.value.trim();

    if (!firstName || !lastName || !email || !projectType || !message) {
      showStatus(statusBox, "Please fill out all required fields.", true);
      return;
    }

    submitBtn.textContent = "Sending...";
    submitBtn.disabled = true;

    // Mode 1: Direct endpoint submission (e.g. Formspree / FormSubmit)
    if (endpoint) {
      try {
        const res = await fetch(endpoint, {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Accept: "application/json",
          },
          body: JSON.stringify({
            name: `${firstName} ${lastName}`,
            email,
            phone,
            projectType,
            message,
          }),
        });
        if (!res.ok) throw new Error(`HTTP ${res.status}`);
        form.reset();
        showStatus(
          statusBox,
          "Thanks! Your message was sent successfully. I'll get back to you soon."
        );
      } catch {
        showStatus(
          statusBox,
          `Couldn't send right now. Please email me directly at ${RECIPIENT_EMAIL}.`,
          true
        );
      } finally {
        submitBtn.textContent = "Send Message";
        submitBtn.disabled = false;
      }
      return;
    }

    // Mode 2: Zero-backend mailto composer so submissions genuinely reach inbox
    const subject = encodeURIComponent(
      `Portfolio Inquiry [${projectType}] — ${firstName} ${lastName}`
    );
    const bodyLines = [
      `Name: ${firstName} ${lastName}`,
      `Email: ${email}`,
      phone ? `Phone: ${phone}` : null,
      `Project Type: ${projectType}`,
      "",
      message,
    ].filter((line) => line !== null);
    const mailtoHref = `mailto:${RECIPIENT_EMAIL}?subject=${subject}&body=${encodeURIComponent(
      bodyLines.join("\n")
    )}`;

    window.location.href = mailtoHref;

    if (statusBox) {
      statusBox.classList.remove("is-error");
      statusBox.innerHTML = "";
      const p = document.createElement("p");
      p.textContent =
        "Your email client should open with this draft ready to send. ";
      const link = document.createElement("a");
      link.href = mailtoHref;
      link.textContent = "Click here if it didn't open";
      link.style.textDecoration = "underline";
      link.style.fontWeight = "700";
      p.appendChild(link);
      statusBox.appendChild(p);
      statusBox.classList.add("show");
    }

    submitBtn.textContent = "Send Message";
    submitBtn.disabled = false;
  };

  // One-click copy email helper
  const copyBtn = document.getElementById("copyEmailBtn");
  if (copyBtn) {
    copyBtn.addEventListener("click", async () => {
      try {
        await navigator.clipboard.writeText(RECIPIENT_EMAIL);
        const orig = copyBtn.textContent;
        copyBtn.textContent = "Copied!";
        setTimeout(() => {
          copyBtn.textContent = orig;
        }, 1800);
      } catch {
        window.prompt("Copy email address:", RECIPIENT_EMAIL);
      }
    });
  }

  const enhanceFormInputs = () => {
    const inputs = document.querySelectorAll(
      ".form-group input, .form-group textarea, .form-group select"
    );
    inputs.forEach((input) => {
      input.addEventListener("focus", () => {
        input.parentElement.style.transform = "translateY(-2px)";
      });
      input.addEventListener("blur", () => {
        input.parentElement.style.transform = "";
      });
    });
  };

  window.addEventListener("resize", handleResize);
  createFloatingElements();
  enhanceFormInputs();

  const contactForm = document.getElementById("contactForm");
  if (contactForm) {
    contactForm.addEventListener("submit", handleFormSubmit);
  }
  if (isDesktop) {
    startAnimation();
  }
});
