// ===============================
// LOCK SCREEN — BIRTHDAY GATE
// ===============================

const CORRECT_NAME = "fanet";

const nameInput = document.getElementById("nameInput");
const loginBtn = document.getElementById("loginBtn");
const errorMsg = document.getElementById("errorMsg");
const loginBox = document.querySelector(".login-container");

function tryUnlock() {

    const value = nameInput.value.trim();

    if (value.toLowerCase() === CORRECT_NAME.toLowerCase()) {

        loginBox.style.transition = "0.6s ease";
        loginBox.style.opacity = "0";
        loginBox.style.transform = "translateY(-30px) scale(0.95)";

        const transition = document.createElement("div");
        transition.id = "transitionScreen";
        transition.innerHTML = `
            <h1>Happy Birthday Fanet 🎂</h1>
            <p>Loading your surprise...</p>
        `;
        document.body.appendChild(transition);

        setTimeout(() => transition.classList.add("show"), 50);

        setTimeout(() => {
            window.location.href = "birthday.html";
        }, 2200);

    } else {

        errorMsg.textContent = "Hmm, that's not Fanet 🤔 try again";
        loginBox.classList.add("shake");

        setTimeout(() => loginBox.classList.remove("shake"), 400);
    }
}

loginBtn.onclick = tryUnlock;

nameInput.addEventListener("keydown", (e) => {
    if (e.key === "Enter") tryUnlock();
});

// ---------- floating hearts on lock screen ----------
const heartsContainer = document.getElementById("hearts");

setInterval(() => {

    const heart = document.createElement("div");
    heart.className = "heart";
    heart.innerHTML = ["🎉", "🎈", "⭐"][Math.floor(Math.random() * 3)];
    heart.style.left = Math.random() * 100 + "vw";
    heart.style.fontSize = (16 + Math.random() * 20) + "px";
    heart.style.animationDuration = (5 + Math.random() * 4) + "s";

    heartsContainer.appendChild(heart);

    setTimeout(() => heart.remove(), 9000);

}, 400);
