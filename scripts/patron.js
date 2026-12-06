export { Patron };
import { playSound } from './sounds.js';
// import {shared}

class Patron {
    element = null;
    detector = null;
    mouseover = false;
    mousedownWhileHover = false;
    manager = null;
    fulfilled = false;
    bookID = -1;
    constructor(ID, imageString, request, data) {
        this.ID = ID;
        this.imageString = imageString;
        this.request = request;
        this.data = data;
        this.image = renderPatronArt(this.imageString);
        this.timer = -1.0;  // If positive and not paused, counts down via browser clock

    }
    display() {
        let el = createEl('div', '');
        el.classList.add("patron-request");
        el.addEventListener('mouseover', () => {
            if (this.fulfilled) { return; }
            this.mouseover = true;
            this.manager.checkForBook();
        });
        el.addEventListener('mouseout', () => {
            if (this.fulfilled) { return; }
            this.mouseover = false;
            this.mousedownWhileHover = false;
            this.manager.clearAnySuggested();
        });
        el.addEventListener('mousedown', () => {
            if (this.fulfilled) { return; }
            this.mousedownWhileHover = true;
        });
        el.addEventListener('mouseup', () => {
            if (this.fulfilled) { return; }
            if (this.mousedownWhileHover) { return; }
            else { this.manager.tryFulfillingRequest(this); }
        });
        this.element = el;
        let img = createImg('assets/avatar.png');
        img.classList.add("patron-avatar")
        this.element.appendChild(img);

        let speech_bubble = createEl('div', '');
        speech_bubble.classList.add("speech-bubble");

        let request_div = createEl('div', '');
        request_div.classList.add("request");

        let request_text = createEl('div', this.request);
        request_div.appendChild(request_text);
        request_div.style.flexDirection = 'column';

        speech_bubble.appendChild(request_div);

        this.element.appendChild(speech_bubble);

        this.element.classList.add("show")

        // Putting progress bar inside speech bubble for now (but can be outside)
        let progressBar = createEl('div', '');
        progressBar.classList.add("progress-bar");

        // Can set style here or in CSS
        //progressBar.style.backgroundColor = "#808080";
        //progressBar.style.width = "75%";
        //progressBar.style.height = "10px";

        let indicator = createEl('div', '');
        indicator.classList.add("progress-indicator");

        // Must set style here because CSS is overwritten when indicator width is updated
        indicator.style.backgroundColor = "#b0b0b0";
        indicator.style.width = "80%";
        indicator.style.height = "100%";
        this.indicator = indicator;

        progressBar.appendChild(indicator);
        request_div.appendChild(progressBar);

        //COMMENTED OUT BECAUSE BROWSERS DON'T ALLOW AUTO-PLAY OF SOUND EFFECTS
        // playSound("patron_new_request");


        console.log("made patron element for ID " + this.ID + " with request: " + this.request);

        return this.element;
    }
    fulfillRequest(bookID) {


        this.element.classList.remove('show');
        this.element.addEventListener('transitionend', () => {
            this.element.classList.add('fulfilled');
            this.element.remove();
        }, { once: true });

        this.fulfilled = true;
        this.bookID = bookID;

        console.log("Patron request fulfilled")
    }
    startTimer(interval) {
        this.timer = interval;
        this.totalTime = interval;
        this.previousTime = performance.now();
    }
    update() {
        if (this.timer >= 0) {
            let currentTime = performance.now();
            let elapsedTime = currentTime - this.previousTime;
            this.timer -= elapsedTime;
            this.previousTime = currentTime;
            let percent = this.timer / this.totalTime * 100.0;
            this.indicator.style.width = "" + percent + "%";
        }
    }
}

function renderPatronArt(imageString) {
    return load('assets/genrePattern.png');
}