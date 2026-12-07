// 1. Open Birthday Surprise

function startSurprise() {

    document.getElementById("message").scrollIntoView({
        behavior: "smooth"
    });

    const music = document.getElementById("birthdayMusic");

    music.volume = 0.7;

    music.play().catch(error => {
        console.log("Music error:", error);
    });

    createHearts();
}
// 2. Open Special Letter

function showLetter() {

    const letter = document.getElementById("letter");

    letter.classList.toggle("show");

    if (letter.classList.contains("show")) {
        letter.scrollIntoView({
            behavior: "smooth",
            block: "center"
        });
    }
}


// 3. Photo Gallery Lightbox

function openPhoto(photo) {

    const lightbox = document.getElementById("lightbox");
    const largePhoto = document.getElementById("largePhoto");

    largePhoto.src = photo.src;

    lightbox.classList.add("active");
}


function closePhoto() {

    document.getElementById("lightbox")
        .classList.remove("active");
}


// 4. Close photo using Escape key

document.addEventListener("keydown", function(event) {

    if (event.key === "Escape") {
        closePhoto();
    }

});


// 5. Floating Hearts

function createHearts() {

    const container = document.getElementById("hearts");

    for (let i = 0; i < 20; i++) {

        const heart = document.createElement("div");

        heart.className = "heart";
        heart.textContent = ["💗", "💕", "💖", "🌸"][
            Math.floor(Math.random() * 4)
        ];

        heart.style.left = Math.random() * 100 + "vw";
        heart.style.fontSize = (15 + Math.random() * 25) + "px";
        heart.style.animationDuration = (4 + Math.random() * 4) + "s";

        container.appendChild(heart);

        setTimeout(() => {
            heart.remove();
        }, 8500);
    }
}


// 6. Final Birthday Celebration

function celebrate() {

    document.getElementById("finalWish").textContent =
        "Happy Birthday! 🎂💗";

    createHearts();

    launchConfetti();
}


// 7. Confetti Animation

function launchConfetti() {

    const symbols = ["🎉", "✨", "💗", "🌸", "🎊"];

    for (let i = 0; i < 45; i++) {

        const confetti = document.createElement("span");

        confetti.textContent =
            symbols[Math.floor(Math.random() * symbols.length)];

        confetti.style.position = "fixed";
        confetti.style.left = Math.random() * 100 + "vw";
        confetti.style.top = "-40px";
        confetti.style.fontSize = "25px";
        confetti.style.zIndex = "20";
        confetti.style.pointerEvents = "none";

        document.body.appendChild(confetti);

        const duration = 2000 + Math.random() * 2500;

        confetti.animate([
            {
                transform: "translateY(0) rotate(0deg)",
                opacity: 1
            },
            {
                transform:
                    `translateY(${window.innerHeight + 100}px) rotate(720deg)`,
                opacity: 0
            }
        ], {
            duration: duration,
            easing: "ease-in"
        });

        setTimeout(() => {
            confetti.remove();
        }, duration);
    }
}