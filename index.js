const buttons = document.querySelectorAll(".white, .black");

const keyMap = {
    "a": "C4",
    "s": "D4",
    "d": "E4",
    "f": "F4",
    "g": "G4",
    "h": "A4",
    "j": "B4",
    "w": "Db4",
    "e": "Eb4",
    "t": "Gb4",
    "y": "Ab4",
    "u": "Bb4"
};

buttons.forEach(button => {
    button.addEventListener("mousedown", () => playNote(button.id));
});

document.addEventListener("keydown", event => {
    if (event.repeat) return;
    const key = event.key.toLowerCase();
    const note = keyMap[key];

    if (note) {
        const button = document.getElementById(note);
        if (button) button.classList.add("active");
        playNote(note);
    }
});

document.addEventListener("keyup", event => {
    const key = event.key.toLowerCase();
    const note = keyMap[key];

    if (note) {
        const button = document.getElementById(note);
        if (button) button.classList.remove("active");
    }
});

function playNote(note) {
    const audio = document.getElementById("sound-" + note);
    if (audio) {
        audio.currentTime = 0;
        audio.play().catch(err => console.error("Error playing audio:", err));
    }
}