
// ==============================
// OPERATION ABEGAIL
// Game Logic
// ==============================

const startButton = document.getElementById("start-button");

const startScreen = document.getElementById("start-screen");
const loadingScreen = document.getElementById("loading-screen");
const questionScreen = document.getElementById("question-screen");

const progressBar = document.getElementById("progress-bar");
const progressText = document.getElementById("progress-text");
const loadingMessage = document.getElementById("loading-message");
const loadingTasks = document.querySelectorAll(".loading-task");

const yesButton = document.getElementById("yes-button");
const noButton = document.getElementById("no-button");
const laterButton = document.getElementById("later-button");
const answerArea = document.getElementById("answer-area");
const reactionMessage = document.getElementById("reaction-message");

const titleBar = document.querySelector(".title-bar > span");

let noAttempts = 0;

// ==============================
// OPENING SCREEN
// ==============================

startButton.addEventListener("click", function () {

    startScreen.classList.add("hidden");
    loadingScreen.classList.remove("hidden");

    titleBar.textContent = "♡ loading_feelings.exe";

    startLoading();

});

// ==============================
// LOADING SCREEN
// ==============================

function startLoading() {

    let progress = 0;

    const loadingInterval = setInterval(function () {

        progress++;

        progressBar.style.width = progress + "%";
        progressText.textContent = progress + "%";

        loadingTasks.forEach(function (task, index) {

            if (progress >= (index + 1) * 25) {
                task.classList.add("completed");
            }

        });

        if (progress >= 100) {

            clearInterval(loadingInterval);

            loadingMessage.textContent =
                "All feelings successfully loaded! ♡";

            // Wait before revealing the question

            setTimeout(showQuestion, 1500);

        }

    }, 50);

}

// ==============================
// QUESTION SCREEN
// ==============================

function showQuestion() {

    loadingScreen.classList.add("hidden");
    questionScreen.classList.remove("hidden");

    titleBar.textContent = "♡ important_question.exe";

}

// Funny reactions to NO attempts

const reactions = [

    "Are you sure, Abegail? 🥺",
    "Wait... wrong button!",
    "Error 404: NO button malfunction.",
    "But look how cute the YES button is!",
    "Abegail.exe is experiencing technical difficulties.",
    "The programmer is getting nervous...",
    "Okay, okay. I'll stop being silly. ♡"

];

// Make the NO button run away

function escapeNoButton(event) {

    // Avoid repeated triggers while the button moves
    if (noAttempts >= 7) {
        return;
    }

    event.preventDefault();

    noAttempts++;

    reactionMessage.textContent =
        reactions[noAttempts - 1];

    // Make YES progressively bigger

    const fontSize = Math.min(25 + noAttempts * 5, 60);
    const buttonWidth = Math.min(35 + noAttempts * 9, 95);
    const padding = Math.min(12 + noAttempts * 3, 30);

    yesButton.style.fontSize = fontSize + "px";
    yesButton.style.width = buttonWidth + "%";
    yesButton.style.padding = padding + "px 10px";

    // Calculate available space for NO

    const maxX = Math.max(
        0,
        answerArea.clientWidth - noButton.offsetWidth
    );

    const minY = yesButton.offsetTop
        + yesButton.offsetHeight + 10;

    const maxY = Math.max(
        minY,
        answerArea.clientHeight - noButton.offsetHeight
    );

    // Alternate between left and right

    const newX = noAttempts % 2 === 0 ? 0 : maxX;

    const newY = minY
        + Math.random() * (maxY - minY);

    noButton.style.left = newX + "px";
    noButton.style.top = newY + "px";

}

// Desktop interaction

noButton.addEventListener("mouseenter", escapeNoButton);

// Mobile interaction

noButton.addEventListener("touchstart", escapeNoButton, {
    passive: false
});


// ==============================
// GAME ENDINGS
// ==============================

const victoryScreen = document.getElementById("victory-screen");
const letterScreen = document.getElementById("letter-screen");
const alternativeScreen = document.getElementById("alternative-screen");

const letterButton = document.getElementById("letter-button");
const alternativeMessage = document.getElementById("alternative-message");

// YES response

yesButton.addEventListener("click", function () {

    questionScreen.classList.add("hidden");
    victoryScreen.classList.remove("hidden");

    titleBar.textContent = "♡ achievement_unlocked.exe";

    launchConfetti();

    window.scrollTo(0, 0);

});

// NO response

noButton.addEventListener("click", function () {

    showAlternativeEnding(
        "I respect your answer, Abegail. ♡"
    );

});

// More time response

laterButton.addEventListener("click", function () {

    showAlternativeEnding(
        "Good things take time. No pressure, Abegail. ♡"
    );

});

// Alternative ending

function showAlternativeEnding(message) {

    questionScreen.classList.add("hidden");
    alternativeScreen.classList.remove("hidden");

    alternativeMessage.textContent = message;

    titleBar.textContent = "♡ thank_you.exe";

    window.scrollTo(0, 0);

}

// Open the personal letter

letterButton.addEventListener("click", function () {

    victoryScreen.classList.add("hidden");
    letterScreen.classList.remove("hidden");

    titleBar.textContent = "♡ dear_abegail.txt";

    window.scrollTo(0, 0);

});

// Replay the game

document.querySelectorAll(".replay-button").forEach(function (button) {

    button.addEventListener("click", function () {

        window.location.reload();

    });

});

// ==============================
// HEART CONFETTI ANIMATION
// ==============================

function launchConfetti() {

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
        return;
    }

    const shapes = ["♥", "♡", "✦", "✧"];

    const colors = [
        "#D94F91",
        "#F58AB9",
        "#FFB6D9",
        "#FFD700",
        "#70264E"
    ];

    for (let i = 0; i < 70; i++) {

        const confetti = document.createElement("span");

        confetti.classList.add("confetti");

        confetti.textContent =
            shapes[Math.floor(Math.random() * shapes.length)];

        confetti.style.color =
            colors[Math.floor(Math.random() * colors.length)];

        confetti.style.left =
            Math.random() * 100 + "vw";

        confetti.style.fontSize =
            12 + Math.random() * 25 + "px";

        confetti.style.animationDuration =
            2 + Math.random() * 3 + "s";

        confetti.style.animationDelay =
            Math.random() * 1.5 + "s";

        document.body.appendChild(confetti);

        setTimeout(function () {
            confetti.remove();
        }, 7000);

    }

}


// ==============================
// RETRO SOUND ENGINE
// ==============================

let audioContext;
let soundEnabled = true;

const soundToggle = document.getElementById("sound-toggle");

// Generate an electronic note

function playTone(frequency, duration, delay = 0, type = "square") {

    if (!soundEnabled) return;

    try {

        if (!audioContext) {
            audioContext = new (
                window.AudioContext || window.webkitAudioContext
            )();
        }

        if (audioContext.state === "suspended") {
            audioContext.resume();
        }

        const oscillator = audioContext.createOscillator();
        const gain = audioContext.createGain();

        oscillator.type = type;
        oscillator.frequency.value = frequency;

        oscillator.connect(gain);
        gain.connect(audioContext.destination);

        const start = audioContext.currentTime + delay;

        gain.gain.setValueAtTime(0.035, start);

        gain.gain.exponentialRampToValueAtTime(
            0.001,
            start + duration
        );

        oscillator.start(start);
        oscillator.stop(start + duration);

    } catch (error) {

        console.log("Audio unavailable:", error);

    }

}

// Opening notification

function playOpenSound() {

    playTone(523.25, 0.12);
    playTone(659.25, 0.12, 0.12);
    playTone(783.99, 0.25, 0.24);

}

// Funny NO button sound

function playNoSound() {

    playTone(440, 0.08);
    playTone(293.66, 0.12, 0.08);

}

// Victory jingle

function playVictorySound() {

    const notes = [
        523.25,
        659.25,
        783.99,
        1046.50,
        783.99,
        1046.50
    ];

    notes.forEach(function (note, index) {

        playTone(note, 0.22, index * 0.16);

    });

}

// Magical letter sound

function playLetterSound() {

    playTone(783.99, 0.3, 0, "sine");
    playTone(987.77, 0.3, 0.15, "sine");
    playTone(1318.51, 0.5, 0.3, "sine");

}

// Connect sounds to game events

startButton.addEventListener("click", playOpenSound);

noButton.addEventListener("mouseenter", function () {

    if (noAttempts <= 7) {
        playNoSound();
    }

});

noButton.addEventListener("touchstart", function () {

    if (noAttempts <= 7) {
        playNoSound();
    }

});

yesButton.addEventListener("click", playVictorySound);

letterButton.addEventListener("click", playLetterSound);

// Sound ON / OFF

soundToggle.addEventListener("click", function () {

    soundEnabled = !soundEnabled;

    soundToggle.textContent = soundEnabled
        ? "♫ SOUND: ON"
        : "♫ SOUND: OFF";

    if (soundEnabled) {
        playOpenSound();
    }

});

// ==============================
// Y2K NOSTALGIC BACKGROUND MUSIC
// ==============================

let musicInterval = null;
let musicStarted = false;
let melodyIndex = 0;

const tempo = 340;

// Original Y2K-inspired melody

const melody = [
    523.25, 659.25, 783.99, 659.25,
    587.33, 698.46, 880.00, 698.46,
    493.88, 587.33, 783.99, 587.33,
    440.00, 523.25, 659.25, 523.25,

    523.25, 659.25, 1046.50, 783.99,
    587.33, 698.46, 880.00, 698.46,
    493.88, 587.33, 783.99, 587.33,
    440.00, 659.25, 523.25, 0
];

// Soft accompanying bass

const bassNotes = [
    130.81,
    146.83,
    98.00,
    110.00
];

// Generate a soft background note

function playMusicNote(frequency, duration, volume, type) {

    if (!soundEnabled || frequency === 0) return;

    try {

        if (!audioContext) {
            audioContext = new (
                window.AudioContext ||
                window.webkitAudioContext
            )();
        }

        if (audioContext.state === "suspended") {
            audioContext.resume();
        }

        const oscillator = audioContext.createOscillator();
        const gain = audioContext.createGain();

        oscillator.type = type;
        oscillator.frequency.value = frequency;

        oscillator.connect(gain);
        gain.connect(audioContext.destination);

        const now = audioContext.currentTime;

        gain.gain.setValueAtTime(0.001, now);

        gain.gain.linearRampToValueAtTime(
            volume,
            now + 0.04
        );

        gain.gain.exponentialRampToValueAtTime(
            0.001,
            now + duration
        );

        oscillator.start(now);
        oscillator.stop(now + duration);

    } catch (error) {

        console.log("Background music unavailable:", error);

    }

}

// Play the next part of the melody

function playNextMusicNote() {

    if (!soundEnabled) return;

    // Main melody

    playMusicNote(
        melody[melodyIndex],
        0.6,
        0.012,
        "triangle"
    );

    // Soft bass accompaniment

    if (melodyIndex % 4 === 0) {

        const bassIndex =
            Math.floor(melodyIndex / 4) % bassNotes.length;

        playMusicNote(
            bassNotes[bassIndex],
            1.2,
            0.008,
            "sine"
        );

    }

    // Gentle electronic sparkle

    if (melodyIndex % 8 === 0) {

        playMusicNote(
            melody[melodyIndex] * 2,
            0.8,
            0.003,
            "sine"
        );

    }

    melodyIndex = (melodyIndex + 1) % melody.length;

}

// Start background music

function startBackgroundMusic() {

    if (!soundEnabled || musicInterval !== null) return;

    playNextMusicNote();

    musicInterval = setInterval(
        playNextMusicNote,
        tempo
    );

}

// Stop background music

function stopBackgroundMusic() {

    clearInterval(musicInterval);
    musicInterval = null;

}

// Begin music after opening the message

startButton.addEventListener("click", function () {

    musicStarted = true;

    startBackgroundMusic();

});

// Connect background music to existing sound toggle

soundToggle.addEventListener("click", function () {

    if (soundEnabled && musicStarted) {

        startBackgroundMusic();

    } else {

        stopBackgroundMusic();

    }

});

// Pause music when the browser tab is hidden

document.addEventListener("visibilitychange", function () {

    if (document.hidden) {

        stopBackgroundMusic();

    } else if (soundEnabled && musicStarted) {

        startBackgroundMusic();

    }

});
