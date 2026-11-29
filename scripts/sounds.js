export {loadSounds}

const sounds = new Map();

loadSounds();

function loadSounds(){

const temp_sound = new Audio('./assets/sound-effects/atmosphere/walla/crowd.wav');
temp_sound.loop = true;

sounds.set("chatter", temp_sound)

sounds.get("chatter").load();

}



// Sounds that play on loop at the start of the game (on click of DOM)
document.addEventListener('click', () => {
sounds.get("chatter").play().catch(error => {
  console.log("Playback failed:", error);
});

}, { once: false });

