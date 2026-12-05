export { playSound }

let temp_sound = "";
const sounds = new Map();

let start_sounds = [];

var volume_level = document.getElementById("volume_slider").value;


loadSounds();




function loadSounds() {
    addSound("chatter", './assets/sound-effects/atmosphere/walla/crowd.wav', true, true);
    addSound("thin_pickup", './assets/sound-effects/physics/drop/PAPRMisc_Audio_Antiques_ThinDrop.wav');
    addSound("medium_pickup", './assets/sound-effects/physics/drop/PAPRMisc_Audio_Antiques_MediumDrop.wav');
    addSound("thick_pickup", './assets/sound-effects/physics/drop/PAPRMisc_Audio_Antiques_ThickDrop.wav');

    addSound("thin_drop", './assets/sound-effects/physics/drop/PAPRMisc_Audio_Antiques_ThinOversizedDrop.wav');
    addSound("medium_drop", './assets/sound-effects/physics/drop/PAPRMisc_ Audio_Antiques_MediumOversizedDrop.wav');
    addSound("thick_drop", './assets/sound-effects/physics/drop/PAPRMisc_Audio_Antiques_ThickOversizedDrop.wav');



}

function addSound(name, location, loop = false, playOnStart = false) {


    volume_level = document.getElementById("volume_slider").value;

    temp_sound = new Audio(location);
    temp_sound.loop = loop;
    temp_sound.preload = 'auto';

// await new Promise(resolve => temp_sound.addEventListener('canplaythrough', resolve, { once: true }));

    sounds.set(name, temp_sound)

    sounds.get(name).load();


    sounds.get(name).volume = volume_level / 100;

    if (playOnStart) {
        start_sounds.push(name)
    }







}

function playSound(name){

console.log("PLaying: " + name);

sounds.get(name).play().catch(error => {
            console.log("Playback failed:", error);
        });

}

function updateVolume() {
    volume_level = document.getElementById("volume_slider").value;

    for (const [name, sound] of sounds) {
        sound.volume = volume_level / 100;
    }
}

// Update volume when the slider value changes
document.getElementById("volume_slider").addEventListener("input", updateVolume);


// Sounds that play on loop at the start of the game (on click of DOM)
document.addEventListener('click', () => {

    for (var i = 0; i < start_sounds.length; i++) {
        sounds.get(start_sounds[i]).play().catch(error => {
            console.log("Playback failed:", error);
        });

    }

}, { once: false });

