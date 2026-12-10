/* Mycelia Lab — interactions */
(() => {
  "use strict";

  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* ---------- scroll reveal ---------- */
  const revealEls = document.querySelectorAll("[data-reveal]");
  if ("IntersectionObserver" in window) {
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          entry.target.classList.add("in");
          io.unobserve(entry.target);
        });
      },
      { threshold: 0.08, rootMargin: "0px 0px -6% 0px" }
    );
    revealEls.forEach((el) => io.observe(el));
  } else {
    revealEls.forEach((el) => el.classList.add("in"));
  }

  /* ---------- active nav on scroll ---------- */
  const navLinks = document.querySelectorAll("[data-nav]");
  const sections = [...document.querySelectorAll("main section[id]")];
  if (navLinks.length && "IntersectionObserver" in window) {
    const sectionObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          navLinks.forEach((link) =>
            link.classList.toggle("active", link.dataset.nav === entry.target.id)
          );
        });
      },
      { rootMargin: "-42% 0px -52% 0px", threshold: 0 }
    );
    sections.forEach((section) => sectionObserver.observe(section));
  }

  /* ---------- cursor glow in the hero ---------- */
  const hero = document.querySelector(".hero");
  if (hero && !reduceMotion) {
    let glowRaf = 0;
    hero.addEventListener("pointermove", (event) => {
      if (glowRaf) return;
      glowRaf = requestAnimationFrame(() => {
        const rect = hero.getBoundingClientRect();
        hero.style.setProperty("--mx", `${((event.clientX - rect.left) / rect.width) * 100}%`);
        hero.style.setProperty("--my", `${((event.clientY - rect.top) / rect.height) * 100}%`);
        glowRaf = 0;
      });
    });
  }

  /* ---------- floating spores ---------- */
  const canvas = document.getElementById("spores");
  if (canvas && !reduceMotion) {
    const ctx = canvas.getContext("2d");
    let width = 0;
    let height = 0;
    let particles = [];
    let raf = 0;
    let inView = true;

    const seed = () => {
      const count = Math.max(14, Math.min(46, Math.round(width / 26)));
      particles = Array.from({ length: count }, () => ({
        x: Math.random() * width,
        y: Math.random() * height,
        r: Math.random() * 1.5 + 0.5,
        vy: Math.random() * 0.24 + 0.06,
        vx: (Math.random() - 0.5) * 0.12,
        alpha: Math.random() * 0.45 + 0.15,
        phase: Math.random() * Math.PI * 2,
      }));
    };

    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = rect.width;
      height = rect.height;
      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      seed();
    };

    const frame = () => {
      if (!inView || document.hidden) {
        raf = 0;
        return;
      }
      ctx.clearRect(0, 0, width, height);
      for (const p of particles) {
        p.phase += 0.006;
        p.x += p.vx + Math.sin(p.phase) * 0.12;
        p.y -= p.vy;
        if (p.y < -8) {
          p.y = height + 8;
          p.x = Math.random() * width;
        }
        if (p.x < -8) p.x = width + 8;
        if (p.x > width + 8) p.x = -8;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(201,242,90,${p.alpha})`;
        ctx.fill();
      }
      raf = requestAnimationFrame(frame);
    };

    const play = () => {
      if (!raf) raf = requestAnimationFrame(frame);
    };

    resize();
    new ResizeObserver(resize).observe(canvas);
    play();

    if ("IntersectionObserver" in window) {
      new IntersectionObserver(([entry]) => {
        inView = entry.isIntersecting;
        if (inView) play();
      }).observe(canvas);
    }
    document.addEventListener("visibilitychange", () => {
      if (!document.hidden) play();
    });
  }

  /* ---------- mobile menu ---------- */
  const topbar = document.querySelector(".topbar");
  const menuToggle = topbar ? topbar.querySelector(".menu-toggle") : null;
  if (topbar && menuToggle) {
    const icon = menuToggle.querySelector("use");
    const closeMenu = () => {
      topbar.classList.remove("open");
      menuToggle.setAttribute("aria-expanded", "false");
      menuToggle.setAttribute("aria-label", window.t("Open menu"));
      icon.setAttribute("href", "#i-menu");
    };
    menuToggle.addEventListener("click", () => {
      const open = topbar.classList.toggle("open");
      menuToggle.setAttribute("aria-expanded", String(open));
      menuToggle.setAttribute("aria-label", open ? window.t("Close menu") : window.t("Open menu"));
      icon.setAttribute("href", open ? "#i-close" : "#i-menu");
    });
    topbar.querySelectorAll(".mobile-menu a").forEach((link) => {
      link.addEventListener("click", closeMenu);
    });
    document.addEventListener("keydown", (event) => {
      if (event.key === "Escape") closeMenu();
    });
  }

  /* ---------- cart storage ---------- */
  const CART_KEY = "mycelia_lab_cart";
  const cartCounts = document.querySelectorAll("#cartCount, [data-cart]");

  // Load cart from localStorage
  function loadCart() {
    const data = localStorage.getItem(CART_KEY);
    return data ? JSON.parse(data) : {};
  }

  // Save cart to localStorage
  function saveCart(cart) {
    localStorage.setItem(CART_KEY, JSON.stringify(cart));
  }

  // Initialize cart
  const cart = loadCart();

  // Update cart count display
  function updateCartCount() {
    const total = Object.values(cart).reduce((sum, qty) => sum + qty, 0);
    cartCounts.forEach((el) => {
      el.textContent = String(total);
    });
  }

  // Add item to cart
  document.querySelectorAll(".add").forEach((button) => {
    button.addEventListener("click", () => {
      const name = button.dataset.name || "Grow Kit";
      cart[name] = (cart[name] || 0) + 1;
      saveCart(cart);
      updateCartCount();
      button.classList.add("added");
      window.setTimeout(() => button.classList.remove("added"), 900);
    });
  });

  // Initialize on load
  updateCartCount();

  /* ---------- newsletter form (demo only) ---------- */
  const form = document.querySelector(".subscribe");
  if (form) {
    const input = form.querySelector("input");
    const message = document.querySelector(".form-msg");
    form.addEventListener("submit", (event) => {
      event.preventDefault();
      const value = input.value.trim();
      const valid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);
      if (!valid) {
        message.textContent = window.t("Please enter a valid email address.");
        message.classList.add("error");
        input.setAttribute("aria-invalid", "true");
        input.focus();
        return;
      }
      // shortcut: no backend wired up yet, swap for a real endpoint when ready
      message.classList.remove("error");
      input.removeAttribute("aria-invalid");
      message.textContent = window.t("You are on the list — welcome to the lab.");
      form.reset();
    });
    input.addEventListener("input", () => {
      input.removeAttribute("aria-invalid");
      message.textContent = "";
      message.classList.remove("error");
    });
  }

  /* ---------- footer year ---------- */
  const year = document.getElementById("year");
  if (year) year.textContent = String(new Date().getFullYear());
})();
