document.addEventListener("DOMContentLoaded", () => {

    /* =========================
       MOBILE NAVIGATION
    ========================= */

    const menuBtn = document.getElementById("menuBtn");
    const navLinks = document.getElementById("navLinks");

    if (menuBtn && navLinks) {

        menuBtn.addEventListener("click", () => {
            navLinks.classList.toggle("active");

            const isOpen = navLinks.classList.contains("active");

            menuBtn.setAttribute(
                "aria-label",
                isOpen ? "Close menu" : "Open menu"
            );

            menuBtn.textContent = isOpen ? "✕" : "☰";
        });


        // Close menu after clicking a navigation link
        navLinks.querySelectorAll("a").forEach(link => {

            link.addEventListener("click", () => {

                navLinks.classList.remove("active");

                menuBtn.textContent = "☰";

                menuBtn.setAttribute(
                    "aria-label",
                    "Open menu"
                );

            });

        });

    }


    /* =========================
       SCROLL REVEAL
    ========================= */

    const revealElements = document.querySelectorAll(
        ".section-heading, .about-text, .about-stats, " +
        ".skill-card, .project-card, .experience-item, " +
        ".timeline-item, .interest-card, .contact-container"
    );

    revealElements.forEach(element => {
        element.classList.add("reveal");
    });


    const revealObserver = new IntersectionObserver(
        (entries, observer) => {

            entries.forEach(entry => {

                if (entry.isIntersecting) {

                    entry.target.classList.add("show");

                    observer.unobserve(entry.target);
                }

            });

        },
        {
            threshold: 0.12
        }
    );


    revealElements.forEach(element => {
        revealObserver.observe(element);
    });


    /* =========================
       STAGGERED CARD ANIMATION
    ========================= */

    const cardGroups = [
        ".skills-grid",
        ".projects-grid",
        ".experience-grid",
        ".interest-grid"
    ];

    cardGroups.forEach(groupSelector => {

        const cards = document.querySelectorAll(
            `${groupSelector} > *`
        );

        cards.forEach((card, index) => {

            card.style.transitionDelay =
                `${index * 80}ms`;

        });

    });


    /* =========================
       ACTIVE NAVIGATION
    ========================= */

    const sections = document.querySelectorAll(
        "section[id]"
    );

    const navItems = document.querySelectorAll(
        ".nav-links a"
    );


    const sectionObserver = new IntersectionObserver(
        entries => {

            entries.forEach(entry => {

                if (entry.isIntersecting) {

                    navItems.forEach(link => {
                        link.classList.remove("active");
                    });


                    const activeLink =
                        document.querySelector(
                            `.nav-links a[href="#${entry.target.id}"]`
                        );


                    if (activeLink) {
                        activeLink.classList.add("active");
                    }

                }

            });

        },
        {
            rootMargin: "-35% 0px -55% 0px"
        }
    );


    sections.forEach(section => {
        sectionObserver.observe(section);
    });


    /* =========================
       NAVBAR SCROLL EFFECT
    ========================= */

    const navbar = document.querySelector(".navbar");


    window.addEventListener(
        "scroll",
        () => {

            if (!navbar) return;

            if (window.scrollY > 30) {
                navbar.classList.add("scrolled");
            } else {
                navbar.classList.remove("scrolled");
            }

        },
        { passive: true }
    );


    /* =========================
       HERO TEXT ENTRANCE
    ========================= */

    const heroText = document.querySelector(".hero-text");
    const heroCard = document.querySelector(".hero-card");


    if (heroText) {
        heroText.classList.add("hero-loaded");
    }


    if (heroCard) {

        setTimeout(() => {
            heroCard.classList.add("hero-loaded");
        }, 250);

    }


    /* =========================
       BACK TO TOP
    ========================= */

    const backToTop = document.querySelector(
        '.footer-content a[href="#home"]'
    );


    if (backToTop) {

        backToTop.addEventListener("click", event => {

            event.preventDefault();

            window.scrollTo({
                top: 0,
                behavior: "smooth"
            });

        });

    }

});







/* =========================
   3D CARD + ICON PARALLAX
========================= */

const interactiveCards = document.querySelectorAll(
    ".project-card, .interest-card"
);

interactiveCards.forEach(card => {

    const icon = card.querySelector(".interest-icon");
    const title = card.querySelector("h3");

    let animationFrame;


    card.addEventListener("mousemove", event => {

        // Disable on touch devices
        if (window.matchMedia("(pointer: coarse)").matches) {
            return;
        }

        const rect = card.getBoundingClientRect();

        const x = event.clientX - rect.left;
        const y = event.clientY - rect.top;


        /* =========================
           CARD TILT
        ========================= */

        const rotateY =
            ((x / rect.width) - 0.5) * 8;

        const rotateX =
            ((y / rect.height) - 0.5) * -8;


        /* =========================
           ICON PARALLAX
        ========================= */

        const iconX =
            ((x / rect.width) - 0.5) * 14;

        const iconY =
            ((y / rect.height) - 0.5) * 14;


        /* =========================
           TEXT PARALLAX
        ========================= */

        const textX =
            ((x / rect.width) - 0.5) * 5;

        const textY =
            ((y / rect.height) - 0.5) * 5;


        cancelAnimationFrame(animationFrame);

        animationFrame = requestAnimationFrame(() => {

            card.style.transform =
                `perspective(900px)
                 rotateX(${rotateX}deg)
                 rotateY(${rotateY}deg)
                 translateY(-7px)
                 scale(1.015)`;


            if (icon) {

                icon.style.transform =
                    `translate3d(
                        ${iconX}px,
                        ${iconY}px,
                        25px
                    ) scale(1.06)`;

            }


            if (title) {

                title.style.transform =
                    `translate3d(
                        ${textX}px,
                        ${textY}px,
                        8px
                    )`;

            }

        });

    });


    card.addEventListener("mouseleave", () => {

        cancelAnimationFrame(animationFrame);

        card.style.transform = "";

        if (icon) {
            icon.style.transform = "";
        }

        if (title) {
            title.style.transform = "";
        }

    });

});