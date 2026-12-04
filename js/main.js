// ============================================================
// ZeroKun265 — site behaviour
//   - dark / light theme (persisted)
//   - mobile nav toggle
//   - scroll reveal
//   - active section in nav
// ============================================================

(function () {
    "use strict";

    /* ---------- THEME ---------- */
    const body = document.body;
    const themeBtn = document.getElementById("theme-toggle");

    function applyTheme(mode) {
        body.classList.remove("dark-mode", "light-mode");
        body.classList.add(mode + "-mode");
        try { localStorage.setItem("zk265-theme", mode); } catch (e) {}
    }

    function getTheme() {
        try { return localStorage.getItem("zk265-theme"); } catch (e) { return null; }
    }

    // default to dark unless the user previously chose otherwise
    const stored = getTheme();
    applyTheme(stored === "light" ? "light" : "dark");

    themeBtn.addEventListener("click", function () {
        applyTheme(body.classList.contains("light-mode") ? "dark" : "light");
    });

    /* ---------- MOBILE NAV ---------- */
    const navToggle = document.getElementById("nav-toggle");
    const navLinks = document.getElementById("navLinks");

    navToggle.addEventListener("click", function () {
        const open = navToggle.getAttribute("aria-expanded") === "true";
        navToggle.setAttribute("aria-expanded", String(!open));
        navLinks.classList.toggle("open", !open);
    });

    // close the menu after following a link
    navLinks.querySelectorAll(".nav-link").forEach(function (link) {
        link.addEventListener("click", function () {
            navLinks.classList.remove("open");
            navToggle.setAttribute("aria-expanded", "false");
        });
    });

    /* ---------- SCROLL REVEAL ---------- */
    const reveals = document.querySelectorAll(".reveal");
    if ("IntersectionObserver" in window) {
        const io = new IntersectionObserver(function (entries) {
            entries.forEach(function (entry) {
                if (entry.isIntersecting) {
                    entry.target.classList.add("visible");
                    io.unobserve(entry.target);
                }
            });
        }, { threshold: 0.12 });
        reveals.forEach(function (el) { io.observe(el); });
    } else {
        reveals.forEach(function (el) { el.classList.add("visible"); });
    }

    // background glow fades in once the page has loaded
    window.addEventListener("load", function () {
        document.querySelectorAll(".bg-glow").forEach(function (g) { g.classList.add("visible"); });
    });

    /* ---------- ACTIVE NAV HIGHLIGHT ---------- */
    const sections = document.querySelectorAll("section[id]");
    const navItems = document.querySelectorAll("#navLinks .nav-link");
    if (sections.length && navItems.length) {
        const spy = new IntersectionObserver(function (entries) {
            entries.forEach(function (entry) {
                if (entry.isIntersecting) {
                    const id = entry.target.getAttribute("id");
                    navItems.forEach(function (n) {
                        n.classList.toggle("active", n.getAttribute("href") === "#" + id);
                    });
                }
            });
        }, { rootMargin: "-40% 0px -60% 0px" });
        sections.forEach(function (s) { spy.observe(s); });
    }

    /* ---------- FOOTER YEAR ---------- */
    const yearEl = document.getElementById("year");
    if (yearEl) yearEl.textContent = new Date().getFullYear();
})();
