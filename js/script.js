/*==========================================
KRIS PORTFOLIO 2030
Main Script
==========================================*/

// =========================
// Loader
// =========================

window.addEventListener("load", () => {

    const loader = document.getElementById("loader");

    setTimeout(() => {

        loader.style.opacity = "0";

        loader.style.visibility = "hidden";

    }, 1200);

});

// =========================
// Sticky Header
// =========================

const header = document.querySelector("header");

window.addEventListener("scroll", () => {

    if (window.scrollY > 80) {

        header.classList.add("sticky");

    } else {

        header.classList.remove("sticky");

    }

});

// =========================
// Smooth Scroll
// =========================

document.querySelectorAll('a[href^="#"]').forEach(anchor => {

    anchor.addEventListener("click", function (e) {

        e.preventDefault();

        document.querySelector(this.getAttribute("href")).scrollIntoView({

            behavior: "smooth"

        });

    });

});

// =========================
// Active Navigation
// =========================

const sections = document.querySelectorAll("section");

const navLinks = document.querySelectorAll("nav ul li a");

window.addEventListener("scroll", () => {

    let current = "";

    sections.forEach(section => {

        const sectionTop = section.offsetTop - 150;

        if (pageYOffset >= sectionTop) {

            current = section.getAttribute("id");

        }

    });

    navLinks.forEach(link => {

        link.classList.remove("active");

        if (link.getAttribute("href") === "#" + current) {

            link.classList.add("active");

        }

    });

});

// =========================
// Reveal Animation
// =========================

const revealElements = document.querySelectorAll(

    ".project-card,.skill-card,.timeline-box,.stat-card,.achievement-card,.experience-card"

);

function reveal() {

    const trigger = window.innerHeight - 100;

    revealElements.forEach(item => {

        const top = item.getBoundingClientRect().top;

        if (top < trigger) {

            item.classList.add("show");

        }

    });

}

window.addEventListener("scroll", reveal);

reveal();

// =========================
// Counter Animation
// =========================

const counters = document.querySelectorAll(".stat-card h2");

let started = false;

window.addEventListener("scroll", () => {

    const stats = document.querySelector(".stats");

    if (!stats) return;

    if (window.scrollY > stats.offsetTop - 500 && !started) {

        started = true;

        counters.forEach(counter => {

            const target = parseInt(counter.innerText) || 100;

            let count = 0;

            const speed = Math.max(1, Math.floor(target / 50));

            const update = () => {

                count += speed;

                if (count < target) {

                    counter.innerText = count + "+";

                    requestAnimationFrame(update);

                } else {

                    counter.innerText = target + "+";

                }

            };

            update();

        });

    }

});
/*=========================================
MOBILE MENU
=========================================*/

const menuBtn = document.querySelector(".menu-btn");
const nav = document.querySelector("nav");

if (menuBtn) {

    menuBtn.addEventListener("click", () => {

        nav.classList.toggle("show");

    });

}

/*=========================================
DARK MODE
=========================================*/

const darkBtn = document.createElement("div");

darkBtn.className = "theme-btn";

darkBtn.innerHTML = '<i class="fas fa-moon"></i>';

document.body.appendChild(darkBtn);

darkBtn.addEventListener("click", () => {

    document.body.classList.toggle("light");

    if (document.body.classList.contains("light")) {

        darkBtn.innerHTML = '<i class="fas fa-sun"></i>';

    } else {

        darkBtn.innerHTML = '<i class="fas fa-moon"></i>';

    }

});

/*=========================================
BUTTON RIPPLE EFFECT
=========================================*/

document.querySelectorAll(".btn").forEach(button => {

    button.addEventListener("click", function (e) {

        const circle = document.createElement("span");

        const size = Math.max(this.clientWidth, this.clientHeight);

        circle.style.width = size + "px";

        circle.style.height = size + "px";

        circle.style.left = e.offsetX - size / 2 + "px";

        circle.style.top = e.offsetY - size / 2 + "px";

        circle.classList.add("ripple");

        this.appendChild(circle);

        setTimeout(() => {

            circle.remove();

        }, 600);

    });

});
/*=========================
PRELOADER
=========================*/

const loader = document.getElementById("preloader");

const progress = document.getElementById("progressBar");

const text = document.getElementById("loadingText");

const msgs = [

    "Initializing AI...",

    "Loading Portfolio...",

    "Loading Projects...",

    "Preparing Dashboard...",

    "Welcome Kris Gelani"

];

let i = 0;

let p = 0;

const interval = setInterval(() => {

    p += 20;

    progress.style.width = p + "%";

    text.innerHTML = msgs[i];

    i++;

    if (i >= msgs.length) {

        clearInterval(interval);

        setTimeout(() => {

            loader.style.opacity = "0";

            loader.style.visibility = "hidden";

        }, 700);

    }

}, 500);