(function () {
    "use strict";

    const nav = document.querySelector(".nav");
    const navToggle = document.querySelector(".nav__toggle");
    const navBackdrop = document.querySelector(".nav__backdrop");
    const navLinks = document.querySelectorAll(".nav__links a");
    const themeBtn = document.querySelector(".theme-btn");
    const revealEls = document.querySelectorAll(".reveal");
    const copyButtons = document.querySelectorAll("[data-copy]");
    const toast = document.getElementById("toast");
    const yearEl = document.getElementById("year");
    const typedRole = document.getElementById("typed-role");

    const roles = [
        "Full Stack Developer",
        "WordPress Developer",
        "Technical Problem Solver"
    ];

    const sections = [
        document.getElementById("top"),
        ...document.querySelectorAll("main section[id]")
    ].filter(Boolean);

    let roleIndex = 0;
    let toastTimer;

    function getPreferredTheme() {
        const stored = localStorage.getItem("theme");
        if (stored === "light" || stored === "dark") return stored;
        return window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light";
    }

    function applyTheme(theme) {
        document.documentElement.setAttribute("data-theme", theme);
    }

    function closeNav() {
        nav?.classList.remove("open");
        navToggle?.setAttribute("aria-expanded", "false");
        if (navBackdrop) navBackdrop.hidden = true;
        document.body.classList.remove("nav-open");
    }

    function openNav() {
        nav?.classList.add("open");
        navToggle?.setAttribute("aria-expanded", "true");
        if (navBackdrop) navBackdrop.hidden = false;
        document.body.classList.add("nav-open");
    }

    function showToast(message) {
        if (!toast) return;
        toast.textContent = message;
        toast.classList.add("show");
        clearTimeout(toastTimer);
        toastTimer = setTimeout(() => toast.classList.remove("show"), 2200);
    }

    async function copyText(text, button) {
        try {
            await navigator.clipboard.writeText(text);
            button.classList.add("copied");
            const hint = button.querySelector(".contact-card__hint");
            if (hint) hint.textContent = "Copied!";
            showToast("Email copied to clipboard");
            setTimeout(() => {
                button.classList.remove("copied");
                if (hint) hint.textContent = "Click to copy";
            }, 2000);
        } catch {
            showToast("Could not copy email");
        }
    }

    function updateNavOnScroll() {
        const scrollY = window.scrollY;
        nav?.classList.toggle("scrolled", scrollY > 20);

        const position = scrollY + 120;
        sections.forEach((section) => {
            const link = document.querySelector(`.nav__links a[href="#${section.id}"]`);
            if (!link) return;
            const top = section.offsetTop;
            const bottom = top + section.offsetHeight;
            link.classList.toggle("active", position >= top && position < bottom);
        });
    }

    function initScrollReveal() {
        if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
            revealEls.forEach((el) => el.classList.add("visible"));
            return;
        }

        const observer = new IntersectionObserver(
            (entries) => {
                entries.forEach((entry) => {
                    if (entry.isIntersecting) {
                        entry.target.classList.add("visible");
                        observer.unobserve(entry.target);
                    }
                });
            },
            { threshold: 0.12, rootMargin: "0px 0px -40px 0px" }
        );

        revealEls.forEach((el) => observer.observe(el));
    }

    function initRoleRotation() {
        if (!typedRole || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

        setInterval(() => {
            roleIndex = (roleIndex + 1) % roles.length;
            typedRole.style.opacity = "0";
            setTimeout(() => {
                typedRole.textContent = roles[roleIndex];
                typedRole.style.opacity = "1";
            }, 220);
        }, 3200);
    }

    navToggle?.addEventListener("click", () => {
        const isOpen = navToggle.getAttribute("aria-expanded") === "true";
        isOpen ? closeNav() : openNav();
    });

    navBackdrop?.addEventListener("click", closeNav);

    navLinks.forEach((link) => link.addEventListener("click", closeNav));

    document.addEventListener("keydown", (e) => {
        if (e.key === "Escape" && nav?.classList.contains("open")) closeNav();
    });

    themeBtn?.addEventListener("click", () => {
        const current = document.documentElement.getAttribute("data-theme");
        const next = current === "dark" ? "light" : "dark";
        applyTheme(next);
        localStorage.setItem("theme", next);
    });

    copyButtons.forEach((btn) => {
        btn.addEventListener("click", () => {
            const value = btn.getAttribute("data-copy");
            if (value) copyText(value, btn);
        });
    });

    window.addEventListener("scroll", updateNavOnScroll, { passive: true });
    window.addEventListener("resize", updateNavOnScroll);

    if (yearEl) yearEl.textContent = String(new Date().getFullYear());

    applyTheme(getPreferredTheme());
    updateNavOnScroll();
    initScrollReveal();
    initRoleRotation();
})();
