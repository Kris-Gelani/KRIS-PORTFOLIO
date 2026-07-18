/*=========================================
PARTICLES BACKGROUND
=========================================*/

const particlesContainer = document.querySelector(".particles");

if (particlesContainer) {

    for (let i = 0; i < 60; i++) {

        const particle = document.createElement("span");

        particle.classList.add("particle");

        particle.style.left = Math.random() * 100 + "%";

        particle.style.top = Math.random() * 100 + "%";

        particle.style.animationDuration = (5 + Math.random() * 8) + "s";

        particle.style.animationDelay = Math.random() * 5 + "s";

        particle.style.width = (2 + Math.random() * 6) + "px";

        particle.style.height = particle.style.width;

        particlesContainer.appendChild(particle);

    }

}