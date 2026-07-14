// =====================================================
// FANET'S BIRTHDAY EXPERIENCE
// =====================================================

const startBtn = document.getElementById("startBtn");
const landing = document.getElementById("landing");
const celebration = document.getElementById("celebration");

const giftBox = document.getElementById("giftBox");
const birthdayCard = document.getElementById("birthdayCard");

const confettiCanvas = document.getElementById("confetti");
const fireworksCanvas = document.getElementById("fireworks");

const heartsContainer = document.getElementById("hearts");
const balloonsContainer = document.getElementById("balloons");

// =====================================================
// START SEQUENCE
// =====================================================
startBtn.onclick = () => {

    landing.style.transition = "0.8s ease";
    landing.style.opacity = "0";
    landing.style.transform = "scale(1.1)";

    setTimeout(() => {
        landing.style.display = "none";
        celebration.style.display = "block";
        celebration.style.opacity = "0";

        setTimeout(() => {
            celebration.style.transition = "1.5s ease";
            celebration.style.opacity = "1";
        }, 50);

        startExperience();
    }, 800);
};

function startExperience() {

    typeWriter(
        "Wishing you a day filled with laughter, love, and everything that makes you happy. Happy Birthday, Fanet! kaya what i can say next am still a dumb smart ass and weirdo but still enjoy life but dont forget God, distant but never forgotten, happy birthday homie!!",
        document.getElementById("typeText"),
        35
    );

    startFloatingHearts();
    startBalloons();

    setTimeout(() => launchConfettiBurst(), 800);
    setTimeout(() => launchFireworksBurst(), 1200);
}

// =====================================================
// TYPEWRITER
// =====================================================
function typeWriter(text, element, speed = 40) {

    element.innerHTML = "";
    let i = 0;

    function type() {
        if (i < text.length) {
            element.innerHTML += text.charAt(i);
            i++;
            setTimeout(type, speed);
        }
    }

    type();
}

// =====================================================
// GIFT BOX
// =====================================================
giftBox.onclick = () => {

    giftBox.classList.toggle("open");

    setTimeout(() => {
        birthdayCard.classList.add("show");

        typeWriter(
            "Happy Birthday! May this year bring you endless joy, success, and unforgettable memories. You deserve it all. And i want take this time to wish you all the best in your coming exam i believe in you nkosazane",
            birthdayCard.querySelector("p")
        );

    }, 600);

    launchConfettiBurst();
};

// =====================================================
// PHOTO SLIDESHOW
// =====================================================
const slideTrack = document.getElementById("slideTrack");
const slidePrev = document.getElementById("slidePrev");
const slideNext = document.getElementById("slideNext");
const slideDotsContainer = document.getElementById("slideDots");

let currentSlide = 0;
let slideCount = 0;
let slideTimer = null;

function initSlideshow() {

    const slides = slideTrack.querySelectorAll("img");
    slideCount = slides.length;

    slideDotsContainer.innerHTML = "";

    slides.forEach((_, i) => {
        const dot = document.createElement("span");
        if (i === 0) dot.classList.add("active");
        dot.addEventListener("click", () => goToSlide(i));
        slideDotsContainer.appendChild(dot);
    });

    goToSlide(0);
    startSlideAutoplay();
}

function goToSlide(index) {

    currentSlide = (index + slideCount) % slideCount;
    slideTrack.style.transform = `translateX(-${currentSlide * 100}%)`;

    const dots = slideDotsContainer.querySelectorAll("span");
    dots.forEach((dot, i) => dot.classList.toggle("active", i === currentSlide));
}

function startSlideAutoplay() {
    clearInterval(slideTimer);
    slideTimer = setInterval(() => goToSlide(currentSlide + 1), 4500);
}

slidePrev.onclick = () => { goToSlide(currentSlide - 1); startSlideAutoplay(); };
slideNext.onclick = () => { goToSlide(currentSlide + 1); startSlideAutoplay(); };

initSlideshow();

// =====================================================
// FLOATING HEARTS
// =====================================================
function startFloatingHearts() {

    setInterval(() => {

        const heart = document.createElement("div");
        heart.className = "heart";
        heart.innerHTML = ["🎉", "🎈", "⭐"][Math.floor(Math.random() * 3)];
        heart.style.left = Math.random() * 100 + "vw";
        heart.style.fontSize = (16 + Math.random() * 20) + "px";
        heart.style.animationDuration = (4 + Math.random() * 4) + "s";

        heartsContainer.appendChild(heart);

        setTimeout(() => heart.remove(), 8000);

    }, 350);
}

// =====================================================
// BALLOONS
// =====================================================
function startBalloons() {

    const colors = ["#ff4d6d", "#ffd60a", "#4cc9f0", "#80ed99", "#b5179e", "#ff9f1c"];

    setInterval(() => {

        const balloon = document.createElement("div");
        balloon.className = "balloon";

        balloon.style.background = colors[Math.floor(Math.random() * colors.length)];
        balloon.style.left = Math.random() * 100 + "vw";
        balloon.style.width = (50 + Math.random() * 30) + "px";
        balloon.style.height = (70 + Math.random() * 40) + "px";
        balloon.style.animationDuration = (6 + Math.random() * 6) + "s";

        balloonsContainer.appendChild(balloon);

        setTimeout(() => balloon.remove(), 12000);

    }, 600);
}

// =====================================================
// CONFETTI
// =====================================================
function launchConfettiBurst() {

    const ctx = confettiCanvas.getContext("2d");

    confettiCanvas.width = window.innerWidth;
    confettiCanvas.height = window.innerHeight;

    const particles = [];
    const colors = ["#ff4d6d", "#ffd60a", "#4cc9f0", "#80ed99", "#ffffff"];

    for (let i = 0; i < 180; i++) {
        particles.push({
            x: confettiCanvas.width / 2,
            y: confettiCanvas.height / 2,
            vx: (Math.random() - 0.5) * 10,
            vy: (Math.random() - 0.5) * 10,
            size: Math.random() * 6 + 2,
            color: colors[Math.floor(Math.random() * colors.length)],
            alpha: 1
        });
    }

    function animate() {

        ctx.clearRect(0, 0, confettiCanvas.width, confettiCanvas.height);

        particles.forEach(p => {
            ctx.fillStyle = p.color;
            ctx.globalAlpha = p.alpha;
            ctx.beginPath();
            ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
            ctx.fill();

            p.x += p.vx;
            p.y += p.vy;
            p.vy += 0.15;
            p.alpha -= 0.008;
        });

        ctx.globalAlpha = 1;

        if (particles.some(p => p.alpha > 0)) requestAnimationFrame(animate);
        else ctx.clearRect(0, 0, confettiCanvas.width, confettiCanvas.height);
    }

    animate();
}

// =====================================================
// FIREWORKS
// =====================================================
function launchFireworksBurst() {

    const ctx = fireworksCanvas.getContext("2d");

    fireworksCanvas.width = window.innerWidth;
    fireworksCanvas.height = window.innerHeight;

    const particles = [];
    const colors = ["#ff4d6d", "#ffd60a", "#4cc9f0", "#ffffff", "#ff9f1c"];

    for (let i = 0; i < 80; i++) {

        const angle = Math.random() * Math.PI * 2;

        particles.push({
            x: fireworksCanvas.width / 2,
            y: fireworksCanvas.height / 2,
            vx: Math.cos(angle) * (2 + Math.random() * 6),
            vy: Math.sin(angle) * (2 + Math.random() * 6),
            alpha: 1,
            color: colors[Math.floor(Math.random() * colors.length)]
        });
    }

    function animate() {

        ctx.clearRect(0, 0, fireworksCanvas.width, fireworksCanvas.height);

        particles.forEach(p => {
            ctx.globalAlpha = p.alpha;
            ctx.fillStyle = p.color;
            ctx.beginPath();
            ctx.arc(p.x, p.y, 3, 0, Math.PI * 2);
            ctx.fill();

            p.x += p.vx;
            p.y += p.vy;
            p.alpha -= 0.015;
        });

        ctx.globalAlpha = 1;

        if (particles.some(p => p.alpha > 0)) requestAnimationFrame(animate);
        else ctx.clearRect(0, 0, fireworksCanvas.width, fireworksCanvas.height);
    }

    animate();
}

// =====================================================
// RESIZE
// =====================================================
window.addEventListener("resize", () => {
    confettiCanvas.width = window.innerWidth;
    confettiCanvas.height = window.innerHeight;
    fireworksCanvas.width = window.innerWidth;
    fireworksCanvas.height = window.innerHeight;
});
