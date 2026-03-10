/**
 * MIXED BOWL — Interactions & Animations
 * Scroll reveal, parallax, timeline progress, tilt cards, cursor glow
 */

document.addEventListener("DOMContentLoaded", () => {
  // ===================================
  // Scroll Reveal (IntersectionObserver)
  // ===================================
  const revealEls = document.querySelectorAll("[data-reveal]");

  const revealObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          revealObserver.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12, rootMargin: "0px 0px -40px 0px" },
  );

  revealEls.forEach((el) => revealObserver.observe(el));

  // ===================================
  // Hero Parallax & Fade on Scroll
  // ===================================
  const heroInner = document.querySelector(".hero__inner");
  const heroScroll = document.querySelector(".hero__scroll");
  const pipelineBg = document.querySelector(".pipeline-bg");
  let ticking = false;

  function handleScroll() {
    if (ticking) return;
    ticking = true;

    requestAnimationFrame(() => {
      const y = window.scrollY;
      const vh = window.innerHeight;

      // Hero fade-out and parallax
      if (heroInner) {
        const fade = Math.max(0, 1 - y / (vh * 0.85));
        heroInner.style.opacity = fade;
        heroInner.style.transform = `translateY(${y * 0.12}px)`;
      }

      // Scroll indicator fades in 2 stages
      if (heroScroll) {
        const label = heroScroll.querySelector(".hero__scroll-label");
        if (label) {
          label.style.opacity = Math.max(0, 1 - y / (vh * 0.1)); // Label fades quickly
        }
        heroScroll.style.opacity = Math.max(0, 1 - y / (vh * 0.45)); // Line fades slower
      }

      // Subtle bg parallax
      if (pipelineBg) {
        pipelineBg.style.transform = `translateY(${y * 0.05}px)`;
      }

      // ===================================
      // Timeline Progress Bar
      // ===================================
      const timeline = document.querySelector(".timeline");
      const progress = document.querySelector(".timeline__progress");
      if (timeline && progress) {
        const rect = timeline.getBoundingClientRect();
        const timelineTop = rect.top + y;
        const timelineHeight = rect.height;
        const scrollInTimeline = y + vh * 0.6 - timelineTop;
        const pct = Math.max(
          0,
          Math.min(100, (scrollInTimeline / timelineHeight) * 100),
        );
        progress.style.height = pct + "%";
      }

      ticking = false;
    });
  }

  window.addEventListener("scroll", handleScroll, { passive: true });
  handleScroll(); // initial call

  // ===================================
  // Card Tilt Effect (Desktop only)
  // ===================================
  if (window.matchMedia("(min-width: 769px) and (hover: hover)").matches) {
    const tiltCards = document.querySelectorAll("[data-tilt]");

    tiltCards.forEach((card) => {
      card.addEventListener("mousemove", (e) => {
        const rect = card.getBoundingClientRect();
        const x = (e.clientX - rect.left) / rect.width - 0.5;
        const y = (e.clientY - rect.top) / rect.height - 0.5;
        card.style.transform = `
          perspective(600px)
          rotateY(${x * 6}deg)
          rotateX(${-y * 6}deg)
          translateY(-3px)
        `;
      });

      card.addEventListener("mouseleave", () => {
        card.style.transform = "";
      });
    });
  }

  // ===================================
  // Cursor Glow (Desktop only)
  // ===================================
  if (window.matchMedia("(min-width: 769px) and (hover: hover)").matches) {
    const glow = document.createElement("div");
    glow.setAttribute("aria-hidden", "true");
    Object.assign(glow.style, {
      position: "fixed",
      width: "280px",
      height: "280px",
      borderRadius: "50%",
      background:
        "radial-gradient(circle, rgba(245,158,11,0.035) 0%, transparent 70%)",
      pointerEvents: "none",
      zIndex: "1",
      transform: "translate(-50%, -50%)",
      opacity: "0",
      transition: "opacity 0.4s ease-out",
    });
    document.body.appendChild(glow);

    let glowTimeout;
    document.addEventListener("mousemove", (e) => {
      glow.style.left = e.clientX + "px";
      glow.style.top = e.clientY + "px";
      glow.style.opacity = "1";

      clearTimeout(glowTimeout);
      glowTimeout = setTimeout(() => {
        glow.style.opacity = "0";
      }, 2500);
    });
  }

  // ===================================
  // CTA Button Ripple
  // ===================================
  const ctaBtn = document.querySelector(".cta__button");
  if (ctaBtn) {
    ctaBtn.addEventListener("click", function (e) {
      e.preventDefault();
      const ripple = document.createElement("span");
      const rect = this.getBoundingClientRect();
      Object.assign(ripple.style, {
        position: "absolute",
        borderRadius: "50%",
        background: "rgba(255,255,255,0.25)",
        width: "8px",
        height: "8px",
        left: e.clientX - rect.left + "px",
        top: e.clientY - rect.top + "px",
        transform: "scale(0)",
        animation: "ripple 0.55s ease-out forwards",
        pointerEvents: "none",
      });
      this.appendChild(ripple);
      setTimeout(() => ripple.remove(), 600);
    });
  }

  // Inject animation keyframes
  const style = document.createElement("style");
  style.textContent = `
    @keyframes ripple { to { transform: scale(45); opacity: 0; } }
  `;
  document.head.appendChild(style);
});
