import { Book } from './book.js';
import { Patron } from './patron.js';
import { LibraryManager, generatePatron } from './manager.js'
import { me, guests, showCursors, updateMyCursorPosition, cursorSetup } from './cursors.js';
import { LevelManager } from './level.js'
import { loadSounds } from './sounds.js'
export { book_font }

// load the shared object
// and provide starting values for the object to be used
// if there are no clients already connected to the room
const shared = await p5party.loadShared("shared", { x: 100, y: 100, books: {}, patrons: {}, updateCount: 0 });


// Set up canvas and objects

await Canvas(1400, 600);

let libManager = null;
let lvlManager = null;

let book_font = null;


// Game mechanics

var currentx = shared.x;
var currenty = shared.y;

canvas.addEventListener("pointerdown", (e) => {
  // write shared data
  shared.x = e.offsetX;
  shared.y = e.offsetY;

});

loadSounds();

q5.setup = function () {

  book_font = loadFont('./assets/fonts/Yarndings20-Regular.ttf');

  cursorSetup()

  lvlManager = new LevelManager();

  // Manage books, patrons, and (some parts of) GUI
  libManager = new LibraryManager(shared, p5party.isHost(), me);
  libManager.requestsBox.position(20, 40);

  newPatron(1000);

  newPatron(5000);


}


q5.update = function () {
  background('skyblue');

  if (shared.x != currentx || shared.y != currenty) {
    currentx = shared.x;
    currenty = shared.y;
  }

  showCursors();

  libManager.update();
};


p5.mouseMoved = function () {
  updateMyCursorPosition();
}

p5.mouseDragged = function () {
  updateMyCursorPosition();
}



function newPatron(time) {
  if (p5party.isHost()) {
    setTimeout(() => {
      const newId = Object.keys(shared.patrons).length + 1;
      shared.patrons[newId] = generatePatron(newId); // Add to shared data
      libManager.addPatron(new Patron(
        newId,
        shared.patrons[newId].image,
        shared.patrons[newId].request,
        shared.patrons[newId].data
      ));
    }, time);
  }

}