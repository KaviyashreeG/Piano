

const buttons = document.querySelectorAll(".white, .black");

buttons.forEach(function (button) {
    button.addEventListener("click", function () {
        const note = button.id;
        playNote(note);
    });
});

document.addEventListener("keydown", function (event) {

    const key = event.key.toLowerCase();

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

    const note = keyMap[key];

    if (note) {
        const audio = document.getElementById("sound-" + note);
        audio.currentTime = 0;
        audio.play();
    }

});

function playNote(note) {
    const audio = document.getElementById("sound-" + note);
    const button = document.getElementById(note);

    if (audio) {
        audio.currentTime = 0;
        audio.play();
    }
}