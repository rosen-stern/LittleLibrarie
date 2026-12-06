export { Book, genres, bookLengths, bookHeights, bookLengthNames, bookHeightNames, generateTitle, generateAuthor };
import { bookTitles } from "../assets/words/book-titles.js";
import { authorNames } from "../assets/words/author-names.js";
import { getRandomInt } from "./manager.js";
import { playSound } from "./sounds.js";
import { shelfA, ground, wallA, wallB } from "./level.js";
import { book_font } from "./main.js";


let genres = ["lavender", "bisque", "darkseagreen", "lightcyan"];
let bookLengths = [32, 62, 88];
let bookHeights = [94, 124, 184];
let bookLengthNames = ["novelette", "novel", "tome"];  //["short", "medium", "long"]
let bookHeightNames = ["squat", "medium-height", "tall"];

let colorMap = { "lavender": "#e6e6fa", "bisque": "#ffe4c4", "darkseagreen": "#8fbc8f", "lightcyan": "#e0ffff" }

// Constructor for book sprite
// This is for rendering the books and listening for clicks/grabs
// The information keeping track of book attributes/status should stay in shared
// TO DO: track position/physics of book in shared?
class Book extends class { constructor() { return new Sprite(); } } {
	manager = null;
	grabbedByOther = false;
	strokeColorMe = null;
	strokeColorOther = null;
	constructor(id, length, height, title, author, genre, x, y) {

		super();




		// Book attributes copied here in case we want to reference them from this
		// instance of the object directly (as opposed to from shared)
		this.id = id;
		this.length = length;
		this.height = height;
		this.title = "";

		this.title_length = (this.id % 3) + 1;
console.log(this.title_length)
		for (var x = 0; x < this.title_length; x++) {
			this.title += title[x];
			console.log(title[x])
		}

		console.log(this.title)


		this.author = author;


		// SOUNDS
		this.playedPickUpSound = false;

		switch (this.length) {
			case bookLengths[0]:
				this.sound_pickup = "thin_pickup";
				this.sound_drop = "thin_drop";
				break;
			case bookLengths[1]:
				this.sound_pickup = "medium_pickup";
				this.sound_drop = "medium_drop";
				break;
			case bookLengths[2]:
				this.sound_pickup = "thick_pickup";
				this.sound_drop = "thick_drop";
				break;
			default:
		}


		// COLORS / STYLES OF BOOKS 

		this.genre = genre;


		// Additional attributes
		this.grabbed = false;
		this.grabber = "";  // name of the user grabbing book
		this.loaned = false;
		this.patron = -1;   // ID of patron

		// Generate book art here using title+author+genre
		let img = renderBookArt(this.genre);
		let outline = getBookImage(this);

		// Set Sprite attributes needed for Book
		this.width = length;
		this.color = genre;
		this.grabbable = true;
		this.x = x;
		this.y = y;
		this.img = img;
		this.outline = outline;
		this.grabbed = false;



		// 	// COLLISIONS. COMMENTED OUT BECAUSE BROWSERS DON'T ALLOW AUTO-PLAY OF SOUND EFFECTS
		// 	this.collides(ground, () => {
		// 		if (!this.grabbed) playSound(this.sound_drop); 
		// });

		// this.collides(wallA, () => {
		//   	if (!this.grabbed) playSound(this.sound_drop); 
		// });

		// this.collides(wallB, () => {
		//   	if (!this.grabbed) playSound(this.sound_drop); 
		// });

		// 	this.collides(shelfA, () => {
		//   	if (!this.grabbed) playSound(this.sound_drop);
		// });


		// Use attributes to render Book
		this.draw = function () {

			fill(colorMap[this.genre]);
			if (this.grabbedByOther) {
				stroke(this.strokeColorOther);
				strokeWeight(10);
			}
			else if (this.grabbed) {
				stroke(this.strokeColorMe);
				strokeWeight(10);
				if (!this.playedPickUpSound) {
					playSound(this.sound_pickup);
					this.playedPickUpSound = true;
				}

			}
			else {
				stroke('black');
				strokeWeight(0);
			}

			//images
			rect(-this.width / 2, -this.height / 2, this.width, this.height);
			image(this.outline, 0, 0);
			// image(this.img, 0, 0);

			//titles
			stroke('black');
			strokeWeight(2);
			textSize(30);
			fill('black');

			push();
			rotate(90);
			textFont(book_font);
			strokeWeight(0);
			// fill('red')
			text(this.title, 0 - textWidth(this.title) / 2, textAscent(this.title) - 10);
			pop();



			// image(this.img, 12, 0);
		};

		this.update = function () {
			if (this.joints.length > 0) {
				if (this.grabbed == false) { this.manager.selectBook(this); }
				this.grabbed = true;
			}
			else {
				if (this.grabbed == true) { this.manager.deselect(); }
				this.grabbed = false;
				this.playedPickUpSound = false;
			}
		};

		//this.updateCallback = function () { console.log("Called updateCallback.") };

		this.testBook = function () { console.log("TEsting book"); }
		this.checkOut = function () {
			console.log("Checking out book")
			this.grabbable = false;
			this.physicsType = 'STATIC';
			this.x = -4000;
			this.y = -4000;
		}

		this.setManager = function (manager) {
			this.manager = manager;
			if (!this.manager.isHost) {
				// this.grabbable = false;
				// this.physicsType = 'STATIC';
				// this.physics = STATIC;
				return;
			}
		}

	}


	updateToShared() {
		// Update shared info if Book status changes (e.g. give to patron)
		// Call callback function from here?
		return null;
	}
	updateFromShared(info) {

		if(info.title){
			this.title = info.title;
		}

		if (info.fulfilled) {
			this.grabbable = false;
			this.loaned = true;
			this.patron = info.patron;
		}
		else if (info.returned) {
			this.grabbable = true;
			this.loaned = false;
			this.patron = -1;
			// Add code to put in Return Bin
		}
		else if (info.grabbed) {
			this.grabbable = false;
			this.grabbed = true;
			this.grabber = info.grabber;
		}
		else {
			this.grabbable = true;
			this.grabbed = false;
			this.grabber = "";
		}
	}
};

function renderBookArt(genre) {
	//if (genre == "red") { return '@'; }
	//else if (genre == "green") { return load('assets/genrePattern.png'); }
	//else if (genre == "orange") { return '$'; }
	//return 'O';
	if (genre == "lavender") { return load('assets/genrePattern1.png'); }
	else if (genre == "bisque") { return load('assets/genrePattern2.png'); }
	else if (genre == "darkseagreen") { return load('assets/genrePattern3.png'); }
	else if (genre == "lightcyan") { return load('assets/genrePattern4.png'); }
	return load('assets/genrePattern.png');;
}

function getBookImage(book) {
	let imagePath = "";
	if (book.height < bookHeights[1] - 1) { imagePath += "Short-book"; }
	else if (book.height > bookHeights[1] + 1) { imagePath += "Tall-book"; }
	else { imagePath += "Medium-book"; }
	if (book.length < bookLengths[1] - 1) { imagePath += "-1.png"; }
	else if (book.length > bookLengths[1] + 1) { imagePath += "-3.png"; }
	else { imagePath += "-2.png"; }
	return load('assets/images/' + imagePath);
}

function generateTitle() {
	// RANDOMLY CHOOSE TITLE, BETWEEN 1-3 WORDS
	let title = "";
	let temp_title_length = getRandomInt(2) + 1;
	for (var i = 0; i < temp_title_length; i++) {

		title += bookTitles[getRandomInt(bookTitles.length)] + " ";
	}
	return title;
}

function generateAuthor() {
	// RANDOMLY CHOOSE AUTHOR NAME, BETWEEN 1-3 WORDS
	let author = "";
	let temp_author_length = getRandomInt(2) + 1;
	for (var i = 0; i < temp_author_length; i++) {
		author = authorNames[getRandomInt(authorNames.length)] + " ";
	}
	return author;
}