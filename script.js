const volumeSlider = document.getElementById("volumeSlider");

// Get all audio elements
const sounds = document.querySelectorAll("audio");

// Play Sound
function playSound(id) {

    // Stop the selected sound if it's already playing
    const audio = document.getElementById(id);

    audio.pause();
    audio.currentTime = 0;

    audio.volume = volumeSlider.value / 100;

    audio.play();

}

// Stop All Sounds
function stopAllSounds() {

    sounds.forEach(sound => {

        sound.pause();

        sound.currentTime = 0;

    });

}

// Volume Control
volumeSlider.addEventListener("input", function () {

    const volume = this.value / 100;

    sounds.forEach(sound => {

        sound.volume = volume;

    });

});

// Keyboard Shortcuts
document.addEventListener("keydown", function (event) {

    switch(event.key){

        case "1":
            playSound("airplane");
            break;

        case "2":
            playSound("applause");
            break;

        case "3":
            playSound("bird");
            break;

        case "4":
            playSound("cameraFlash");
            break;

        case "5":
            playSound("carHorn");
            break;

        case "6":
            playSound("cat");
            break;

        case "7":
            playSound("dog");
            break;

        case "8":
            playSound("mouseClick");
            break;

        case "9":
            playSound("policeSiren");
            break;

        case "a":
        case "A":
            playSound("schoolBell");
            break;

        case "b":
        case "B":
            playSound("whistle");
            break;

        case "c":
        case "C":
            playSound("laugh");
            break;

        case "Escape":
            stopAllSounds();
            break;
    }

});