import { localStorageColor, localStorageScreenName, updateColor, updateScreenName } from "./cursors.js";


let settings_dialog = document.getElementById("settings-dialog");

let gameplay_area;

let settings_button = document.getElementById("settings-button");

settings_button.addEventListener("click", showSettings, false);

let settings_save_button = document.getElementById("settings-save");

settings_save_button.addEventListener("click", saveSettings, false);

let screenname_input = document.getElementById("screenName");

let color_input = document.getElementById("playerColor");


// Source - https://stackoverflow.com/a/62121303
// Posted by CherryDT, modified by community. See post 'Timeline' for change history
// Retrieved 2026-11-29, License - CC BY-SA 4.0

const observer = new MutationObserver(mutations => {
    if (mutations.some(mutation => {
        return Array.from(mutation.addedNodes).some(node => node.querySelectorAll(':scope > main'))
    })) {
        setTimeout(() => { // Wait for all the updates of this frame to go through
            console.log('Page fully loaded!')

            gameplay_area = document.getElementsByTagName("main");

            // console.log(gameplay_area)



        }, 0)
        observer.disconnect()
    }
})

observer.observe(document, {
    attributes: false,
    childList: true,
    characterData: false,
    subtree: true
})



function showSettings() {
    settings_dialog.classList.remove("display-none")
    gameplay_area[0].classList.add("display-none");
    settings_button.classList.add("display-none");

    screenname_input.value = localStorageScreenName;

    color_input.value = localStorageColor;

}


function saveSettings() {
    settings_dialog.classList.add("display-none");
    gameplay_area[0].classList.remove("display-none");
    settings_button.classList.remove("display-none");

    updateColor(color_input.value);
    updateScreenName(screenname_input.value);
}