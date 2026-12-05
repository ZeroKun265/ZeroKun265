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

    /* ---------- ANIMATIONS TOGGLE ---------- */
    const animBtn = document.getElementById("anim-toggle");
    function applyAnim(off) {
        body.classList.toggle("no-anim", off);
        try { localStorage.setItem("zk265-anim", off ? "off" : "on"); } catch (e) {}
        if (animBtn) animBtn.setAttribute("aria-pressed", String(off));
    }
    let animStored = null;
    try { animStored = localStorage.getItem("zk265-anim"); } catch (e) {}
    applyAnim(animStored === "off");
    if (animBtn) animBtn.addEventListener("click", function () {
        applyAnim(!body.classList.contains("no-anim"));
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

    /* ---------- PROJECTS ---------- */
    // `favorite: true` puts the project in the featured carousel.
    const ALL_PROJECTS = [
      {
        title: "BugCatcher",
        img: "assets/bug-catcher.png",
        blurb: "A 2D point-and-click game I made in a single day for ZenoJam 5 (May 2022).",
        tags: ["Godot Engine", "~12h"],
        links: [{ text: "Itch.io", href: "https://zerokun265.itch.io/bugcatcher" }],
        favorite: true,
      },
      {
        title: "Sun Core",
        img: "assets/sun-core.png",
        blurb: "A 2D platformer / rage game I made in 3 days for the Ludum Dare 48 jam (April 2021). Intended to be annoyingly hard.",
        tags: ["Pygame (Python)", "~50h"],
        links: [{ text: "Itch.io", href: "https://zerokun265.itch.io/sun-core" }],
        favorite: true,
      },
      {
        title: "Totem of Dying",
        img: "assets/totem-of-dying.png",
        blurb: "A Fabric Minecraft mod that adds a 'Totem of Dying' to the game (October 2022), inspired by a YouTube comment.",
        tags: ["Fabric · Java", "<1 day"],
        links: [
          { text: "GitHub", href: "https://github.com/ZeroKun265/Totem_Of_Dying" },
          { text: "CurseForge", href: "https://www.curseforge.com/minecraft/mc-mods/totem-of-dying" },
        ],
        favorite: true,
      },
      {
        title: "Copper Rings",
        img: "assets/copper-rings.png",
        blurb: "A Fabric Minecraft mod that adds copper rings for bonus effects on the player (October 2022). A cool concept I never fully explored.",
        tags: ["Fabric · Java", "Untapped concept"],
        links: [
          { text: "GitHub", href: "https://github.com/ZeroKun265/CopperRings" },
          { text: "CurseForge", href: "https://www.curseforge.com/minecraft/mc-mods/copper-rings" },
        ],
        favorite: true,
      },
      {
        title: "Ip Updater",
        img: "assets/ip-updater.png",
        blurb: "A poor man's attempt at recreating a DDNS system (June 2022). Useful background tooling for the self-hosting hobby.",
        tags: ["Python", "Might revisit"],
        links: [{ text: "GitHub", href: "https://github.com/ZeroKun265/ip-updater" }],
        favorite: true,
      },
      {
        title: "Custom Bash Echo Generator",
        img: "assets/custom-bash-echo-generator.png",
        blurb: "A very poor man's way of generating coloured terminal text on the fly (July 2021). Terminal aesthetics over function.",
        tags: ["Python", "Gag, but useful"],
        links: [{ text: "GitHub", href: "https://github.com/ZeroKun265/custom-bash-echo-generator" }],
        favorite: false,
      },
    ];

    function renderLinks(links) {
        return (links || []).map(function (l) {
            return '<a href="' + l.href + '" target="_blank" rel="noopener">' + l.text + ' ↗</a>';
        }).join('');
    }
    function renderTags(tags) {
        tags = tags || [];
        var out = [];
        if (tags[0]) {
            out.push('<li><span>Made with</span>' + tags[0] + '</li>');
        }
        for (var i = 1; i < tags.length; i++) {
            var t = tags[i];
            // A time-looking value (digits, ~, or day/hr/hour) is shown as a
            // "Time" row; anything else is a status, rendered as a grey pill.
            if (/(~|\d|day|hr|hour|wk|week)/i.test(t)) {
                out.push('<li><span>Time</span>' + t + '</li>');
            } else {
                out.push('<li class="tag-status">' + t + '</li>');
            }
        }
        return out.join('');
    }
    function projectCard(p) {
        return '<article class="project-card">' +
            '<div class="project-thumb"><img src="' + p.img + '" alt="' + p.title + '"></div>' +
            '<div class="project-body">' +
            '<h3>' + p.title + '</h3>' +
            '<p>' + p.blurb + '</p>' +
            '<ul>' + renderTags(p.tags) + '</ul>' +
            '<div class="project-links">' + renderLinks(p.links) + '</div>' +
            '</div></article>';
    }
    function featuredCard(p) {
        return '<article class="featured-slide">' +
            '<div class="featured-thumb"><img src="' + p.img + '" alt="' + p.title + '"></div>' +
            '<div class="featured-body">' +
            '<span class="featured-tag">Featured project</span>' +
            '<h3>' + p.title + '</h3>' +
            '<p>' + p.blurb + '</p>' +
            '<ul>' + renderTags(p.tags) + '</ul>' +
            '<div class="project-links">' + renderLinks(p.links) + '</div>' +
            '</div></article>';
    }

    /* Featured favorites carousel (only shows if there are >= 2 favourites) */
    /* Featured favorites carousel — a stacked deck: the current project sits
       centred and full-size, neighbours peek out on each side, smaller and
       faded. Slides glide between positions via a CSS transform transition. */
    (function initCarousel() {
        const track = document.getElementById("carouselTrack");
        const dotsWrap = document.getElementById("carDots");
        const carousel = document.getElementById("carousel");
        const details = document.getElementById("mobileDetails");
        if (!track || !carousel) return;

        const slides = ALL_PROJECTS.filter(function (p) { return p.favorite; });
        if (slides.length < 2) {
            carousel.style.display = "none";
            if (details) details.style.display = "none";
            return;
        }

        let current = 0, timer = null;

        // Reposition every slide relative to `current`.
        function layout() {
            const vp = carousel.parentElement;
            const stageW = vp.offsetWidth;
            const sw = Math.min(520, stageW * 0.72);          // active card width
            const overlap = sw * 0.28;                        // how much neighbours overlap
            document.documentElement.style.setProperty("--sw", sw + "px");

            // Iterate the actual slide elements in the track (not the data array).
            Array.prototype.forEach.call(track.children, function (el, idx) {
                const r = idx - current;
                const style = el.style;
                if (r === 0) {
                    style.transform = "translateX(0) scale(1)";
                    style.zIndex = String(slides.length + 1);
                    style.opacity = "1";
                    el.classList.remove("is-far");
                } else {
                    const side = r > 0 ? 1 : -1;
                    // shift past the half-width so it overlaps, then shrink it
                    style.transform = "translateX(" + (side * (sw * 0.5 + overlap)) + "px) scale(0.84)";
                    style.zIndex = String(Math.max(1, Math.min(slides.length, 6 - Math.abs(r))));
                    style.opacity = Math.abs(r) > 1 ? "0" : "0.55";
                    el.classList.toggle("is-far", Math.abs(r) > 1);
                }
            });
        }

        function goTo(i) {
            current = (i + slides.length) % slides.length;
            layout();
            Array.prototype.forEach.call(dotsWrap.children, function (d, idx) {
                d.classList.toggle("active", idx === current);
            });
            if (details) {
                const p = slides[current];
                details.innerHTML =
                    '<h3>' + p.title + '</h3>' +
                    '<p class="md-desc">' + p.blurb + '</p>' +
                    '<ul>' + renderTags(p.tags) + '</ul>' +
                    '<div class="project-links">' + renderLinks(p.links) + '</div>';
            }
        }

        function startAuto() { stopAuto(); timer = setInterval(function () { goTo(current + 1); }, 6000); }
        function stopAuto() { if (timer) { clearInterval(timer); timer = null; } }

        track.innerHTML = slides.map(featuredCard).join('');
        dotsWrap.innerHTML = slides.map(function (_, i) {
            return '<button class="carousel-dot" data-i="' + i + '" aria-label="Go to slide ' + (i + 1) + '"></button>';
        }).join('');
        Array.prototype.forEach.call(dotsWrap.children, function (d, idx) {
            d.addEventListener("click", function () { goTo(idx); startAuto(); });
        });

        document.getElementById("carPrev").addEventListener("click", function () { goTo(current - 1); startAuto(); });
        document.getElementById("carNext").addEventListener("click", function () { goTo(current + 1); startAuto(); });
        carousel.addEventListener("mouseenter", stopAuto);
        carousel.addEventListener("mouseleave", startAuto);
        document.addEventListener("keydown", function (e) {
            if (e.key === "ArrowLeft") { goTo(current - 1); startAuto(); }
            if (e.key === "ArrowRight") { goTo(current + 1); startAuto(); }
        });

        window.addEventListener("resize", function () { layout(); });
        layout();          // place slides immediately — fixes blank first load
        startAuto();
    })();

    /* "See all" button — reveals the full project grid below the carousel */
    (function initSeeAll() {
        const grid = document.getElementById("allProjectsGrid");
        const btn = document.getElementById("seeAllBtn");
        if (!grid || !btn) return;
        grid.innerHTML = ALL_PROJECTS.map(projectCard).join('');
        btn.addEventListener("click", function () {
            const expand = !grid.classList.contains("is-open");
            grid.classList.toggle("is-open", expand);
            btn.textContent = expand ? "Show less" : "See all projects";
        });
    })();

    /* ---------- PUBLICATIONS ---------- */
    // Edit this array to add / change your publications.
    const PUBLICATIONS = [
      {
        title: "Raccolta report di esperienze su Abaqus",
        titleEn: "Collection of Abaqus experience reports",
        venue: "Progettazione Assistita dal Calcolatore (PAC) · 22/01/2026",
        link: "https://drive.google.com/file/d/1n-wGr2zpaQRjHxlv4qUlk2341tfnMGmU/view?usp=sharing",
        desc: "Three finite-element simulations built with Abaqus for the PAC course, during my third year (2025/26). The first report was done with Andrea Fornaro; the second with Andrea Fornaro and Alessio Curti.",
      },
      {
        title: "Campo elettrico di un dielettrico intrinsecamente polarizzato",
        titleEn: "Electric field of an intrinsically polarized dielectric",
        venue: "Fondamenti di Fisica Sperimentale · 24/05/2024",
        link: "https://drive.google.com/file/d/15wcAiSr90dsUTYtHogcwIcPMXfteMUqJ/view?usp=sharing",
        desc: "A graded course project for Fondamenti di Fisica Sperimentale, worth extra credit toward the grade. Worked in a group with Angelica Fiora, Andrea Fornaro, Daniele Franceschini, Andrea Galimberti and Matteo Garbelli.",
      },
      {
        title: "Analisi teorica della Forza di Gravità in un Universo Parallelo",
        titleEn: "Theoretical analysis of the force of gravity in a parallel universe",
        venue: "Fondamenti di Fisica Sperimentale · 02/04/2024",
        link: "https://drive.google.com/file/d/1Q9WvbDwRk2teFF7XMWlpi6zFgQj412O7/view?usp=sharing",
        desc: "A theoretical course project for Fondamenti di Fisica Sperimentale, exploring gravity under modified assumptions. Completed with Angelica Fiora, Daniele Franceschini, Andrea Galimberti, Matteo Garbelli and Davide Maria Giambirtone.",
      },
      {
        title: "Studio qualitativo della caduta di un grave da altitudine elevata con coefficiente di attrito viscoso variabile",
        titleEn: "Qualitative study of free-fall from high altitude with variable viscous friction coefficient",
        venue: "Fondamenti di Fisica Sperimentale · 14/03/2024",
        link: "https://drive.google.com/file/d/1oCXo26rrcYlB7tMVAFVApO1p89YWHXrb/view?usp=drive_link",
        desc: "A personal project built from the RedBull Stratos free-fall data, modelling the fall of a body from high altitude with a variable viscous drag coefficient, together with Andrea Fornaro. Built in my second year — not polished, but a solid early learning exercise for someone who had only done one year of engineering so far.",
      },
    ];
    function pubHTML(p) {
        const href = (p.link && p.link !== "#") ? '<a href="' + p.link + '" target="_blank" rel="noopener">view ↗</a>' : "";
        return '<article class="pub-card">' +
            '<h3>' + p.title + (p.titleEn ? '<div class="pub-en">' + p.titleEn + '</div>' : '') + '</h3>' +
            (p.venue ? '<div class="pub-meta">' + p.venue + (href ? ' · ' + href : '') + '</div>' : '') +
            (p.desc ? '<p>' + p.desc + '</p>' : '') +
            '</article>';
    }
    (function initPubs() {
        const list = document.getElementById("pubList");
        if (!list) return;
        list.innerHTML = PUBLICATIONS.map(pubHTML).join('');
    })();

    /* ---------- FOOTER YEAR ---------- */
    const yearEl = document.getElementById("year");
    if (yearEl) yearEl.textContent = new Date().getFullYear();

    /* age pill — born Jan 1st 2005 */
    const ageEl = document.getElementById("age-pill");
    if (ageEl) ageEl.textContent = (new Date().getFullYear() - 2005) + " years old";
})();
