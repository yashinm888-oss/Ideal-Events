/* ==========================================
        IDEAL EVENTS PRO - MAIN JS
========================================== */

// Mobile Menu
const menuBtn = document.querySelector(".menu-btn");
const navLinks = document.querySelector(".nav-links");

menuBtn.addEventListener("click", () => {

    navLinks.classList.toggle("active");

    if (navLinks.classList.contains("active")) {

        menuBtn.innerHTML = '<i class="fa-solid fa-xmark"></i>';

    } else {

        menuBtn.innerHTML = '<i class="fa-solid fa-bars"></i>';

    }

});

// Close Menu After Clicking Link

document.querySelectorAll(".nav-links a").forEach(link => {

    link.addEventListener("click", () => {

        navLinks.classList.remove("active");

        menuBtn.innerHTML = '<i class="fa-solid fa-bars"></i>';

    });

});

// =====================================
// Sticky Navbar
// =====================================

const navbar = document.querySelector(".navbar");

window.addEventListener("scroll", () => {

    if (window.scrollY > 50) {

        navbar.style.background = "rgba(3,10,20,.95)";
        navbar.style.boxShadow = "0 8px 20px rgba(0,0,0,.35)";
        navbar.style.padding = "15px 8%";

    } else {

        navbar.style.background = "rgba(7,17,31,.75)";
        navbar.style.boxShadow = "none";
        navbar.style.padding = "18px 8%";

    }

});

// =====================================
// Smooth Scroll
// =====================================

document.querySelectorAll('a[href^="#"]').forEach(anchor => {

    anchor.addEventListener("click", function (e) {

        const target = document.querySelector(this.getAttribute("href"));

        if (!target) return;

        e.preventDefault();

        target.scrollIntoView({

            behavior: "smooth"

        });

    });

});

// =====================================
// Active Navbar Link
// =====================================

const sections = document.querySelectorAll("section");
const links = document.querySelectorAll(".nav-links a");

window.addEventListener("scroll", () => {

    let current = "";

    sections.forEach(section => {

        const sectionTop = section.offsetTop - 150;

        if (pageYOffset >= sectionTop) {

            current = section.getAttribute("id");

        }

    });

    links.forEach(link => {

        link.classList.remove("current");

        if (link.getAttribute("href") === "#" + current) {

            link.classList.add("current");

        }

    });

});

// =====================================
// Reveal Animation
// =====================================

const revealElements = document.querySelectorAll(".card");

function reveal() {

    const triggerBottom = window.innerHeight * 0.85;

    revealElements.forEach(card => {

        const cardTop = card.getBoundingClientRect().top;

        if (cardTop < triggerBottom) {

            card.style.opacity = "1";
            card.style.transform = "translateY(0)";

        }

    });

}

reveal();

window.addEventListener("scroll", reveal);

// Initial Card Style

revealElements.forEach(card => {

    card.style.opacity = "0";
    card.style.transform = "translateY(60px)";
    card.style.transition = ".8s";

});

// =====================================
// Hero Button Hover Glow
// =====================================

const buttons = document.querySelectorAll(".btn");

buttons.forEach(button => {

    button.addEventListener("mouseenter", () => {

        button.style.boxShadow = "0 0 25px rgba(255,215,0,.5)";

    });

    button.addEventListener("mouseleave", () => {

        button.style.boxShadow = "none";

    });

});

// =====================================
// Typing Effect
// =====================================

const heading = document.querySelector(".hero h3");

const text = "IDEAL BCA COLLEGE";

let i = 0;

heading.innerHTML = "";

function typing() {

    if (i < text.length) {

        heading.innerHTML += text.charAt(i);

        i++;

        setTimeout(typing, 120);

    }

}

typing();

// =====================================
// Welcome Message
// =====================================

window.addEventListener("load", () => {

    console.log("Welcome to IDEAL EVENTS PRO");

});

// =====================================
// Footer Year
// =====================================

const copy = document.querySelector(".copy");

if (copy) {

    copy.innerHTML = `© ${new Date().getFullYear()} All Rights Reserved | IDEAL EVENTS`;

}