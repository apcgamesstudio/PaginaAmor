/*=========================================================
                LOVE STORY
                script.js
                PARTE 1
=========================================================*/

/*****************************************************
                VARIABLES
*****************************************************/
const startDate = new Date("2026-04-30T00:00:00");

const screens = [...document.querySelectorAll(".screen")];

const chapters = [...document.querySelectorAll(".chapter")];

const nextButtons = [...document.querySelectorAll(".next")];

const previousButtons = [...document.querySelectorAll(".previous")];

const progressBar = document.getElementById("progressBar");

const startButton = document.getElementById("startBtn");

const music = document.getElementById("music");

const loader = document.getElementById("loader");

const playPause = document.getElementById("playPause");

let currentScreen = 0;

let musicPlaying = false;

const galleryImages = document.querySelectorAll(".gallery-grid img");

const lightbox = document.getElementById("lightbox");

const lightboxImg = document.getElementById("lightboxImg");

const lightboxText = document.getElementById("lightboxText");

const closeLightbox = document.getElementById("closeLightbox");


galleryImages.forEach(img => {

    img.addEventListener("click", () => {

        lightbox.classList.add("active");

        lightboxImg.src = img.src;

        lightboxText.textContent =
            img.dataset.text || "Nuestro recuerdo ❤️";

    });

});

closeLightbox.addEventListener("click", () => {

    lightbox.classList.remove("active");

});

// Cerrar al hacer clic fuera de la imagen
lightbox.addEventListener("click", (e) => {

    if (e.target === lightbox) {

        lightbox.classList.remove("active");

    }

});

// Cerrar con la tecla ESC
document.addEventListener("keydown", (e) => {

    if (e.key === "Escape") {

        lightbox.classList.remove("active");

    }

});
function playFinalSequence() {

    activateClimaxMode();
    // Bloquear scroll
    document.body.style.overflow = "hidden";

    // Aumentar intensidad de partículas/pétalos
    for (let i = 0; i < 30; i++) {
        setTimeout(() => createPetal(), i * 100);
    }

    for (let i = 0; i < 20; i++) {
        setTimeout(() => createHeart(
            window.innerWidth / 2,
            window.innerHeight / 2
        ), i * 80);
    }

    // Mensaje final
    setTimeout(() => {

        const final = document.createElement("div");

        final.id = "finalMessage";

        final.innerHTML = `
        <div class="final-message">
            <h1>Nuestra historia...</h1>
            <h2>aún continúa ❤️</h2>
        </div>
    `;

        document.body.appendChild(final);

        // Después de 5 segundos desaparece
        setTimeout(() => {

            final.style.opacity = "0";

            final.style.transition = "1s";

            setTimeout(() => {

                final.remove();

                document.body.style.overflow = "";

            }, 1000);

        }, 5000);

    }, 2500);

}


//EN MOVIL

/*let touchStartX = 0;
let touchEndX = 0;

document.addEventListener("touchstart", (e) => {

    touchStartX = e.changedTouches[0].screenX;

});

document.addEventListener("touchend", (e) => {

    touchEndX = e.changedTouches[0].screenX;

    handleSwipe();

});

function handleSwipe() {

    const swipeDistance = touchEndX - touchStartX;

    if (Math.abs(swipeDistance) < 50) return;

    if (swipeDistance < 0) {

        // izquierda → siguiente
        changeChapter(currentScreen + 1);

    } else {

        // derecha → anterior
        changeChapter(currentScreen - 1);

    }
}
*/
function activateClimaxMode() {

    clearInterval(petalInterval);
    clearInterval(particleInterval);
    clearInterval(sparkleInterval);

    const climaxInterval = setInterval(() => {

        createHeart(
            Math.random() * window.innerWidth,
            Math.random() * window.innerHeight
        );

    }, 120);

}
//efecto  continuara
function showToBeContinued() {

    const text = document.createElement("div");

    text.innerHTML = "Continuará... ❤️";

    text.style.position = "fixed";
    text.style.bottom = "50px";
    text.style.width = "100%";
    text.style.textAlign = "center";
    text.style.color = "white";
    text.style.fontSize = "2rem";
    text.style.opacity = "0.8";

    document.body.appendChild(text);

}
/*****************************************************
        TYPEWRITER
*****************************************************/

const typewriters = document.querySelectorAll(".typewriter");


/*****************************************************
        CURSOR HEARTS
*****************************************************/

const cursorContainer =
    document.getElementById("cursor-hearts");

/*****************************************************
                LOADER
*****************************************************/

window.addEventListener("load", () => {

    setTimeout(() => {

        loader.style.opacity = "0";

        loader.style.pointerEvents = "none";

        setTimeout(() => {

            loader.remove();

        }, 1000);

    }, 1800);

});


/*****************************************************
            MOSTRAR PANTALLA
*****************************************************/

function showScreen(index) {

    if (index < 0)
        index = 0;

    if (index >= screens.length)
        index = screens.length - 1;

    screens.forEach(screen => {

        screen.classList.remove("active");
        screen.classList.add("hidden");

    });

    screens[index].classList.remove("hidden");
    screens[index].classList.add("active");

}




/*****************************************************
        BOTON COMENZAR
*****************************************************/

startButton.addEventListener("click", () => {

    currentScreen = 1;

    vibrate();

    changeChapter(currentScreen);

    startMusic();

});


/*****************************************************
        BOTONES SIGUIENTE
*****************************************************/

nextButtons.forEach(button => {

    button.addEventListener("click", () => {

        currentScreen++;

        if (currentScreen >= screens.length) {

            currentScreen = screens.length - 1;

        }

        vibrate();

        changeChapter(currentScreen);

    });

});
previousButtons.forEach(button => {

    button.addEventListener("click", () => {

        currentScreen--;

        if (currentScreen < 0) {

            currentScreen = 0;

        }

        vibrate();

        changeChapter(currentScreen);

    });

});

/*****************************************************
                MUSICA
*****************************************************/

function startMusic() {

    if (musicPlaying) return;

    fadeInMusic();

    musicPlaying = true;

    playPause.innerHTML = "<i class='fa-solid fa-pause'></i>";

}


/*****************************************************
            PLAY / PAUSE
*****************************************************/

playPause.addEventListener("click", () => {

    if (music.paused) {

        music.play();

        playPause.innerHTML = "<i class='fa-solid fa-pause'></i>";

    }

    else {

        music.pause();

        playPause.innerHTML = "<i class='fa-solid fa-play'></i>";

    }

});


/*****************************************************
            TECLA ESPACIO
*****************************************************/

document.addEventListener("keydown", (e) => {

    if (e.code === "Space") {

        e.preventDefault();

        playPause.click();

    }

});


/*****************************************************
            TRANSICION
*****************************************************/

showScreen(0);


/*=========================================================
        TYPEWRITER
=========================================================*/

function typeWriter(element, speed = 35) {

    if (!element.dataset.original) {
        element.dataset.original = element.textContent.trim();
    }

    const text = element.dataset.original;

    element.textContent = "";

    let index = 0;

    clearInterval(element.typingInterval);

    element.typingInterval = setInterval(() => {

        if (index >= text.length) {

            clearInterval(element.typingInterval);

            return;
        }

        element.textContent += text.charAt(index);

        index++;

    }, speed);

}


/*****************************************************
        EJECUTAR TYPEWRITER
*****************************************************/

function playCurrentTypeWriter() {

    const current =
        screens[currentScreen];

    const text =
        current.querySelector(".typewriter");

    if (text) {

        typeWriter(text);

    }

}

/*=========================================================
                KEN BURNS
=========================================================*/

const storyImages =
    document.querySelectorAll(".story img");

storyImages.forEach(image => {

    image.animate(

        [

            {

                transform: "scale(1)"

            },

            {

                transform: "scale(1.12)"

            }

        ],

        {

            duration: 12000,

            iterations: Infinity,

            direction: "alternate",

            easing: "ease-in-out"

        });

});

/*=========================================================
                CURSOR HEARTS
=========================================================*/

document.addEventListener("mousemove", (e) => {

    createHeart(

        e.clientX,

        e.clientY

    );

});

function createHeart(x, y) {

    const heart = document.createElement("div");

    heart.innerHTML = "❤";

    heart.style.position = "fixed";

    heart.style.left = x + "px";

    heart.style.top = y + "px";

    heart.style.pointerEvents = "none";

    heart.style.fontSize =
        (12 + Math.random() * 18) + "px";

    heart.style.color =
        "rgb(255," +

        Math.floor(60 + Math.random() * 100) +

        "," +

        Math.floor(120 + Math.random() * 120) +

        ")";

    heart.style.zIndex = "9999";

    heart.style.transition = "1.5s";

    cursorContainer.appendChild(heart);

    requestAnimationFrame(() => {

        heart.style.transform =

            `translateY(-70px)
         translateX(${(Math.random() * 40) - 20}px)
         scale(.3)
         rotate(${Math.random() * 360}deg)`;

        heart.style.opacity = 0;

    });

    setTimeout(() => {

        heart.remove();

    }, 1500);

}

document.addEventListener("touchstart", (e) => {

    const touch = e.touches[0];

    for (let i = 0; i < 10; i++) {

        setTimeout(() => {

            createHeart(

                touch.clientX + (Math.random() * 80) - 40,

                touch.clientY + (Math.random() * 80) - 40

            );

        }, i * 40);

    }

});

/*=========================================================
REVEAL
=========================================================*/

const observer =

    new IntersectionObserver(entries => {

        entries.forEach(entry => {

            if (entry.isIntersecting) {

                entry.target.classList.add("show");

            }

        });

    });


document.querySelectorAll(".reveal")

    .forEach(el => {

        observer.observe(el);

    });
function vibrate() {

    if (navigator.vibrate) {

        navigator.vibrate(20);

    }

}
function updateNavigation() {

    previousButtons.forEach(btn => {

        btn.disabled = currentScreen <= 1;

    });

    nextButtons.forEach(btn => {

        btn.disabled = currentScreen >= screens.length - 1;

    });

}
function updateProgress() {

    if (currentScreen === 0) {

        progressBar.style.width = "0%";

        return;

    }

    const total = chapters.length;

    const current = currentScreen;

    const percent = (current / total) * 100;

    progressBar.style.width = percent + "%";

}
function animateCurrentImage() {

    const screen = screens[currentScreen];

    const image = screen.querySelector("img");

    if (!image)
        return;

    image.animate(

        [

            {

                transform: "scale(1)"

            },

            {

                transform: "scale(1.08)"

            }

        ],

        {

            duration: 10000,

            direction: "alternate",

            iterations: Infinity,

            easing: "ease-in-out"

        });

}
function changeChapter(index) {

    if (index < 0)
        return;

    if (index >= screens.length)
        return;


    if (index === screens.length - 1) {

        setTimeout(() => {

            playFinalSequence();

        }, 1200);

    }
    currentScreen = index;

    showScreen(currentScreen);
    chapterTransitionEffect();

    setChapterMood(index);



    playCurrentTypeWriter();

    animateCurrentImage();

    updateNavigation();

    updateProgress();

}

const petalsContainer = document.getElementById("petals");

const petalImages = [
    "img/petals/petal1.png",
    "img/petals/petal2.png",
    "img/petals/petal3.png",
    "img/petals/petal4.png",
    "img/petals/petal5.png"
];

function createPetal() {

    const petal = document.createElement("div");

    const size = 20 + Math.random() * 25;

    // Posición inicial completamente aleatoria
    const startX = Math.random() * window.innerWidth;

    // Movimiento horizontal
    const drift = (Math.random() - 0.5) * 300;

    // Rotación
    const rotation = 360 + Math.random() * 720;

    petal.style.position = "fixed";
    petal.style.left = startX + "px";
    petal.style.top = "-60px";

    petal.style.width = size + "px";
    petal.style.height = size + "px";

    petal.style.backgroundImage =
        `url(${petalImages[Math.floor(Math.random() * petalImages.length)]})`;

    petal.style.backgroundSize = "contain";
    petal.style.backgroundRepeat = "no-repeat";
    petal.style.backgroundPosition = "center";

    petal.style.pointerEvents = "none";
    petal.style.zIndex = "5";
    petal.style.opacity = 0.8 + Math.random() * 0.2;

    petalsContainer.appendChild(petal);

    petal.animate([
        {
            transform: "translate(0px,0px) rotate(0deg)"
        },
        {
            transform: `translate(${drift}px,${window.innerHeight + 150}px) rotate(${rotation}deg)`
        }
    ], {
        duration: 7000 + Math.random() * 5000,
        easing: "linear"
    });

    setTimeout(() => {
        petal.remove();
    }, 12000);

}
const petalInterval = setInterval(() => {
    createPetal();
}, 400);
const particlesContainer = document.getElementById("particles");

function createParticle() {

    const particle = document.createElement("div");

    particle.style.position = "fixed";
    particle.style.left = Math.random() * window.innerWidth + "px";
    particle.style.top = Math.random() * window.innerHeight + "px";
    particle.style.width = "4px";
    particle.style.height = "4px";
    particle.style.borderRadius = "50%";
    particle.style.background = "rgba(255,255,255,.7)";
    particle.style.boxShadow = "0 0 10px rgba(255,150,200,.8)";
    particle.style.pointerEvents = "none";

    particlesContainer.appendChild(particle);

    particle.animate([

        {
            opacity: 0
        },
        {
            opacity: 1
        },
        {
            opacity: 0
        }

    ], {
        duration: 3000 + Math.random() * 3000,
        iterations: 1
    });

    setTimeout(() => particle.remove(), 6000);

}

const particleInterval = setInterval(() => {
    createParticle();
}, 300);



function createMagic(x, y) {

    const dot = document.createElement("div");

    dot.style.position = "fixed";
    dot.style.left = x + "px";
    dot.style.top = y + "px";
    dot.style.width = "6px";
    dot.style.height = "6px";
    dot.style.borderRadius = "50%";
    dot.style.background = "rgba(255,100,180,.8)";
    dot.style.boxShadow = "0 0 15px rgba(255,100,180,.8)";
    dot.style.pointerEvents = "none";
    dot.style.zIndex = "9999";

    document.body.appendChild(dot);

    dot.animate([

        { transform: "scale(1)", opacity: 1 },
        { transform: "scale(3)", opacity: 0 }

    ], {
        duration: 600,
        easing: "ease-out"
    });

    setTimeout(() => dot.remove(), 600);

}
document.addEventListener("touchmove", (e) => {

    const touch = e.touches[0];

    createMagic(touch.clientX, touch.clientY);

});

function updateRelationshipTime() {

    const now = new Date();

    let diff = now - startDate;

    const seconds = Math.floor(diff / 1000) % 60;
    const minutes = Math.floor(diff / (1000 * 60)) % 60;
    const hours = Math.floor(diff / (1000 * 60 * 60)) % 24;
    const daysTotal = Math.floor(diff / (1000 * 60 * 60 * 24));

    const months = Math.floor(daysTotal / 30);
    const years = Math.floor(months / 12);

    const display = document.getElementById("relationshipCounter");

    if (display) {

        display.innerHTML = `
        
        <div class="time-box">
            <span class="time-number">${years}</span>
            <span class="time-label">Años</span>
        </div>

        <div class="time-box">
            <span class="time-number">${months % 12}</span>
            <span class="time-label">Meses</span>
        </div>

        <div class="time-box">
            <span class="time-number">${daysTotal % 30}</span>
            <span class="time-label">Días</span>
        </div>

        <div class="time-box">
            <span class="time-number">${hours}</span>
            <span class="time-label">Horas</span>
        </div>

        <div class="time-box">
            <span class="time-number">${minutes}</span>
            <span class="time-label">Min</span>
        </div>

        <div class="time-box">
            <span class="time-number">${seconds}</span>
            <span class="time-label">Seg</span>
        </div>

        `;

    }

}
setInterval(updateRelationshipTime, 1000);

updateRelationshipTime();

function revealFinalLetter() {

    const letter = document.querySelector(".letter");

    if (!letter) return;

    letter.animate([

        { opacity: 0, transform: "scale(0.8)" },
        { opacity: 1, transform: "scale(1.05)" },
        { opacity: 1, transform: "scale(1)" }

    ], {
        duration: 1200,
        easing: "ease-out",
        fill: "forwards"
    });

}
function fadeInMusic() {

    if (!music) return;

    music.volume = 0;

    music.play();

    let vol = 0;

    const fade = setInterval(() => {

        if (vol < 1) {

            vol += 0.05;

            music.volume = vol;

        } else {

            clearInterval(fade);

        }

    }, 150);

}

function chapterTransitionEffect() {

    document.body.animate([

        { filter: "blur(0px)" },
        { filter: "blur(3px)" },
        { filter: "blur(0px)" }

    ], {

        duration: 500,
        easing: "ease-in-out"

    });

}

function setChapterMood(index) {

    const moods = [
        "love",
        "nostalgia",
        "happiness",
        "romantic",
        "dream"
    ];

    document.body.dataset.mood = moods[index % moods.length];

}


function createSparkle() {

    const sparkle = document.createElement("div");

    sparkle.className = "sparkle";

    const size = 8 + Math.random() * 18;

    sparkle.style.width = size + "px";
    sparkle.style.height = size + "px";

    sparkle.style.left = Math.random() * window.innerWidth + "px";
    sparkle.style.top = Math.random() * window.innerHeight + "px";

    sparkle.style.animationDuration =
        (2 + Math.random() * 2) + "s";

    document.body.appendChild(sparkle);

    setTimeout(() => {

        sparkle.remove();

    }, 4000);

}

const sparkleInterval = setInterval(() => {

    createSparkle();

}, 500);

function organizeGallery() {

    const images = document.querySelectorAll(".gallery-grid img");

    images.forEach(img => {

        img.classList.remove("large");
        img.classList.remove("wide");

    });

    images.forEach((img, index) => {

        // Cada 8 imágenes una ocupa dos filas
        if (index % 8 === 0) {

            img.classList.add("large");

        }

        // Cada 8 imágenes otra ocupa dos columnas
        if (index % 8 === 5) {

            img.classList.add("wide");

        }

    });

}

window.addEventListener("load", organizeGallery);