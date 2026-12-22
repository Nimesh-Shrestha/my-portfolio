
document.addEventListener("DOMContentLoaded", () => {
    "use strict";

    // ==========================================
    // 1. ELEMENT SELECTORS
    // ==========================================

    const preloader = document.getElementById("preloader");

    const navbar = document.querySelector(".navbar") ||
                   document.getElementById("navbar");

    const menuToggle = document.getElementById("menuToggle");
    const navLinks = document.getElementById("navLinks");

    const progress = document.querySelector(".scroll-progress") ||
                     document.getElementById("progress");

    const typingText = document.getElementById("typingText") ||
                       document.getElementById("typing-text");

    const year = document.getElementById("year");

    const prefersReducedMotion = window.matchMedia(
        "(prefers-reduced-motion: reduce)"
    ).matches;


    // ==========================================
    // 2. PRELOADER
    // ==========================================

    function hidePreloader() {
        if (preloader) {
            preloader.classList.add("hide");
        }
    }

    if (preloader) {
        if (document.readyState === "complete") {
            setTimeout(hidePreloader, 3000);
        } else {
            window.addEventListener("load", () => {
                setTimeout(hidePreloader, 3000);
            }, {
                once: true
            });
        }
    }
    // ==========================================
    // 3. CUSTOM CURSOR GLOW
    // ==========================================

    const cursorGlow = document.querySelector(".cursor-glow");

    if (
        cursorGlow &&
        window.matchMedia("(hover: hover) and (pointer: fine)").matches &&
        !prefersReducedMotion
    ) {
        window.addEventListener("pointermove", (event) => {
            cursorGlow.style.left = `${event.clientX}px`;
            cursorGlow.style.top = `${event.clientY}px`;
        });
    }


    // ==========================================
    // 4. MOBILE NAVIGATION
    // ==========================================

    function closeMenu() {
        if (!menuToggle || !navLinks) return;

        menuToggle.classList.remove("active");
        navLinks.classList.remove("open");

        menuToggle.setAttribute("aria-expanded", "false");
        document.body.classList.remove("menu-open");
    }

    function toggleMenu() {
        if (!menuToggle || !navLinks) return;

        const isOpen = navLinks.classList.toggle("open");

        menuToggle.classList.toggle("active", isOpen);
        menuToggle.setAttribute("aria-expanded", String(isOpen));

        document.body.classList.toggle("menu-open", isOpen);
    }

    if (menuToggle && navLinks) {
        menuToggle.addEventListener("click", toggleMenu);

        navLinks.querySelectorAll("a").forEach((link) => {
            link.addEventListener("click", closeMenu);
        });

        document.addEventListener("keydown", (event) => {
            if (event.key === "Escape") {
                closeMenu();
            }
        });

        window.addEventListener("resize", () => {
            if (window.innerWidth > 768) {
                closeMenu();
            }
        });
    }


    // ==========================================
    // 5. STICKY NAVBAR
    // ==========================================

    function updateNavbar() {
        if (!navbar) return;

        navbar.classList.toggle("scrolled", window.scrollY > 50);
    }

    window.addEventListener("scroll", updateNavbar, {
        passive: true
    });

    updateNavbar();


    // ==========================================
    // 6. SCROLL PROGRESS BAR
    // ==========================================

    function updateScrollProgress() {
        if (!progress) return;

        const scrollableHeight =
            document.documentElement.scrollHeight - window.innerHeight;

        const scrollPercentage = scrollableHeight > 0
            ? (window.scrollY / scrollableHeight) * 100
            : 0;

        progress.style.width = `${scrollPercentage}%`;
    }

    window.addEventListener("scroll", updateScrollProgress, {
        passive: true
    });

    window.addEventListener("resize", updateScrollProgress);

    updateScrollProgress();


    // ==========================================
    // 7. SCROLL REVEAL ANIMATIONS
    // ==========================================

    const revealElements = document.querySelectorAll(".reveal");

    if (prefersReducedMotion || !("IntersectionObserver" in window)) {
        revealElements.forEach((element) => {
            element.classList.add("show");
        });
    } else {
        const revealObserver = new IntersectionObserver(
            (entries, observer) => {
                entries.forEach((entry) => {
                    if (entry.isIntersecting) {
                        entry.target.classList.add("show");
                        observer.unobserve(entry.target);
                    }
                });
            },
            {
                threshold: 0.12,
                rootMargin: "0px 0px -40px 0px"
            }
        );

        revealElements.forEach((element) => {
            revealObserver.observe(element);
        });
    }


    // ==========================================
    // 8. HERO TYPEWRITER EFFECT
    // ==========================================

    if (typingText) {
        const words = [
            "Digital Experiences",
            "Creative Solutions",
            "Modern Websites",
            "Software Projects"
        ];

        if (prefersReducedMotion) {
            typingText.textContent = words[0];
        } else {
            let wordIndex = 0;
            let characterIndex = 0;
            let deleting = false;

            function typeEffect() {
                const currentWord = words[wordIndex];

                if (!deleting) {
                    typingText.textContent =
                        currentWord.substring(0, characterIndex + 1);

                    characterIndex++;

                    if (characterIndex === currentWord.length) {
                        deleting = true;
                        setTimeout(typeEffect, 1400);
                        return;
                    }
                } else {
                    typingText.textContent =
                        currentWord.substring(0, characterIndex - 1);

                    characterIndex--;

                    if (characterIndex === 0) {
                        deleting = false;
                        wordIndex = (wordIndex + 1) % words.length;
                    }
                }

                const typingSpeed = deleting ? 45 : 85;

                setTimeout(typeEffect, typingSpeed);
            }

            typeEffect();
        }
    }


    // ==========================================
    // 9. PROJECT FILTERING
    // ==========================================

    const filterButtons = document.querySelectorAll("[data-filter]");
    const projectCards = document.querySelectorAll("[data-category]");

    if (filterButtons.length && projectCards.length) {
        filterButtons.forEach((button) => {
            button.addEventListener("click", () => {
                const selectedFilter = button.dataset.filter;

                filterButtons.forEach((item) => {
                    item.classList.remove("active");
                    item.setAttribute("aria-pressed", "false");
                });

                button.classList.add("active");
                button.setAttribute("aria-pressed", "true");

                projectCards.forEach((card) => {
                    const category = card.dataset.category;

                    const shouldShow =
                        selectedFilter === "all" ||
                        selectedFilter === category;

                    card.classList.toggle("hidden", !shouldShow);
                });
            });
        });
    }


    // ==========================================
    // 10. ANIMATED STATISTICS
    // ==========================================

    const counters = document.querySelectorAll("[data-count]");

    function animateCounter(counter) {
        const target = Number(counter.dataset.count);

        if (!Number.isFinite(target)) return;

        if (prefersReducedMotion) {
            counter.textContent = target;
            return;
        }

        const duration = 1500;
        const startTime = performance.now();

        function updateCounter(currentTime) {
            const elapsed = currentTime - startTime;
            const progressValue = Math.min(elapsed / duration, 1);

            // Smooth ease-out animation
            const easedProgress =
                1 - Math.pow(1 - progressValue, 3);

            const currentValue = Math.floor(
                easedProgress * target
            );

            counter.textContent = currentValue;

            if (progressValue < 1) {
                requestAnimationFrame(updateCounter);
            } else {
                counter.textContent = target;
            }
        }

        requestAnimationFrame(updateCounter);
    }

    if (counters.length) {
        if ("IntersectionObserver" in window) {
            const counterObserver = new IntersectionObserver(
                (entries, observer) => {
                    entries.forEach((entry) => {
                        if (entry.isIntersecting) {
                            animateCounter(entry.target);
                            observer.unobserve(entry.target);
                        }
                    });
                },
                {
                    threshold: 0.5
                }
            );

            counters.forEach((counter) => {
                counterObserver.observe(counter);
            });
        } else {
            counters.forEach(animateCounter);
        }
    }


    // ==========================================
    // 11. 3D CARD TILT EFFECT
    // ==========================================

    const tiltCards = document.querySelectorAll(".tilt-card");

    const supportsTilt =
        window.matchMedia("(hover: hover) and (pointer: fine)").matches;

    if (supportsTilt && !prefersReducedMotion) {
        tiltCards.forEach((card) => {
            card.addEventListener("mousemove", (event) => {
                const rect = card.getBoundingClientRect();

                const x = event.clientX - rect.left;
                const y = event.clientY - rect.top;

                const centerX = rect.width / 2;
                const centerY = rect.height / 2;

                const rotateX = ((y - centerY) / centerY) * -5;
                const rotateY = ((x - centerX) / centerX) * 5;

                card.style.transform =
                    `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg)`;
            });

            card.addEventListener("mouseleave", () => {
                card.style.transform =
                    "perspective(1000px) rotateX(0deg) rotateY(0deg)";
            });
        });
    }


    // ==========================================
    // 12. ACTIVE NAVIGATION ON SCROLL
    // ==========================================

    const sections = document.querySelectorAll("main section[id]");
    const navigationLinks = document.querySelectorAll(
        ".nav-links a[href^='#'], #navLinks a[href^='#']"
    );

    if ("IntersectionObserver" in window && sections.length) {
        const sectionObserver = new IntersectionObserver(
            (entries) => {
                entries.forEach((entry) => {
                    if (!entry.isIntersecting) return;

                    const currentId = entry.target.id;

                    navigationLinks.forEach((link) => {
                        const targetId = link.getAttribute("href");

                        link.classList.toggle(
                            "active",
                            targetId === `#${currentId}`
                        );
                    });
                });
            },
            {
                rootMargin: "-35% 0px -55% 0px",
                threshold: 0
            }
        );

        sections.forEach((section) => {
            sectionObserver.observe(section);
        });
    }


    // ==========================================
    // 13. AUTOMATIC COPYRIGHT YEAR
    // ==========================================

    if (year) {
        year.textContent = new Date().getFullYear();
    }


    // ==========================================
    // 14. SMOOTH ANCHOR SCROLLING
    // ==========================================

    document.querySelectorAll('a[href^="#"]').forEach((link) => {
        link.addEventListener("click", (event) => {
            const targetId = link.getAttribute("href");

            if (!targetId || targetId === "#") return;

            const targetElement = document.querySelector(targetId);

            if (!targetElement) return;

            event.preventDefault();

            targetElement.scrollIntoView({
                behavior: prefersReducedMotion ? "auto" : "smooth",
                block: "start"
            });
        });
    });


    // ==========================================
    // 15. INITIALIZATION COMPLETE
    // ==========================================

    console.log("Portfolio JavaScript initialized successfully.");

});
