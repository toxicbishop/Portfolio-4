// easter-egg.js — DevTools console surprise for curious developers
(() => {
  "use strict";

  const BASE_STYLE =
    "font-weight: bold; background-color: #141414; padding: 10px 14px; border-radius: 8px; border: 2px solid #ed6a5a;";

  const WELCOME_STYLE = `color: #f4f1bb; font-size: 15px; ${BASE_STYLE}`;
  const HIGHLIGHT_STYLE = `color: #9bc1bc; font-size: 15px; ${BASE_STYLE}`;
  const MAGIC_STYLE = `color: #ed6a5a; font-size: 16px; ${BASE_STYLE}`;
  const HINT_STYLE = `color: #edf1e8; font-size: 14px; ${BASE_STYLE}`;

  const NAMES = ["pranav", "Pranav", "PRANAV"];
  const WIDTH_THRESHOLD = 180;
  const HEIGHT_THRESHOLD = 220;

  let shown = false;
  let hintScheduled = false;
  let pollTimer = null;

  const isOnWork = () =>
    window.location.pathname.toLowerCase().endsWith("work.html");

  const registerNameGetters = () => {
    NAMES.forEach((name) => {
      if (Object.prototype.hasOwnProperty.call(window, name)) return;
      Object.defineProperty(window, name, {
        configurable: true,
        get() {
          console.log(
            "%c✨ Abra Kadabra! ✨\n\n" +
              "You just summoned Pranav Arun!\n" +
              "With great DevTools access comes great responsibility.",
            MAGIC_STYLE
          );

          if (!hintScheduled) {
            hintScheduled = true;
            setTimeout(() => {
              const tip = isOnWork()
                ? "Checking out the archive? Try the category filters or hit me up on contact.html!"
                : "Peek at work.html for all 20 projects, or say hi at contact.html.";
              console.log("%cPsst!\n" + tip, HINT_STYLE);
            }, 4000);
          }

          return "";
        },
      });
    });
  };

  const cleanup = () => {
    if (pollTimer !== null) {
      clearInterval(pollTimer);
      pollTimer = null;
    }
    window.removeEventListener("keydown", onKeyDown);
    window.removeEventListener("resize", checkViewportSize);
  };

  const showEasterEgg = () => {
    if (shown) return;
    shown = true;
    cleanup();

    if (typeof console === "undefined") return;
    console.log(
      "%cWhoa, look at you!\n" +
        "Snooping around the console?\n" +
        "Type %cpranav%c and hit Enter for a surprise.",
      WELCOME_STYLE,
      HIGHLIGHT_STYLE,
      WELCOME_STYLE
    );
  };

  const checkViewportSize = () => {
    if (shown) return;
    const widthDiff = window.outerWidth - window.innerWidth;
    const heightDiff = window.outerHeight - window.innerHeight;
    if (widthDiff > WIDTH_THRESHOLD || heightDiff > HEIGHT_THRESHOLD) {
      showEasterEgg();
    }
  };

  const onKeyDown = (e) => {
    if (shown) return;
    const key = e.key ? e.key.toLowerCase() : "";
    const isDevToolsShortcut =
      e.key === "F12" ||
      ((e.ctrlKey || e.metaKey) &&
        e.shiftKey &&
        (key === "i" || key === "j" || key === "c")) ||
      (e.metaKey && e.altKey && (key === "i" || key === "j" || key === "c"));

    if (isDevToolsShortcut) {
      setTimeout(showEasterEgg, 150);
    }
  };

  const probe = document.createElement("div");
  Object.defineProperty(probe, "id", {
    get() {
      setTimeout(showEasterEgg, 0);
      return "devtools-probe";
    },
  });

  const runProbe = () => {
    if (shown) return;
    checkViewportSize();
    if (!shown && typeof console !== "undefined" && console.debug) {
      console.debug(probe);
    }
  };

  registerNameGetters();
  window.addEventListener("keydown", onKeyDown);
  window.addEventListener("resize", checkViewportSize);
  runProbe();
  pollTimer = setInterval(runProbe, 1500);
})();
