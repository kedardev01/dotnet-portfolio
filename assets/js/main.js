/* Kedar Pathare, portfolio
   Small, dependency-free enhancements. The page works without any of this. */
(() => {
  "use strict";

  const root = document.documentElement;
  const $ = (selector, scope = document) => scope.querySelector(selector);
  const $$ = (selector, scope = document) => Array.from(scope.querySelectorAll(selector));

  /* ---------- Theme ---------- */
  const themeBtn = $("#themeToggle");
  const themeMetas = $$('meta[name="theme-color"]');
  const THEME_COLOUR = { light: "#ffffff", dark: "#0e0b1b" };

  const readSavedTheme = () => {
    try { return localStorage.getItem("theme"); } catch (e) { return null; }
  };

  function applyTheme(theme) {
    root.setAttribute("data-theme", theme);
    if (themeBtn) {
      themeBtn.setAttribute(
        "aria-label",
        theme === "dark" ? "Switch to light theme" : "Switch to dark theme"
      );
    }
    // Keep the browser UI colour in step with the chosen theme
    themeMetas.forEach((meta) => {
      meta.removeAttribute("media");
      meta.setAttribute("content", THEME_COLOUR[theme]);
    });
  }

  applyTheme(root.getAttribute("data-theme") === "dark" ? "dark" : "light");

  if (themeBtn) {
    themeBtn.addEventListener("click", () => {
      const next = root.getAttribute("data-theme") === "dark" ? "light" : "dark";
      applyTheme(next);
      try { localStorage.setItem("theme", next); } catch (e) { /* storage unavailable */ }
    });
  }

  // Follow the system setting until the visitor makes their own choice
  if (window.matchMedia) {
    const mq = matchMedia("(prefers-color-scheme: dark)");
    const onChange = (event) => {
      if (!readSavedTheme()) applyTheme(event.matches ? "dark" : "light");
    };
    if (mq.addEventListener) mq.addEventListener("change", onChange);
  }

  /* ---------- Mobile menu ---------- */
  const menuBtn = $("#menuToggle");
  const nav = $("#siteNav");

  function setMenu(open, returnFocus) {
    if (!menuBtn || !nav) return;
    nav.classList.toggle("is-open", open);
    menuBtn.setAttribute("aria-expanded", String(open));
    menuBtn.setAttribute("aria-label", open ? "Close menu" : "Open menu");
    document.body.classList.toggle("menu-open", open);
    if (!open && returnFocus) menuBtn.focus();
  }

  if (menuBtn && nav) {
    menuBtn.addEventListener("click", () => {
      setMenu(menuBtn.getAttribute("aria-expanded") !== "true");
    });
    nav.addEventListener("click", (event) => {
      if (event.target.closest("a")) setMenu(false);
    });
    document.addEventListener("keydown", (event) => {
      if (event.key === "Escape" && menuBtn.getAttribute("aria-expanded") === "true") {
        setMenu(false, true);
      }
    });
    document.addEventListener("click", (event) => {
      if (
        menuBtn.getAttribute("aria-expanded") === "true" &&
        !nav.contains(event.target) &&
        !menuBtn.contains(event.target)
      ) {
        setMenu(false);
      }
    });
    const wide = window.matchMedia("(min-width: 56.01rem)");
    const onWide = (event) => { if (event.matches) setMenu(false); };
    if (wide.addEventListener) wide.addEventListener("change", onWide);
    else if (wide.addListener) wide.addListener(onWide); // older Safari
  }

  /* ---------- Highlight the section being read ---------- */
  const navLinks = $$(".nav__list a[href^='#']").filter((a) => !a.classList.contains("nav__cta"));
  const sections = navLinks
    .map((a) => $(a.getAttribute("href")))
    .filter(Boolean);

  if ("IntersectionObserver" in window && sections.length) {
    const setCurrent = (id) => {
      navLinks.forEach((a) => {
        if (a.getAttribute("href") === "#" + id) a.setAttribute("aria-current", "true");
        else a.removeAttribute("aria-current");
      });
    };
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setCurrent(entry.target.id);
        });
      },
      { rootMargin: "-40% 0px -55% 0px", threshold: 0 }
    );
    sections.forEach((section) => observer.observe(section));

    // Clear the highlight when back at the very top (hero)
    window.addEventListener(
      "scroll",
      () => {
        if (window.scrollY < 120) navLinks.forEach((a) => a.removeAttribute("aria-current"));
      },
      { passive: true }
    );
  }

  /* ---------- Copy email address ---------- */
  const copyBtn = $("#copyEmail");
  const copyStatus = $("#copyStatus");

  async function copyText(text) {
    if (navigator.clipboard && window.isSecureContext) {
      await navigator.clipboard.writeText(text);
      return;
    }
    // Fallback for older browsers and file:// previews
    const field = document.createElement("textarea");
    field.value = text;
    field.setAttribute("readonly", "");
    field.style.position = "fixed";
    field.style.opacity = "0";
    document.body.appendChild(field);
    field.select();
    const ok = document.execCommand("copy");
    document.body.removeChild(field);
    if (!ok) throw new Error("Copy failed");
  }

  if (copyBtn) {
    const label = $(".copy-btn__text", copyBtn);
    let timer;
    copyBtn.addEventListener("click", async () => {
      try {
        await copyText(copyBtn.dataset.copy);
        copyBtn.classList.add("is-copied");
        if (label) label.textContent = "Copied";
        if (copyStatus) copyStatus.textContent = "Email address copied to the clipboard.";
      } catch (e) {
        if (copyStatus) copyStatus.textContent = "Could not copy. Please select the address and copy it manually.";
      }
      clearTimeout(timer);
      timer = setTimeout(() => {
        copyBtn.classList.remove("is-copied");
        if (label) label.textContent = "Copy";
        if (copyStatus) copyStatus.textContent = "";
      }, 2400);
    });
  }

  /* ---------- Footer year ---------- */
  const year = $("#currentYear");
  if (year) year.textContent = String(new Date().getFullYear());
})();
