/*=========================================
CUSTOM CURSOR
=========================================*/

const cursor = document.createElement("div");
cursor.classList.add("cursor");

document.body.appendChild(cursor);

document.addEventListener("mousemove", (e) => {

    cursor.style.left = e.clientX + "px";
    cursor.style.top = e.clientY + "px";

});

document.querySelectorAll("a,button,.btn,.project-card,.skill-card").forEach(item => {

    item.addEventListener("mouseenter", () => {

        cursor.classList.add("active");

    });

    item.addEventListener("mouseleave", () => {

        cursor.classList.remove("active");

    });

});