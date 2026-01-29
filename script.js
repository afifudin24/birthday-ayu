/* MUSIC */
const music = document.getElementById("music");

function toggleMusic() {
    music.paused ? music.play() : music.pause();
}

document.body.addEventListener("click", () => {
    music.play();
}, { once: true });

/* SLIDESHOW */
const slides = document.querySelectorAll(".slide");
let current = 0;

setInterval(() => {
    slides[current].classList.remove("active");
    current = (current + 1) % slides.length;
    slides[current].classList.add("active");
}, 4500);

/* TYPING EFFECT */
const text = `
Hari ini bukan sekadar bertambah umur,
tapi bertambah cerita ✨

Semoga kamu selalu dikelilingi
hal-hal baik, senyum yang tulus,
dan cinta yang hangat 🤍

Selamat ulang tahun ke-23.
`;

let i = 0;
const target = document.getElementById("typing");

function type() {
    if (i < text.length) {
        target.innerHTML += text.charAt(i);
        i++;
        setTimeout(type, 40);
    }
}

type();
