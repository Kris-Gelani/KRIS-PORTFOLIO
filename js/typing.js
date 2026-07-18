/*=========================================
TYPING EFFECT
=========================================*/

const typing = document.querySelector(".typing");

if (typing) {

    const words = [

        "Chemical Engineering Student",

        "Future Process Engineer",

        "Industrial AI Engineer",

        "Digital Twin Developer",

        "Green Energy Innovator"

    ];

    let wordIndex = 0;

    let charIndex = 0;

    let deleting = false;

    function type() {

        const current = words[wordIndex];

        if (!deleting) {

            typing.textContent = current.substring(0, charIndex++);

            if (charIndex > current.length) {

                deleting = true;

                setTimeout(type, 1500);

                return;

            }

        } else {

            typing.textContent = current.substring(0, charIndex--);

            if (charIndex === 0) {

                deleting = false;

                wordIndex = (wordIndex + 1) % words.length;

            }

        }

        setTimeout(type, deleting ? 40 : 90);

    }

    type();

}